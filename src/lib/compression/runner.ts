import type { LocaleCode } from '../../i18n/locales';
import { compressImageInBrowser } from './engine';
import { getCompressionMessages } from './messages';
import { parseSvgDimensions } from './svg';
import type { CompressionOptions, CompressionResult, SupportedMime } from './types';
import type { WorkerMessage, WorkerRequest } from './worker';

let sharedWorker: Worker | null = null;
const canUseWorker =
  typeof window !== 'undefined' &&
  typeof Worker !== 'undefined' &&
  typeof OffscreenCanvas !== 'undefined' &&
  typeof createImageBitmap !== 'undefined';

function getWorker(): Worker {
  if (!sharedWorker) {
    sharedWorker = new Worker(new URL('./worker.ts', import.meta.url), {
      type: 'module',
    });
  }
  return sharedWorker;
}

export function terminateCompressionWorker(): void {
  if (sharedWorker) {
    sharedWorker.terminate();
    sharedWorker = null;
  }
}

export async function runImageCompression(params: {
  id: string;
  file: Blob;
  detectedMime: SupportedMime;
  options: CompressionOptions;
  onProgress?: (percent: number) => void;
  signal?: AbortSignal;
}): Promise<CompressionResult> {
  const { id, file, detectedMime, options, onProgress, signal } = params;
  const msg = getCompressionMessages(options.locale ?? 'en');

  if (signal?.aborted) {
    throw new DOMException(msg.cancelled, 'AbortError');
  }

  // SVG XML optimization & SVG HTMLImageElement decoding run cleanly on the main thread
  if (!canUseWorker || detectedMime === 'image/svg+xml') {
    return compressImageInBrowser(file, detectedMime, options, onProgress);
  }

  return new Promise<CompressionResult>((resolve, reject) => {
    let worker: Worker;
    try {
      worker = getWorker();
    } catch {
      compressImageInBrowser(file, detectedMime, options, onProgress).then(resolve, reject);
      return;
    }

    const cleanup = () => {
      worker.removeEventListener('message', handleMessage);
      worker.removeEventListener('error', handleError);
      signal?.removeEventListener('abort', handleAbort);
    };

    const handleAbort = () => {
      cleanup();
      terminateCompressionWorker();
      reject(new DOMException(msg.cancelled, 'AbortError'));
    };

    const handleMessage = (event: MessageEvent<WorkerMessage>) => {
      const workerMsg = event.data;
      if (workerMsg.id !== id) return;

      if (workerMsg.type === 'progress' && typeof workerMsg.progress === 'number') {
        onProgress?.(workerMsg.progress);
      } else if (workerMsg.type === 'done' && workerMsg.result) {
        cleanup();
        resolve(workerMsg.result);
      } else if (workerMsg.type === 'error') {
        cleanup();
        reject(new Error(workerMsg.error || msg.workerFailed));
      }
    };

    const handleError = (err: ErrorEvent) => {
      cleanup();
      terminateCompressionWorker();
      compressImageInBrowser(file, detectedMime, options, onProgress).then(
        resolve,
        () => reject(new Error(err.message || msg.workerExecFailed)),
      );
    };

    signal?.addEventListener('abort', handleAbort, { once: true });
    worker.addEventListener('message', handleMessage);
    worker.addEventListener('error', handleError);

    const request: WorkerRequest = { id, file, detectedMime, options };
    worker.postMessage(request);
  });
}

export async function readImageDimensions(
  file: Blob,
  detectedMime?: SupportedMime,
  locale: LocaleCode = 'en',
): Promise<{ width: number; height: number }> {
  const msg = getCompressionMessages(locale);

  if (detectedMime === 'image/svg+xml') {
    const svgText = await file.text();
    return parseSvgDimensions(svgText);
  }

  if (typeof createImageBitmap === 'function') {
    const bmp = await createImageBitmap(file);
    const dims = { width: bmp.width, height: bmp.height };
    bmp.close();
    return dims;
  }

  const url = URL.createObjectURL(file);
  try {
    return await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
      img.onerror = () => reject(new Error(msg.dimensionsReadFailed));
      img.src = url;
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Recursively collects dropped files and subfolders via FileSystemEntry API when folders are dragged in.
 */
export interface CollectedFileEntry {
  file: File;
  relativePath?: string;
}

interface FileSystemEntryLike {
  isFile: boolean;
  isDirectory: boolean;
  name: string;
  fullPath?: string;
  file?: (success: (f: File) => void, error?: () => void) => void;
  createReader?: () => {
    readEntries: (success: (entries: FileSystemEntryLike[]) => void, error?: () => void) => void;
  };
}

async function readAllDirectoryEntries(entry: FileSystemEntryLike): Promise<FileSystemEntryLike[]> {
  if (!entry.createReader) return [];
  const reader = entry.createReader();
  const entries: FileSystemEntryLike[] = [];

  while (true) {
    const batch = await new Promise<FileSystemEntryLike[]>((resolve) => {
      reader.readEntries(
        (res) => resolve(res),
        () => resolve([]),
      );
    });
    if (!batch.length) break;
    entries.push(...batch);
  }
  return entries;
}

async function traverseEntry(
  entry: FileSystemEntryLike,
  prefix = '',
): Promise<CollectedFileEntry[]> {
  if (entry.isFile && entry.file) {
    return new Promise((resolve) => {
      entry.file!(
        (file) =>
          resolve([
            {
              file,
              relativePath: prefix ? `${prefix}/${file.name}` : file.name,
            },
          ]),
        () => resolve([]),
      );
    });
  }

  if (entry.isDirectory) {
    const nextPrefix = prefix ? `${prefix}/${entry.name}` : entry.name;
    const children = await readAllDirectoryEntries(entry);
    const nested = await Promise.all(children.map((child) => traverseEntry(child, nextPrefix)));
    return nested.flat();
  }

  return [];
}

export async function collectFilesFromDataTransfer(
  dataTransfer: DataTransfer,
): Promise<CollectedFileEntry[]> {
  const items = dataTransfer.items ? Array.from(dataTransfer.items) : [];
  const hasEntries = items.some(
    (item) => typeof (item as unknown as { webkitGetAsEntry?: () => FileSystemEntryLike | null }).webkitGetAsEntry === 'function',
  );

  if (hasEntries && items.length > 0) {
    const results: CollectedFileEntry[] = [];
    for (const item of items) {
      if (item.kind !== 'file') continue;
      const getEntry = (item as unknown as { webkitGetAsEntry?: () => FileSystemEntryLike | null }).webkitGetAsEntry;
      const entry = getEntry ? getEntry.call(item) : null;
      if (entry) {
        const collected = await traverseEntry(entry);
        results.push(...collected);
      } else {
        const f = item.getAsFile();
        if (f) results.push({ file: f });
      }
    }
    if (results.length > 0) return results;
  }

  return Array.from(dataTransfer.files).map((file) => ({
    file,
    relativePath: (file as File & { webkitRelativePath?: string }).webkitRelativePath || undefined,
  }));
}
