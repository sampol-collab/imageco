import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Archive,
  Download,
  FileImage,
  FolderUp,
  Link2,
  Link2Off,
  Loader2,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import {
  collectFilesFromDataTransfer,
  readImageDimensions,
  runImageCompression,
  type CollectedFileEntry,
} from '../lib/compression/runner';
import type { CompressionOptions, OutputFormatOption, QueueItem } from '../lib/compression/types';
import {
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
import type { LocaleCode } from '../i18n/locales';
import { getUi } from '../i18n/ui';
import { getExtensionsUi } from '../i18n/extensionsUi';

export interface ImageResizerToolProps {
  locale?: LocaleCode;
}

export default function ImageResizerTool({ locale = 'en' }: ImageResizerToolProps) {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [resizeBy, setResizeBy] = useState<'dimensions' | 'percent'>('dimensions');
  const [widthPx, setWidthPx] = useState<number>(1200);
  const [heightPx, setHeightPx] = useState<number>(800);
  const [percent, setPercent] = useState<number>(50);
  const [maintainAspectRatio, setMaintainAspectRatio] = useState<boolean>(true);
  const [combineCompression, setCombineCompression] = useState<boolean>(true);
  const [quality, setQuality] = useState<number>(85);
  const [outputFormat, setOutputFormat] = useState<OutputFormatOption>('original');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const ui = getUi(locale).resizer;
  const wbUi = getUi(locale).workbench;
  const extUi = getExtensionsUi(locale);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const dimTabRef = useRef<HTMLButtonElement | null>(null);
  const pctTabRef = useRef<HTMLButtonElement | null>(null);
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

  const firstImage = queue[0];

  const handleWidthChange = (val: number) => {
    const cleanW = Math.max(1, Math.round(val || 1));
    setWidthPx(cleanW);
    if (maintainAspectRatio && firstImage) {
      const ratio = firstImage.originalHeight / firstImage.originalWidth;
      setHeightPx(Math.max(1, Math.round(cleanW * ratio)));
    }
  };

  const handleHeightChange = (val: number) => {
    const cleanH = Math.max(1, Math.round(val || 1));
    setHeightPx(cleanH);
    if (maintainAspectRatio && firstImage) {
      const ratio = firstImage.originalWidth / firstImage.originalHeight;
      setWidthPx(Math.max(1, Math.round(cleanH * ratio)));
    }
  };

  const addFiles = useCallback(async (input: FileList | File[] | CollectedFileEntry[]) => {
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
    const added: QueueItem[] = [];

    for (const { file, relativePath } of normalized) {
      if (isIgnorableSystemFile(file.name)) continue;

      const validation = await validateImageFile(file, locale);
      if (!validation.valid || !validation.detectedMime) {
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
        const url = URL.createObjectURL(file);
        const id =
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

        added.push({
          id,
          file,
          relativePath,
          detectedMime: validation.detectedMime,
          formatLabel: validation.formatLabel || 'Image',
          originalWidth: dims.width,
          originalHeight: dims.height,
          originalPreviewUrl: url,
          status: 'queued',
          progress: 0,
        });
      } catch {
        newErrors.push(`${extUi.decodeImageError} (${file.name})`);
      }
    }

    setErrors(newErrors.slice(0, 8));
    if (added.length > 0) {
      setQueue((prev) => {
        const next = [...prev, ...added];
        if (prev.length === 0 && added[0]) {
          setWidthPx(Math.min(1200, added[0].originalWidth));
          const ratio = added[0].originalHeight / added[0].originalWidth;
          setHeightPx(Math.round(Math.min(1200, added[0].originalWidth) * ratio));
        }
        return next;
      });
      trackEvent('image_uploaded', { count: added.length });
    }
  }, [extUi.decodeImageError, extUi.unsupportedFileLabel, locale]);

  const handleResizeAll = async () => {
    if (queue.length === 0 || isProcessing) return;
    setIsProcessing(true);
    setErrors([]);

    const items = queueRef.current;

    for (const item of items) {
      setQueue((prev) =>
        prev.map((it) =>
          it.id === item.id ? { ...it, status: 'processing', progress: 20 } : it,
        ),
      );

      const options: CompressionOptions = {
        mode: 'quality',
        targetStrategy: 'below',
        quality: combineCompression ? quality / 100 : 0.96,
        outputFormat,
        allowDimensionScaling: false,
        allowPngPaletteOptimization: false,
        maintainAspectRatio,
        maxWidth: resizeBy === 'dimensions' ? widthPx : undefined,
        maxHeight: resizeBy === 'dimensions' ? heightPx : undefined,
        resizePercent: resizeBy === 'percent' ? percent : undefined,
        locale,
      };

      try {
        const res = await runImageCompression({
          id: item.id,
          file: item.file,
          detectedMime: item.detectedMime,
          options,
        });
        const preview = URL.createObjectURL(res.blob);
        setQueue((prev) =>
          prev.map((it) =>
            it.id === item.id
              ? { ...it, status: 'done', progress: 100, result: res, resultPreviewUrl: preview }
              : it,
          ),
        );
        trackEvent('resizing_completed', { format: res.outputExtension });
      } catch (err) {
        setQueue((prev) =>
          prev.map((it) =>
            it.id === item.id
              ? {
                  ...it,
                  status: 'error',
                  progress: 0,
                  error: err instanceof Error ? err.message : extUi.resizeFailed,
                }
              : it,
          ),
        );
      }
    }

    setIsProcessing(false);
  };

  const doneCount = queue.filter((i) => i.status === 'done' && i.result).length;

  const handleResizerTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const next = resizeBy === 'dimensions' ? 'percent' : 'dimensions';
      setResizeBy(next);
      (next === 'dimensions' ? dimTabRef.current : pctTabRef.current)?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setResizeBy('dimensions');
      dimTabRef.current?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      setResizeBy('percent');
      pctTabRef.current?.focus();
    }
  };

  return (
    <section
      aria-label={extUi.resizerAria}
      className="bg-[#F5F5F4] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#3F3A36] rounded-xl overflow-hidden transition-colors duration-150"
    >
      <div className="px-4 sm:px-6 border-b border-[#D6D3D1] dark:border-[#3F3A36] bg-[#FAFAF9] dark:bg-[#141210] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1" role="tablist" aria-label={extUi.resizerAria}>
          <button
            ref={dimTabRef}
            id="resizer-tab-dimensions"
            type="button"
            role="tab"
            aria-selected={resizeBy === 'dimensions'}
            aria-controls="resizer-tabpanel"
            tabIndex={resizeBy === 'dimensions' ? 0 : -1}
            onClick={() => setResizeBy('dimensions')}
            onKeyDown={handleResizerTabKeyDown}
            className={`px-3.5 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
              resizeBy === 'dimensions'
                ? 'border-[#C2410C] text-[#C2410C] dark:text-[#FB923C]'
                : 'border-transparent text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]'
            }`}
          >
            {ui.byDimensions}
          </button>
          <button
            ref={pctTabRef}
            id="resizer-tab-percent"
            type="button"
            role="tab"
            aria-selected={resizeBy === 'percent'}
            aria-controls="resizer-tabpanel"
            tabIndex={resizeBy === 'percent' ? 0 : -1}
            onClick={() => setResizeBy('percent')}
            onKeyDown={handleResizerTabKeyDown}
            className={`px-3.5 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
              resizeBy === 'percent'
                ? 'border-[#C2410C] text-[#C2410C] dark:text-[#FB923C]'
                : 'border-transparent text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]'
            }`}
          >
            {ui.byPercent}
          </button>
        </div>

        <span className="text-xs text-[#57534E] dark:text-[#A8A29E] pb-2 sm:pb-0">
          {ui.localCanvasHint}
        </span>
      </div>

      <div
        id="resizer-tabpanel"
        role="tabpanel"
        aria-labelledby={resizeBy === 'dimensions' ? 'resizer-tab-dimensions' : 'resizer-tab-percent'}
        tabIndex={0}
        className="px-4 sm:px-6 py-5 border-b border-[#D6D3D1] dark:border-[#3F3A36] space-y-5 focus:outline-none"
      >
        {resizeBy === 'dimensions' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-end gap-4">
              <div>
                <label htmlFor="resize-width" className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4] mb-1.5">
                  {ui.widthPx}
                </label>
                <input
                  id="resize-width"
                  type="number"
                  min={16}
                  max={12000}
                  value={widthPx}
                  onChange={(e) => handleWidthChange(Number(e.target.value))}
                  className="w-28 px-3 h-10 text-base font-mono tabular-nums border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] rounded-lg ember-input-focus"
                />
              </div>

              <button
                type="button"
                onClick={() => setMaintainAspectRatio(!maintainAspectRatio)}
                aria-pressed={maintainAspectRatio}
                className={`inline-flex items-center gap-1.5 px-3 h-10 text-xs font-semibold rounded-lg border transition-colors ${
                  maintainAspectRatio
                    ? 'bg-[#C2410C]/10 border-[#C2410C]/40 text-[#C2410C] dark:text-[#FB923C]'
                    : 'bg-[#FAFAF9] dark:bg-[#292524] border-[#D6D3D1] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E]'
                }`}
              >
                {maintainAspectRatio ? (
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Link2Off className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                {maintainAspectRatio ? ui.aspectLocked : ui.freeDimensions}
              </button>

              <div>
                <label htmlFor="resize-height" className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4] mb-1.5">
                  {ui.heightPx}
                </label>
                <input
                  id="resize-height"
                  type="number"
                  min={16}
                  max={12000}
                  value={heightPx}
                  onChange={(e) => handleHeightChange(Number(e.target.value))}
                  className="w-28 px-3 h-10 text-base font-mono tabular-nums border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] rounded-lg ember-input-focus"
                />
              </div>

              <div>
                <label htmlFor="resizer-format" className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4] mb-1.5">
                  {ui.outputFormat}
                </label>
                <select
                  id="resizer-format"
                  value={outputFormat}
                  onChange={(e) => setOutputFormat(e.target.value as OutputFormatOption)}
                  className="px-3 h-10 text-sm border border-[#D6D3D1] dark:border-[#44403C] rounded-lg bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] ember-input-focus"
                >
                  <option value="original">{ui.keepOriginal}</option>
                  <option value="image/jpeg">JPG / JPEG</option>
                  <option value="image/png">PNG</option>
                  <option value="image/webp">WebP</option>
                  <option value="image/avif">AVIF</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="text-[#57534E] dark:text-[#A8A29E] self-center">{ui.commonPresets}</span>
              {[
                { label: '1920×1080 (HD)', w: 1920, h: 1080 },
                { label: '1200×630 (OG)', w: 1200, h: 630 },
                { label: '1080×1080 (1:1)', w: 1080, h: 1080 },
                { label: '800×800', w: 800, h: 800 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setMaintainAspectRatio(false);
                    setWidthPx(p.w);
                    setHeightPx(p.h);
                  }}
                  className="px-3 py-1 bg-[#E7E5E4]/70 dark:bg-[#292524] hover:bg-[#E7E5E4] dark:hover:bg-[#3F3A36] border border-[#D6D3D1] dark:border-[#44403C] rounded-full font-mono tabular-nums text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-end gap-6">
            <div className="space-y-2 flex-1 min-w-[220px]">
              <div className="flex justify-between text-xs font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                <label htmlFor="resize-percent">{ui.scalePercentage}</label>
                <span className="font-mono tabular-nums text-[#C2410C] dark:text-[#FB923C]">{percent}%</span>
              </div>
              <input
                id="resize-percent"
                type="range"
                min={10}
                max={200}
                step={5}
                value={percent}
                onChange={(e) => setPercent(Number(e.target.value))}
                className="w-full accent-[#C2410C]"
              />
              <div className="flex gap-2">
                {[25, 50, 75, 100, 150].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setPercent(pct)}
                    className={`px-3 py-1 text-xs font-mono tabular-nums font-semibold rounded-full border ${
                      percent === pct
                        ? 'bg-[#C2410C] border-[#C2410C] text-[#FAFAF9]'
                        : 'bg-[#E7E5E4]/70 dark:bg-[#292524] border-[#D6D3D1] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E]'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="resizer-pct-format" className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4] mb-1.5">
                {ui.outputFormat}
              </label>
              <select
                id="resizer-pct-format"
                value={outputFormat}
                onChange={(e) => setOutputFormat(e.target.value as OutputFormatOption)}
                className="px-3 h-10 text-sm border border-[#D6D3D1] dark:border-[#44403C] rounded-lg bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] ember-input-focus"
              >
                <option value="original">{ui.keepOriginal}</option>
                <option value="image/jpeg">JPG / JPEG</option>
                <option value="image/png">PNG</option>
                <option value="image/webp">WebP</option>
                <option value="image/avif">AVIF</option>
              </select>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#D6D3D1] dark:border-[#3F3A36] text-xs text-[#57534E] dark:text-[#A8A29E]">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={combineCompression}
              onChange={(e) => setCombineCompression(e.target.checked)}
              className="w-4 h-4 rounded border-[#D6D3D1] accent-[#C2410C]"
            />
            <span>{ui.combineCompression}</span>
          </label>
          {combineCompression && (
            <div className="inline-flex items-center gap-2">
              <label htmlFor="resizer-quality" className="font-semibold">
                {ui.qualityLabel}
              </label>
              <input
                id="resizer-quality"
                type="range"
                min={30}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-28 accent-[#C2410C]"
              />
              <span className="font-mono tabular-nums font-semibold text-[#1C1917] dark:text-[#F5F5F4]">{quality}%</span>
            </div>
          )}
        </div>
      </div>

      {/* Dropzone */}
      <div className="p-4 sm:p-6 bg-[#FAFAF9] dark:bg-[#141210]/40">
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
            if (entries.length) void addFiles(entries);
          }}
          className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors duration-150 ${
            isDragging
              ? 'border-[#C2410C] bg-[#C2410C]/5'
              : 'border-[#D6D3D1] dark:border-[#44403C] bg-[#F5F5F4]/60 dark:bg-[#1C1917]/60 hover:border-[#78716C]'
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
          />

          <div className="max-w-lg mx-auto space-y-3">
            <div className="mx-auto w-10 h-10 rounded-lg bg-[#E7E5E4] dark:bg-[#292524] border border-[#D6D3D1] dark:border-[#44403C] flex items-center justify-center text-[#C2410C] dark:text-[#FB923C]">
              <Upload className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
              {ui.dropToResize}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 h-10 ember-btn-primary text-sm font-semibold rounded-lg whitespace-nowrap"
              >
                <FileImage className="w-4 h-4" aria-hidden="true" />
                {ui.selectImages}
              </button>
              <button
                type="button"
                onClick={() => folderInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 h-10 bg-transparent hover:bg-[#E7E5E4] dark:hover:bg-[#292524] border border-[#D6D3D1] dark:border-[#44403C] text-[#1C1917] dark:text-[#F5F5F4] text-sm font-semibold rounded-lg whitespace-nowrap"
              >
                <FolderUp className="w-4 h-4 text-[#C2410C] dark:text-[#FB923C]" aria-hidden="true" />
                {extUi.selectFolder}
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    const sample = await createSampleImageFile(locale);
                    await addFiles([sample]);
                  } catch (err) {
                    setErrors([err instanceof Error ? err.message : extUi.sampleGenerateError]);
                  }
                }}
                className="inline-flex items-center gap-2 px-4 h-10 bg-transparent hover:bg-[#E7E5E4] dark:hover:bg-[#292524] border border-[#D6D3D1] dark:border-[#44403C] text-[#1C1917] dark:text-[#F5F5F4] text-sm font-semibold rounded-lg whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                {ui.trySample}
              </button>
            </div>
          </div>
        </div>

        {errors.length > 0 && (
          <div role="alert" className="mt-4 p-3 rounded-xl border border-[#DC2626]/30 bg-[#DC2626]/10 text-xs text-[#DC2626] dark:text-[#FCA5A5] flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              {errors.map((e, i) => (
                <p key={i}>{e}</p>
              ))}
            </div>
          </div>
        )}

        {queue.length > 0 && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                {ui.filesToResize} ({queue.length})
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleResizeAll}
                  disabled={isProcessing}
                  className="inline-flex items-center gap-2 px-5 h-10 ember-btn-primary text-sm font-semibold rounded-lg disabled:opacity-60 whitespace-nowrap"
                >
                  {isProcessing && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  {queue.length > 1 ? `${ui.resizeAll} (${queue.length})` : ui.resizeImage}
                </button>

                {doneCount > 1 && (
                  <button
                    type="button"
                    onClick={async () => {
                      setIsZipping(true);
                      try {
                        await downloadBatchAsZip(queue, 'imagecompressplus-resized.zip');
                      } finally {
                        setIsZipping(false);
                      }
                    }}
                    disabled={isZipping}
                    className="inline-flex items-center gap-2 px-4 h-10 bg-[#1C1917] dark:bg-[#F5F5F4] text-[#FAFAF9] dark:text-[#1C1917] text-sm font-semibold rounded-lg whitespace-nowrap"
                  >
                    <Archive className="w-4 h-4" aria-hidden="true" />
                    {ui.downloadZip} ({doneCount})
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    queue.forEach((i) => {
                      URL.revokeObjectURL(i.originalPreviewUrl);
                      if (i.resultPreviewUrl) URL.revokeObjectURL(i.resultPreviewUrl);
                    });
                    setQueue([]);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 h-10 text-xs font-semibold border border-[#D6D3D1] dark:border-[#44403C] hover:bg-[#E7E5E4] dark:hover:bg-[#292524] text-[#57534E] dark:text-[#A8A29E] rounded-lg"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {ui.clear}
                </button>
              </div>
            </div>

            <ul className="divide-y divide-[#D6D3D1] dark:divide-[#3F3A36] border border-[#D6D3D1] dark:border-[#3F3A36] rounded-xl overflow-hidden bg-[#FAFAF9] dark:bg-[#1C1917]">
              {queue.map((item) => (
                <li
                  key={item.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.resultPreviewUrl || item.originalPreviewUrl}
                      alt={item.file.name}
                      className="w-12 h-12 rounded-lg object-cover border border-[#D6D3D1] dark:border-[#44403C] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4] truncate">
                        {item.file.name}
                      </p>
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E] font-mono tabular-nums">
                        {ui.originalLabel} {item.originalWidth}×{item.originalHeight}px ·{' '}
                        {formatBytes(item.file.size, 1, locale)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {item.status === 'done' && item.result && (
                      <>
                        <div className="text-end font-mono tabular-nums">
                          <div className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                            {item.result.outputWidth}×{item.result.outputHeight}px
                          </div>
                          <div className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                            {formatBytes(item.result.compressedBytes, 1, locale)} ·{' '}
                            {item.result.outputExtension.toUpperCase()}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            triggerBlobDownload(
                              item.result!.blob,
                              buildOutputFilename(
                                item.file.name,
                                item.result!.outputExtension,
                                `-${item.result!.outputWidth}x${item.result!.outputHeight}`,
                              ),
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 h-8 ember-btn-primary text-xs font-semibold rounded-lg whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          {ui.download}
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setQueue((prev) => prev.filter((it) => it.id !== item.id))
                      }
                      aria-label={`${wbUi.removeFileLabel} ${item.file.name}`}
                      className="p-2 text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4] rounded-lg hover:bg-[#E7E5E4] dark:hover:bg-[#292524]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
