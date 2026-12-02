import { compressImageInBrowser } from './engine';
import { getCompressionMessages } from './messages';
import type { CompressionOptions, CompressionResult, SupportedMime } from './types';

export interface WorkerRequest {
  id: string;
  file: Blob;
  detectedMime: SupportedMime;
  options: CompressionOptions;
}

export interface WorkerMessage {
  id: string;
  type: 'progress' | 'done' | 'error';
  progress?: number;
  result?: CompressionResult;
  error?: string;
}

interface WorkerScopeLike {
  addEventListener: (
    type: 'message',
    listener: (event: MessageEvent<WorkerRequest>) => void,
  ) => void;
  postMessage: (message: WorkerMessage) => void;
}

// Worker runtime listener (active only inside Web Worker context where window is undefined)
if (typeof window === 'undefined' && typeof self !== 'undefined') {
  const workerSelf = self as unknown as WorkerScopeLike;
  if (typeof workerSelf.addEventListener === 'function' && typeof workerSelf.postMessage === 'function') {
    workerSelf.addEventListener('message', async (event: MessageEvent<WorkerRequest>) => {
      const { id, file, detectedMime, options } = event.data;
      try {
        const result = await compressImageInBrowser(file, detectedMime, options, (pct) => {
          workerSelf.postMessage({ id, type: 'progress', progress: pct });
        });
        workerSelf.postMessage({ id, type: 'done', result });
      } catch (err) {
        const msg = getCompressionMessages(options.locale ?? 'en');
        workerSelf.postMessage({
          id,
          type: 'error',
          error: err instanceof Error ? err.message : msg.workerFailed,
        });
      }
    });
  }
}
