import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Archive,
  ArrowRight,
  CheckCircle2,
  Download,
  Eye,
  FileImage,
  FolderUp,
  Info,
  Loader2,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import {
  TARGET_SIZE_PRESETS_KB,
  formatPresetLabel,
  formatPresetSlug,
} from '../config/site';
import { trackEvent } from '../lib/analytics';
import {
  collectFilesFromDataTransfer,
  readImageDimensions,
  runImageCompression,
  type CollectedFileEntry,
} from '../lib/compression/runner';
import type {
  CompressionMode,
  CompressionOptions,
  OutputFormatOption,
  QueueItem,
  TargetStrategy,
} from '../lib/compression/types';
import {
  calculateCompressionRatio,
  createSampleImageFile,
  formatBytes,
  isIgnorableSystemFile,
  validateImageFile,
} from '../lib/compression/validation';
import {
  buildOutputFilename,
  downloadBatchAsZip,
  triggerBlobDownload,
} from '../lib/compression/zip';
import BeforeAfterPreview from './BeforeAfterPreview';
import { localizePath, type LocaleCode } from '../i18n/locales';
import { getUi } from '../i18n/ui';
import { getExtensionsUi } from '../i18n/extensionsUi';

export interface CompressorWorkbenchProps {
  initialMode?: CompressionMode;
  initialTargetKb?: number;
  initialOutputFormat?: OutputFormatOption;
  initialQuality?: number;
  headingHint?: string;
  syncPresetNavigation?: boolean;
  isBulkPage?: boolean;
  locale?: LocaleCode;
}

const FEATURED_PRESETS_KB = [10, 20, 25, 30, 40, 50, 75, 100, 150, 200, 300, 500, 1024];

export default function CompressorWorkbench({
  initialMode = 'target-size',
  initialTargetKb = 100,
  initialOutputFormat = 'original',
  initialQuality = 82,
  headingHint,
  syncPresetNavigation = false,
  isBulkPage = false,
  locale = 'en',
}: CompressorWorkbenchProps) {
  const ui = getUi(locale).workbench;
  const commonUi = getUi(locale).common;
  const extUi = getExtensionsUi(locale);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [mode, setMode] = useState<CompressionMode>(initialMode);
  const [targetValue, setTargetValue] = useState<number>(
    initialTargetKb >= 1024 && initialTargetKb % 1024 === 0
      ? initialTargetKb / 1024
      : initialTargetKb,
  );
  const [targetUnit, setTargetUnit] = useState<'KB' | 'MB'>(
    initialTargetKb >= 1024 && initialTargetKb % 1024 === 0 ? 'MB' : 'KB',
  );
  const [targetStrategy, setTargetStrategy] = useState<TargetStrategy>('below');
  const [quality, setQuality] = useState<number>(initialQuality);
  const [outputFormat, setOutputFormat] = useState<OutputFormatOption>(initialOutputFormat);
  const [allowDimensionScaling, setAllowDimensionScaling] = useState<boolean>(true);
  const [allowPngPalette, setAllowPngPalette] = useState<boolean>(true);

  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [isLoadingSample, setIsLoadingSample] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [previewItem, setPreviewItem] = useState<QueueItem | null>(null);
  const [editingTargetId, setEditingTargetId] = useState<string | null>(null);
  const [customRowKb, setCustomRowKb] = useState<string>('50');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const tabRefs = useRef<Record<CompressionMode, HTMLButtonElement | null>>({
    'target-size': null,
    quality: null,
    'optimize-web': null,
  });
  const abortControllerRef = useRef<AbortController | null>(null);
  const queueRef = useRef<QueueItem[]>(queue);
  queueRef.current = queue;

  useEffect(() => {
    return () => {
      queueRef.current.forEach((item) => {
        URL.revokeObjectURL(item.originalPreviewUrl);
        if (item.resultPreviewUrl) URL.revokeObjectURL(item.resultPreviewUrl);
      });
    };
  }, []);

  const targetBytes = useMemo(() => {
    const num = Number.isFinite(targetValue) && targetValue > 0 ? targetValue : 100;
    return Math.round(num * (targetUnit === 'MB' ? 1024 * 1024 : 1024));
  }, [targetValue, targetUnit]);

  const activePresetKb = useMemo(() => {
    return targetUnit === 'MB' ? Math.round(targetValue * 1024) : Math.round(targetValue);
  }, [targetValue, targetUnit]);

  const addFiles = useCallback(
    async (input: FileList | File[] | CollectedFileEntry[]) => {
      const normalized: CollectedFileEntry[] = Array.isArray(input)
        ? input.map((entry) =>
            'file' in entry
              ? entry
              : {
                  file: entry,
                  relativePath:
                    (entry as File & { webkitRelativePath?: string }).webkitRelativePath || undefined,
                },
          )
        : Array.from(input).map((file) => ({
            file,
            relativePath:
              (file as File & { webkitRelativePath?: string }).webkitRelativePath || undefined,
          }));

      if (normalized.length === 0) return;

      const isFolderBatch = normalized.some(
        (entry) => entry.relativePath && entry.relativePath.includes('/'),
      );

      const newErrors: string[] = [];
      const addedItems: QueueItem[] = [];

      for (const { file, relativePath } of normalized) {
        if (isIgnorableSystemFile(file.name)) continue;

        const validation = await validateImageFile(file, locale);
        if (!validation.valid || !validation.detectedMime) {
          // Skip non-image documents silently during folder scans unless they look like unsupported images
          if (isFolderBatch && !/\.(heic|heif|tif|tiff|gif|raw|cr2|nef|psd|pdf)$/i.test(file.name)) {
            continue;
          }
          newErrors.push(
            validation.unsupportedReason
              ? `${validation.error} ${validation.unsupportedReason}`
              : validation.error || `${extUi.unsupportedFileLabel}: ${file.name}`,
          );
          continue;
        }

        try {
          const dims = await readImageDimensions(file, validation.detectedMime, locale);
          const previewUrl = URL.createObjectURL(file);
          const id =
            typeof crypto !== 'undefined' && crypto.randomUUID
              ? crypto.randomUUID()
              : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

          addedItems.push({
            id,
            file,
            relativePath,
            detectedMime: validation.detectedMime,
            formatLabel: validation.formatLabel || 'Image',
            originalWidth: dims.width,
            originalHeight: dims.height,
            originalPreviewUrl: previewUrl,
            status: 'queued',
            progress: 0,
          });
        } catch {
          newErrors.push(`${extUi.decodeImageError} (${file.name})`);
        }
      }

      if (newErrors.length > 0) {
        setErrors(newErrors.slice(0, 8));
      } else {
        setErrors([]);
      }

      if (addedItems.length > 0) {
        setQueue((prev) => [...prev, ...addedItems]);
        setStatusMessage(
          `${addedItems.length} ${addedItems.length === 1 ? ui.imageSingular : ui.imagePlural} ${ui.imagesReadySuffix}`,
        );
        trackEvent('image_uploaded', { count: addedItems.length });
      }
    },
    [
      extUi.decodeImageError,
      extUi.unsupportedFileLabel,
      locale,
      ui.imagePlural,
      ui.imageSingular,
      ui.imagesReadySuffix,
    ],
  );

  const handleLoadSample = async () => {
    setIsLoadingSample(true);
    setErrors([]);
    try {
      const sampleFile = await createSampleImageFile(locale);
      await addFiles([sampleFile]);
    } catch (err) {
      setErrors([err instanceof Error ? err.message : extUi.sampleGenerateError]);
    } finally {
      setIsLoadingSample(false);
    }
  };

  const removeItem = (id: string) => {
    setQueue((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) {
        URL.revokeObjectURL(target.originalPreviewUrl);
        if (target.resultPreviewUrl) URL.revokeObjectURL(target.resultPreviewUrl);
      }
      return prev.filter((i) => i.id !== id);
    });
  };

  const clearAll = () => {
    if (isProcessing) {
      abortControllerRef.current?.abort();
    }
    queue.forEach((item) => {
      URL.revokeObjectURL(item.originalPreviewUrl);
      if (item.resultPreviewUrl) URL.revokeObjectURL(item.resultPreviewUrl);
    });
    setQueue([]);
    setErrors([]);
    setStatusMessage('');
    setPreviewItem(null);
  };

  const handleSelectPreset = (kb: number) => {
    const targetSlug = localizePath(formatPresetSlug(kb), locale);

    // When on a dedicated target-size page and no images are queued yet, navigate directly so URL & SEO page match!
    if (syncPresetNavigation && typeof window !== 'undefined') {
      if (queueRef.current.length === 0 && window.location.pathname !== targetSlug) {
        window.location.href = targetSlug;
        return;
      }
      // If images are already queued, preserve them and sync the URL bar without wiping queue state
      if (window.location.pathname !== targetSlug) {
        window.history.replaceState(null, '', targetSlug);
      }
    }

    setMode('target-size');
    if (kb >= 1024 && kb % 1024 === 0) {
      setTargetUnit('MB');
      setTargetValue(kb / 1024);
    } else {
      setTargetUnit('KB');
      setTargetValue(kb);
    }
  };

  const handleCompressAll = async () => {
    const itemsToProcess = queueRef.current;
    if (itemsToProcess.length === 0 || isProcessing) return;

    const controller = new AbortController();
    abortControllerRef.current = controller;
    setIsProcessing(true);
    setErrors([]);
    setStatusMessage(ui.processingLocalStatus);

    trackEvent('compression_started', {
      mode,
      count: itemsToProcess.length,
      targetKb: mode === 'target-size' ? Math.round(targetBytes / 1024) : undefined,
    });

    setQueue((prev) =>
      prev.map((item) => {
        if (item.resultPreviewUrl) URL.revokeObjectURL(item.resultPreviewUrl);
        return {
          ...item,
          status: 'queued',
          progress: 0,
          result: undefined,
          resultPreviewUrl: undefined,
          error: undefined,
        };
      }),
    );

    const concurrency = 2;
    let cursor = 0;
    let completedCount = 0;

    const processNext = async (): Promise<void> => {
      while (cursor < itemsToProcess.length) {
        if (controller.signal.aborted) return;
        const current = itemsToProcess[cursor++];

        setQueue((prev) =>
          prev.map((it) =>
            it.id === current.id ? { ...it, status: 'processing', progress: 10 } : it,
          ),
        );

        const options: CompressionOptions = {
          mode,
          targetBytes: current.customTargetBytes ?? targetBytes,
          targetStrategy,
          quality: quality / 100,
          outputFormat,
          allowDimensionScaling,
          allowPngPaletteOptimization: allowPngPalette,
          locale,
        };

        try {
          const res = await runImageCompression({
            id: current.id,
            file: current.file,
            detectedMime: current.detectedMime,
            options,
            signal: controller.signal,
            onProgress: (pct) => {
              setQueue((prev) =>
                prev.map((it) => (it.id === current.id ? { ...it, progress: pct } : it)),
              );
            },
          });

          const resultPreviewUrl = URL.createObjectURL(res.blob);
          completedCount++;

          setQueue((prev) =>
            prev.map((it) =>
              it.id === current.id
                ? {
                    ...it,
                    status: 'done',
                    progress: 100,
                    result: res,
                    resultPreviewUrl,
                  }
                : it,
            ),
          );

          trackEvent('compression_completed', {
            format: res.outputExtension,
            mode,
            reductionPercent: Math.round(res.savedPercent),
            attainment: res.attainment,
          });

          if (res.attainment === 'achieved' || res.attainment === 'already-under-target') {
            trackEvent('target_size_achieved', {
              format: res.outputExtension,
              targetKb: Math.round((options.targetBytes ?? 0) / 1024),
            });
          }
          if (outputFormat !== 'original' && res.outputMime !== current.detectedMime) {
            trackEvent('format_conversion_completed', { format: res.outputExtension });
          }
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') {
            setQueue((prev) =>
              prev.map((it) =>
                it.id === current.id ? { ...it, status: 'cancelled', progress: 0 } : it,
              ),
            );
            return;
          }
          const msg = err instanceof Error ? err.message : extUi.compressionFailed;
          setQueue((prev) =>
            prev.map((it) =>
              it.id === current.id ? { ...it, status: 'error', progress: 0, error: msg } : it,
            ),
          );
          trackEvent('compression_failed', { mode });
        }
      }
    };

    await Promise.all(
      Array.from({ length: Math.min(concurrency, itemsToProcess.length) }, () => processNext()),
    );

    setIsProcessing(false);
    abortControllerRef.current = null;

    if (controller.signal.aborted) {
      setStatusMessage(ui.batchCancelled);
    } else {
      setStatusMessage(
        `${ui.finishedPrefix} ${completedCount} ${ui.ofConnector} ${itemsToProcess.length} ${itemsToProcess.length === 1 ? ui.imageSingular : ui.imagePlural}.`,
      );
    }
  };

  const handleCancel = () => {
    abortControllerRef.current?.abort();
  };

  const handleDownloadSingle = (item: QueueItem) => {
    if (!item.result) return;
    const filename = buildOutputFilename(item.file.name, item.result.outputExtension);
    triggerBlobDownload(item.result.blob, filename);
    trackEvent('image_downloaded', {
      format: item.result.outputExtension,
      reductionPercent: Math.round(item.result.savedPercent),
    });
  };

  const handleDownloadAllZip = async () => {
    setIsZipping(true);
    try {
      const count = await downloadBatchAsZip(queue);
      trackEvent('batch_download_completed', { count });
    } catch (err) {
      setErrors([err instanceof Error ? err.message : extUi.zipBuildFailed]);
    } finally {
      setIsZipping(false);
    }
  };

  const summary = useMemo(() => {
    const done = queue.filter((i) => i.status === 'done' && i.result);
    const totalOrig = done.reduce((acc, i) => acc + i.result!.originalBytes, 0);
    const totalComp = done.reduce((acc, i) => acc + i.result!.compressedBytes, 0);
    const savedBytes = totalOrig - totalComp;
    const savedPct = totalOrig > 0 ? (savedBytes / totalOrig) * 100 : 0;
    const compressionRatio = calculateCompressionRatio(totalOrig, totalComp);
    const overallProgress =
      queue.length === 0
        ? 0
        : Math.round(queue.reduce((acc, i) => acc + i.progress, 0) / queue.length);

    return {
      doneCount: done.length,
      totalOrig,
      totalComp,
      savedBytes,
      savedPct,
      compressionRatio,
      overallProgress,
    };
  }, [queue]);

  const applyCustomRowTarget = (id: string) => {
    const kb = parseFloat(customRowKb);
    if (!Number.isFinite(kb) || kb < 2) return;
    setQueue((prev) =>
      prev.map((it) => (it.id === id ? { ...it, customTargetBytes: Math.round(kb * 1024) } : it)),
    );
    setEditingTargetId(null);
  };

  const zeroSizeLabel = locale === 'fr' ? '0 o' : '0 B';
  const modeOrder: CompressionMode[] = ['target-size', 'quality', 'optimize-web'];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentMode: CompressionMode) => {
    const idx = modeOrder.indexOf(currentMode);
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % modeOrder.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + modeOrder.length) % modeOrder.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = modeOrder.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      const nextMode = modeOrder[nextIdx];
      setMode(nextMode);
      tabRefs.current[nextMode]?.focus();
    }
  };

  return (
    <section
      id="compressor"
      aria-label={extUi.workbenchAria}
      className="bg-[#F5F5F4] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#3F3A36] rounded-xl overflow-hidden transition-colors duration-150"
    >
      {/* Dropzone & Queue First */}
      <div className="p-4 sm:p-6 bg-[#FAFAF9] dark:bg-[#141210]/40 border-b border-[#D6D3D1] dark:border-[#3F3A36]">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={async (e) => {
            e.preventDefault();
            setIsDragging(false);
            const entries = await collectFilesFromDataTransfer(e.dataTransfer);
            if (entries.length) {
              void addFiles(entries);
            }
          }}
          className={`relative border-2 border-dashed rounded-xl p-6 sm:p-8 text-center transition-colors duration-150 ${
            isDragging
              ? 'border-[#C2410C] bg-[#C2410C]/5 dark:bg-[#C2410C]/10'
              : 'border-[#D6D3D1] dark:border-[#44403C] bg-[#F5F5F4]/60 dark:bg-[#1C1917]/60 hover:border-[#78716C] dark:hover:border-[#78716C]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.webp,.avif,.svg,.bmp,.gif,image/jpeg,image/png,image/webp,image/avif,image/svg+xml,image/bmp,image/gif"
            onChange={(e) => {
              if (e.target.files?.length) {
                void addFiles(e.target.files);
                e.target.value = '';
              }
            }}
            className="sr-only"
            id="image-file-input"
          />

          <input
            ref={folderInputRef}
            type="file"
            multiple
            {...({ webkitdirectory: '', directory: '' } as React.InputHTMLAttributes<HTMLInputElement>)}
            onChange={(e) => {
              if (e.target.files?.length) {
                void addFiles(e.target.files);
                e.target.value = '';
              }
            }}
            className="sr-only"
            id="image-folder-input"
          />

          <div className="max-w-lg mx-auto space-y-3">
            <div className="mx-auto w-11 h-11 rounded-lg bg-[#E7E5E4] dark:bg-[#292524] border border-[#D6D3D1] dark:border-[#44403C] flex items-center justify-center text-[#C2410C] dark:text-[#FB923C]">
              <Upload className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-base font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                {ui.dropImagesTitle}
              </p>
              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                {ui.dropImagesSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 h-10 ember-btn-primary text-sm font-semibold rounded-lg whitespace-nowrap"
              >
                <FileImage className="w-4 h-4" aria-hidden="true" />
                {ui.browseFiles}
              </button>

              <button
                type="button"
                onClick={() => folderInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 h-10 bg-transparent hover:bg-[#E7E5E4] dark:hover:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] border border-[#D6D3D1] dark:border-[#44403C] text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap"
              >
                <FolderUp className="w-4 h-4 text-[#C2410C] dark:text-[#FB923C]" aria-hidden="true" />
                {extUi.selectFolder}
              </button>

              <button
                type="button"
                onClick={handleLoadSample}
                disabled={isLoadingSample}
                className="inline-flex items-center gap-2 px-4 h-10 bg-transparent hover:bg-[#E7E5E4] dark:hover:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] border border-[#D6D3D1] dark:border-[#44403C] text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap disabled:opacity-60"
              >
                {isLoadingSample ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                )}
                {ui.trySampleImage}
              </button>
            </div>
          </div>
        </div>

        {/* Validation / Processing Errors */}
        {errors.length > 0 && (
          <div
            role="alert"
            className="mt-4 p-4 rounded-xl border border-[#DC2626]/30 bg-[#DC2626]/10 text-[#DC2626] dark:text-[#FCA5A5] space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{ui.fileNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setErrors([])}
                aria-label={ui.dismiss}
                className="text-xs font-semibold hover:underline"
              >
                {ui.dismiss}
              </button>
            </div>
            <ul className="list-disc pl-5 text-xs space-y-1">
              {errors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        <div aria-live="polite" className="sr-only">
          {statusMessage}
        </div>

        {/* Queue & Action Bar */}
        {queue.length > 0 && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D6D3D1] dark:border-[#3F3A36]">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                  {ui.imageQueue} ({queue.length})
                </h2>
                {isProcessing && (
                  <span className="text-xs font-mono tabular-nums text-[#C2410C] dark:text-[#FB923C] font-semibold">
                    {ui.overallProgress} {summary.overallProgress}%
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {isProcessing ? (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="inline-flex items-center gap-2 px-4 h-10 bg-[#DC2626] hover:bg-[#B91C1C] text-[#FAFAF9] text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                    {ui.cancelProcessing}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleCompressAll}
                    className="inline-flex items-center gap-2 px-5 h-10 ember-btn-primary text-sm font-semibold rounded-lg whitespace-nowrap"
                  >
                    {queue.length > 1 ? `${ui.compressAll} (${queue.length})` : ui.compressImage}
                  </button>
                )}

                {summary.doneCount > 1 && !isProcessing && (
                  <button
                    type="button"
                    onClick={handleDownloadAllZip}
                    disabled={isZipping}
                    className="inline-flex items-center gap-2 px-4 h-10 bg-[#1C1917] dark:bg-[#F5F5F4] hover:bg-[#292524] dark:hover:bg-[#E7E5E4] text-[#FAFAF9] dark:text-[#1C1917] text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap disabled:opacity-60"
                  >
                    {isZipping ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Archive className="w-4 h-4" aria-hidden="true" />
                    )}
                    {ui.downloadZip} ({summary.doneCount})
                  </button>
                )}

                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex items-center gap-1.5 px-3 h-10 text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4] border border-[#D6D3D1] dark:border-[#44403C] hover:bg-[#E7E5E4] dark:hover:bg-[#292524] rounded-lg transition-colors duration-150 whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {ui.clearAll}
                </button>
              </div>
            </div>

            {/* Batch Summary Telemetry Strip */}
            {summary.doneCount > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[#F5F5F4] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#3F3A36]">
                <div>
                  <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">{ui.totalOriginalSize}</span>
                  <span className="text-base font-semibold font-mono tabular-nums text-[#1C1917] dark:text-[#F5F5F4]">
                    {formatBytes(summary.totalOrig, 1, locale)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">{ui.totalCompressedSize}</span>
                  <span className="text-base font-semibold font-mono tabular-nums text-[#C2410C] dark:text-[#FB923C]">
                    {formatBytes(summary.totalComp, 1, locale)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">{ui.totalSpaceSaved}</span>
                  <span className="text-base font-semibold font-mono tabular-nums text-[#16A34A] dark:text-[#4ADE80]">
                    {summary.savedBytes >= 0
                      ? `${formatBytes(summary.savedBytes, 1, locale)} (${summary.savedPct.toFixed(1)}%)`
                      : `${zeroSizeLabel} (0.0%)`}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">{extUi.compressionRatio}</span>
                  <span className="text-base font-semibold font-mono tabular-nums text-[#1C1917] dark:text-[#F5F5F4]">
                    {summary.compressionRatio.toFixed(2)}:1
                  </span>
                </div>
              </div>
            )}

            {/* Queue Items List */}
            <ul className="divide-y divide-[#D6D3D1] dark:divide-[#3F3A36] border border-[#D6D3D1] dark:border-[#3F3A36] rounded-xl overflow-hidden bg-[#FAFAF9] dark:bg-[#1C1917]">
              {queue.map((item) => {
                const res = item.result;
                const activeTargetBytes = item.customTargetBytes ?? targetBytes;
                return (
                  <li key={item.id} className="p-4 flex flex-col gap-3">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      {/* File Identity & Thumbnail */}
                      <div className="flex items-center gap-3.5 min-w-0">
                        <img
                          src={item.resultPreviewUrl || item.originalPreviewUrl}
                          alt={item.file.name}
                          className="w-14 h-14 rounded-lg object-cover border border-[#D6D3D1] dark:border-[#44403C] bg-[#E7E5E4] dark:bg-[#292524] shrink-0"
                        />
                        <div className="min-w-0 space-y-1">
                          <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4] truncate">
                            {item.file.name}
                          </p>
                          <p className="text-xs text-[#57534E] dark:text-[#A8A29E] font-mono tabular-nums">
                            {item.formatLabel} · {item.originalWidth}×{item.originalHeight}px ·{' '}
                            {formatBytes(item.file.size, 1, locale)}
                          </p>

                          {mode === 'target-size' && (
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              {editingTargetId === item.id ? (
                                <div className="inline-flex items-center gap-1.5">
                                  <input
                                    type="number"
                                    min={2}
                                    value={customRowKb}
                                    onChange={(e) => setCustomRowKb(e.target.value)}
                                    aria-label={`${extUi.customTargetKbAriaPrefix} ${item.file.name}`}
                                    className="w-20 px-2 py-0.5 border border-[#D6D3D1] dark:border-[#44403C] bg-[#F5F5F4] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] rounded text-xs font-mono tabular-nums"
                                  />
                                  <span className="text-[#57534E] dark:text-[#A8A29E]">{commonUi.kb}</span>
                                  <button
                                    type="button"
                                    onClick={() => applyCustomRowTarget(item.id)}
                                    className="px-2 py-0.5 bg-[#C2410C] text-[#FAFAF9] rounded text-xs font-semibold"
                                  >
                                    {ui.apply}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingTargetId(null)}
                                    className="px-1.5 py-0.5 text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]"
                                  >
                                    {ui.cancel}
                                  </button>
                                </div>
                              ) : (
                                <>
                                  <span className="text-[#57534E] dark:text-[#A8A29E] font-mono tabular-nums">
                                    {ui.targetLabel} {formatBytes(activeTargetBytes, 0, locale)}
                                    {item.customTargetBytes ? ` ${ui.customTag}` : ''}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setCustomRowKb(String(Math.round(activeTargetBytes / 1024)));
                                      setEditingTargetId(item.id);
                                    }}
                                    className="text-[#C2410C] dark:text-[#FB923C] hover:underline font-semibold"
                                  >
                                    {ui.setIndividualTarget}
                                  </button>
                                  {item.customTargetBytes && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setQueue((prev) =>
                                          prev.map((it) =>
                                            it.id === item.id
                                              ? { ...it, customTargetBytes: undefined }
                                              : it,
                                          ),
                                        )
                                      }
                                      className="text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4] underline"
                                    >
                                      {ui.reset}
                                    </button>
                                  )}
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right Actions / Results */}
                      <div className="flex flex-wrap items-center gap-3 md:justify-end shrink-0">
                        {item.status === 'processing' && (
                          <div className="flex items-center gap-2 text-xs text-[#C2410C] dark:text-[#FB923C] font-semibold">
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            <span className="font-mono tabular-nums">{item.progress}%</span>
                          </div>
                        )}

                        {item.status === 'done' && res && (
                          <>
                            <div className="text-start md:text-end font-mono tabular-nums">
                              <div className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                                {formatBytes(res.compressedBytes, 1, locale)}{' '}
                                <span className="text-xs font-normal text-[#57534E] dark:text-[#A8A29E]">
                                  ({res.outputExtension.toUpperCase()})
                                </span>
                              </div>
                              <div className="text-xs text-[#16A34A] dark:text-[#4ADE80] font-semibold">
                                {res.savedBytes > 0
                                  ? `-${res.savedPercent.toFixed(1)}% ${ui.savedSuffix} (${res.compressionRatio.toFixed(2)}:1)`
                                  : ui.unchanged}{' '}
                                · {res.outputWidth}×{res.outputHeight}px
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => setPreviewItem(item)}
                              className="inline-flex items-center gap-1.5 px-3 h-8 text-xs font-semibold text-[#1C1917] dark:text-[#F5F5F4] border border-[#D6D3D1] dark:border-[#44403C] bg-transparent hover:bg-[#E7E5E4] dark:hover:bg-[#292524] rounded-lg transition-colors duration-150 whitespace-nowrap"
                            >
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              {ui.compare}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDownloadSingle(item)}
                              className="inline-flex items-center gap-1.5 px-3.5 h-8 ember-btn-primary text-xs font-semibold rounded-lg whitespace-nowrap"
                            >
                              <Download className="w-3.5 h-3.5" aria-hidden="true" />
                              {ui.download}
                            </button>
                          </>
                        )}

                        {item.status === 'error' && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC2626] dark:text-[#F87171]">
                            <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            {item.error}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`${ui.removeFileLabel} ${item.file.name}`}
                          className="p-2 text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4] rounded-lg hover:bg-[#E7E5E4] dark:hover:bg-[#292524] transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Transparent Attainment Explanation Row */}
                    {item.status === 'done' && res && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E7E5E4] dark:border-[#292524] text-xs">
                        <div className="flex items-start gap-2">
                          {res.attainment === 'achieved' && (
                            <CheckCircle2
                              className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          {res.attainment === 'already-under-target' && (
                            <Info
                              className="w-4 h-4 text-[#C2410C] dark:text-[#FB923C] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          {res.attainment === 'approximate' && (
                            <AlertTriangle
                              className="w-4 h-4 text-[#D97706] dark:text-[#FBBF24] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          {res.attainment === 'unachievable' && (
                            <XCircle
                              className="w-4 h-4 text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <div>
                            <span className="text-[#57534E] dark:text-[#A8A29E]">{res.explanation}</span>
                            {res.suggestion && (
                              <span className="block text-[#1C1917] dark:text-[#F5F5F4] font-semibold mt-0.5">
                                {ui.tipPrefix} {res.suggestion}
                              </span>
                            )}
                          </div>
                        </div>

                        {res.qualityUsed !== null && (
                          <span className="text-[#57534E] dark:text-[#A8A29E] font-mono tabular-nums">
                            {ui.qualityLabel} {res.qualityUsed}% · {res.iterations}{' '}
                            {res.iterations === 1 ? ui.passSingular : ui.passPlural}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Ember Studio 4px Progress Bar */}
                    {item.status === 'processing' && (
                      <div
                        role="progressbar"
                        aria-valuenow={item.progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="w-full h-1 bg-[#E7E5E4] dark:bg-[#292524] rounded-full overflow-hidden"
                      >
                        <div
                          className="h-full bg-[#C2410C] transition-all duration-300 ease-out"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Workbench Mode Tabs Toolbar */}
      <div className="px-4 sm:px-6 border-b border-[#D6D3D1] dark:border-[#3F3A36] bg-[#FAFAF9] dark:bg-[#141210] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label={extUi.compressionModeAria}
        >
          {(
            [
              { id: 'target-size', label: ui.tabTargetSize },
              { id: 'quality', label: ui.tabQuality },
              { id: 'optimize-web', label: ui.tabOptimizeWeb },
            ] as const
          ).map((tab) => {
            const isSelected = mode === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                id={`wb-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="wb-tabpanel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setMode(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, tab.id)}
                className={`px-3.5 py-3 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 border-b-2 ${
                  isSelected
                    ? 'border-[#C2410C] text-[#C2410C] dark:text-[#FB923C]'
                    : 'border-transparent text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4] hover:bg-[#E7E5E4]/50 dark:hover:bg-[#292524]/50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 pb-2.5 lg:pb-0 text-xs text-[#57534E] dark:text-[#A8A29E]">
          <span>{extUi.supportedFormatsBadge}</span>
          <span aria-hidden="true">·</span>
          <span>{ui.browserSideBadge}</span>
          {headingHint && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#1C1917] dark:text-[#F5F5F4]">{headingHint}</span>
            </>
          )}
          {!isBulkPage && (
            <>
              <span aria-hidden="true">·</span>
              <a
                href={localizePath('/bulk-image-compressor', locale)}
                className="inline-flex items-center gap-1 font-semibold text-[#C2410C] dark:text-[#FB923C] hover:underline whitespace-nowrap"
              >
                {ui.bulkLink}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </>
          )}
        </div>
      </div>

      {/* Controls Panel */}
      <div
        id="wb-tabpanel"
        role="tabpanel"
        aria-labelledby={`wb-tab-${mode}`}
        tabIndex={0}
        className="px-4 sm:px-6 py-5 bg-[#F5F5F4] dark:bg-[#1C1917] space-y-5 focus:outline-none"
      >
        {mode === 'target-size' && (
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 flex-1">
                <label
                  htmlFor="target-size-input"
                  className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]"
                >
                  {ui.targetFileSize}
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center border border-[#D6D3D1] dark:border-[#44403C] rounded-lg bg-[#FAFAF9] dark:bg-[#292524] overflow-hidden focus-within:border-[#C2410C] focus-within:shadow-[0_0_0_3px_rgba(194,65,12,0.14)]">
                    <input
                      id="target-size-input"
                      type="number"
                      min={2}
                      max={targetUnit === 'MB' ? 50 : 51200}
                      step={targetUnit === 'MB' ? 0.1 : 5}
                      value={targetValue}
                      onChange={(e) => setTargetValue(Math.max(1, Number(e.target.value)))}
                      className="w-24 px-3 h-10 text-base font-mono tabular-nums bg-transparent text-[#1C1917] dark:text-[#F5F5F4] focus:outline-none"
                    />
                    <div className="flex border-l border-[#D6D3D1] dark:border-[#44403C] bg-[#E7E5E4]/60 dark:bg-[#1C1917]">
                      {(['KB', 'MB'] as const).map((unit) => (
                        <button
                          key={unit}
                          type="button"
                          onClick={() => {
                            if (unit === targetUnit) return;
                            if (unit === 'MB') {
                              setTargetValue(Number((targetValue / 1024).toFixed(2)) || 1);
                            } else {
                              setTargetValue(Math.round(targetValue * 1024));
                            }
                            setTargetUnit(unit);
                          }}
                          className={`px-3 h-10 text-xs font-semibold transition-colors ${
                            targetUnit === unit
                              ? 'bg-[#C2410C] text-[#FAFAF9]'
                              : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]'
                          }`}
                        >
                          {unit === 'KB' ? commonUi.kb : commonUi.mb}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Strategy Toggle */}
                  <div className="inline-flex items-center p-1 bg-[#E7E5E4] dark:bg-[#292524] border border-[#D6D3D1] dark:border-[#44403C] rounded-lg">
                    <button
                      type="button"
                      onClick={() => setTargetStrategy('below')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        targetStrategy === 'below'
                          ? 'bg-[#FAFAF9] dark:bg-[#1C1917] text-[#1C1917] dark:text-[#F5F5F4]'
                          : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]'
                      }`}
                    >
                      {ui.belowLimit}
                    </button>
                    <button
                      type="button"
                      onClick={() => setTargetStrategy('closest')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        targetStrategy === 'closest'
                          ? 'bg-[#FAFAF9] dark:bg-[#1C1917] text-[#1C1917] dark:text-[#F5F5F4]'
                          : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]'
                      }`}
                    >
                      {ui.closestSize}
                    </button>
                  </div>
                </div>
              </div>

              {/* Output Format Selector */}
              <div className="space-y-2">
                <label
                  htmlFor="output-format-select"
                  className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]"
                >
                  {ui.outputFormat}
                </label>
                <select
                  id="output-format-select"
                  value={outputFormat}
                  onChange={(e) => setOutputFormat(e.target.value as OutputFormatOption)}
                  className="px-3 h-10 text-sm border border-[#D6D3D1] dark:border-[#44403C] rounded-lg bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] ember-input-focus"
                >
                  <option value="original">{ui.keepOriginal}</option>
                  <option value="image/jpeg">{ui.convertJpg}</option>
                  <option value="image/webp">{ui.convertWebpSmallest}</option>
                  <option value="image/avif">{extUi.convertAvif}</option>
                  <option value="image/png">{ui.keepConvertPng}</option>
                </select>
              </div>
            </div>

            {/* Target-Size Preset Chips */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
                  {ui.quickTargetPresets} {syncPresetNavigation ? ui.updatesUrlHint : ''}
                </span>
                <select
                  aria-label={ui.allPresetsPlaceholder}
                  value={
                    TARGET_SIZE_PRESETS_KB.includes(
                      activePresetKb as (typeof TARGET_SIZE_PRESETS_KB)[number],
                    )
                      ? String(activePresetKb)
                      : ''
                  }
                  onChange={(e) => {
                    if (e.target.value) handleSelectPreset(Number(e.target.value));
                  }}
                  className="text-xs border border-[#D6D3D1] dark:border-[#44403C] rounded-lg px-2.5 py-1.5 bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4]"
                >
                  <option value="">{ui.allPresetsPlaceholder}</option>
                  {TARGET_SIZE_PRESETS_KB.map((kb) => (
                    <option key={kb} value={kb}>
                      {formatPresetLabel(kb, locale)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap gap-2">
                {FEATURED_PRESETS_KB.map((kb) => {
                  const isActive = activePresetKb === kb;
                  return (
                    <button
                      key={kb}
                      type="button"
                      onClick={() => handleSelectPreset(kb)}
                      className={`px-3.5 py-1.5 text-xs font-mono tabular-nums font-semibold rounded-full border transition-colors duration-150 whitespace-nowrap ${
                        isActive
                          ? 'bg-[#C2410C] border-[#C2410C] text-[#FAFAF9]'
                          : 'bg-[#E7E5E4]/70 dark:bg-[#292524] border-[#D6D3D1] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E] hover:bg-[#E7E5E4] dark:hover:bg-[#3F3A36] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]'
                      }`}
                    >
                      {formatPresetLabel(kb, locale)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Honest Scaling & PNG Options */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowDimensionScaling}
                  onChange={(e) => setAllowDimensionScaling(e.target.checked)}
                  className="w-4 h-4 rounded border-[#D6D3D1] dark:border-[#44403C] accent-[#C2410C]"
                />
                <span>{ui.allowDimensionScaling}</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowPngPalette}
                  onChange={(e) => setAllowPngPalette(e.target.checked)}
                  className="w-4 h-4 rounded border-[#D6D3D1] dark:border-[#44403C] accent-[#C2410C]"
                />
                <span>{ui.optimizePngPalette}</span>
              </label>
            </div>
          </div>
        )}

        {mode === 'quality' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="quality-range"
                  className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4] flex items-center gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#C2410C] dark:text-[#FB923C]" aria-hidden="true" />
                  {ui.compressionQuality}
                </label>
                <span className="text-sm font-mono tabular-nums font-semibold text-[#C2410C] dark:text-[#FB923C]">
                  {quality}%
                </span>
              </div>
              <input
                id="quality-range"
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-[#C2410C]"
              />
              <div className="flex justify-between text-xs text-[#57534E] dark:text-[#A8A29E]">
                <span>{ui.smallestFile}</span>
                <span>{ui.recommendedQuality}</span>
                <span>{ui.maxQuality}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="quality-format-select"
                className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]"
              >
                {ui.outputFormat}
              </label>
              <select
                id="quality-format-select"
                value={outputFormat}
                onChange={(e) => setOutputFormat(e.target.value as OutputFormatOption)}
                className="w-full px-3 h-10 text-sm border border-[#D6D3D1] dark:border-[#44403C] rounded-lg bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] ember-input-focus"
              >
                <option value="original">{ui.keepOriginal}</option>
                <option value="image/jpeg">{ui.formatJpgLossy}</option>
                <option value="image/webp">{ui.formatWebpModern}</option>
                <option value="image/avif">{extUi.convertAvif}</option>
                <option value="image/png">{ui.formatPngLossless}</option>
              </select>
            </div>
          </div>
        )}

        {mode === 'optimize-web' && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                {ui.webBalancedTitle}
              </p>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E] max-w-2xl">
                {ui.webBalancedDesc}
              </p>
            </div>
            <div className="shrink-0">
              <label htmlFor="web-format-select" className="sr-only">
                {ui.outputFormat}
              </label>
              <select
                id="web-format-select"
                value={outputFormat}
                onChange={(e) => setOutputFormat(e.target.value as OutputFormatOption)}
                className="px-3 h-10 text-sm border border-[#D6D3D1] dark:border-[#44403C] rounded-lg bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] ember-input-focus"
              >
                <option value="original">{ui.keepOriginal}</option>
                <option value="image/webp">{ui.convertWebpRecommended}</option>
                <option value="image/avif">{extUi.convertAvif}</option>
                <option value="image/jpeg">{ui.convertJpgOption}</option>
                <option value="image/png">{ui.keepConvertPng}</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Before / After Interactive Modal */}
      <BeforeAfterPreview item={previewItem} locale={locale} onClose={() => setPreviewItem(null)} />
    </section>
  );
}
