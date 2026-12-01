import JSZip from 'jszip';
import type { QueueItem } from './types';

export function buildOutputFilename(
  originalName: string,
  outputExtension: 'jpg' | 'png' | 'webp' | 'avif' | 'svg',
  suffix = '-compressed',
): string {
  const dotIdx = originalName.lastIndexOf('.');
  const base = dotIdx > 0 ? originalName.slice(0, dotIdx) : originalName;
  const sanitized = base.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/-+/g, '-');
  return `${sanitized || 'image'}${suffix}.${outputExtension}`;
}

function sanitizeZipFolderPrefix(relativePath?: string): string {
  if (!relativePath || !relativePath.includes('/')) return '';
  const parts = relativePath.split('/');
  parts.pop(); // remove filename
  const cleanDir = parts
    .map((seg) => seg.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/-+/g, '-'))
    .filter((seg) => seg && seg !== '.' && seg !== '..')
    .join('/');
  return cleanDir ? `${cleanDir}/` : '';
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  // Defer cleanup slightly so browser download stream completes cleanly
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export async function downloadBatchAsZip(
  items: QueueItem[],
  zipFilename = 'imagecompressplus-batch.zip',
): Promise<number> {
  const completed = items.filter((item) => item.status === 'done' && item.result);
  if (completed.length === 0) {
    throw new Error('No compressed images are ready to download.');
  }

  const zip = new JSZip();
  const usedNames = new Map<string, number>();

  for (const item of completed) {
    const res = item.result!;
    const dirPrefix = sanitizeZipFolderPrefix(item.relativePath);
    let candidate = `${dirPrefix}${buildOutputFilename(item.file.name, res.outputExtension)}`;
    const count = usedNames.get(candidate) ?? 0;
    if (count > 0) {
      const dotIdx = candidate.lastIndexOf('.');
      const stem = candidate.slice(0, dotIdx);
      const ext = candidate.slice(dotIdx);
      candidate = `${stem}-${count + 1}${ext}`;
    }
    usedNames.set(candidate, count + 1);
    zip.file(candidate, res.blob);
  }

  const zipBlob = await zip.generateAsync({
    type: 'blob',
    compression: 'STORE', // Images are already compressed; STORE avoids wasting CPU
  });

  triggerBlobDownload(zipBlob, zipFilename);
  return completed.length;
}
