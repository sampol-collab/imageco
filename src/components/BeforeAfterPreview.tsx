import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Info,
  MoveHorizontal,
  X,
  XCircle,
} from 'lucide-react';
import type { QueueItem } from '../lib/compression/types';
import { formatBytes } from '../lib/compression/validation';
import { buildOutputFilename, triggerBlobDownload } from '../lib/compression/zip';
import { trackEvent } from '../lib/analytics';
import type { LocaleCode } from '../i18n/locales';
import { getUi } from '../i18n/ui';

interface BeforeAfterPreviewProps {
  item: QueueItem | null;
  onClose: () => void;
  locale?: LocaleCode;
}

export default function BeforeAfterPreview({
  item,
  onClose,
  locale = 'en',
}: BeforeAfterPreviewProps) {
  const [splitPercent, setSplitPercent] = useState(50);
  const [viewMode, setViewMode] = useState<'split' | 'side-by-side'>('split');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const ui = getUi(locale).previewModal;
  const wbUi = getUi(locale).workbench;

  useEffect(() => {
    setSplitPercent(50);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item || !item.result || !item.resultPreviewUrl) return null;

  const { result } = item;

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.min(100, Math.max(0, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleDownload = () => {
    const name = buildOutputFilename(item.file.name, result.outputExtension);
    triggerBlobDownload(result.blob, name);
    trackEvent('image_downloaded', {
      format: result.outputExtension,
      reductionPercent: Math.round(result.savedPercent),
    });
  };

  const statusBadge = () => {
    switch (result.attainment) {
      case 'achieved':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] dark:text-[#4ADE80] bg-[#16A34A]/10 border border-[#16A34A]/30 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {ui.targetAchieved}
          </span>
        );
      case 'already-under-target':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] bg-[#C2410C]/10 border border-[#C2410C]/30 px-2.5 py-1 rounded-full">
            <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {ui.alreadyUnderTarget}
          </span>
        );
      case 'approximate':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24] bg-[#F59E0B]/15 border border-[#F59E0B]/40 px-2.5 py-1 rounded-full">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {ui.approximate}
          </span>
        );
      case 'unachievable':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC2626] dark:text-[#F87171] bg-[#DC2626]/10 border border-[#DC2626]/30 px-2.5 py-1 rounded-full">
            <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {ui.unachievable}
          </span>
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/75 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl bg-[#F5F5F4] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#3F3A36] rounded-xl shadow-[0_24px_48px_rgba(28,25,23,0.22)] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-[#D6D3D1] dark:border-[#3F3A36] bg-[#FAFAF9] dark:bg-[#141210]">
          <div className="min-w-0 flex-1">
            <h3
              id="compare-modal-title"
              className="text-base font-display font-bold text-[#1C1917] dark:text-[#F5F5F4] truncate"
            >
              {ui.titlePrefix} {item.file.name}
            </h3>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5 font-mono tabular-nums">
              {formatBytes(result.originalBytes, 1, locale)} → {formatBytes(result.compressedBytes, 1, locale)} ·{' '}
              {result.savedPercent >= 0
                ? `${result.savedPercent.toFixed(1)}% ${ui.smaller} (${result.compressionRatio.toFixed(2)}:1)`
                : ui.noReduction}{' '}
              · {result.outputWidth}×{result.outputHeight}px · {result.outputExtension.toUpperCase()}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex border-b border-[#D6D3D1] dark:border-[#3F3A36] gap-1">
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'split'
                    ? 'text-[#C2410C] dark:text-[#FB923C] border-b-2 border-[#C2410C]'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]'
                }`}
              >
                {ui.splitSlider}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('side-by-side')}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'side-by-side'
                    ? 'text-[#C2410C] dark:text-[#FB923C] border-b-2 border-[#C2410C]'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]'
                }`}
              >
                {ui.sideBySide}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={ui.closeAria}
              className="p-2 text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4] hover:bg-[#E7E5E4] dark:hover:bg-[#292524] rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Visual Viewport */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-[#E7E5E4]/60 dark:bg-[#141210]">
          {viewMode === 'split' ? (
            <div className="space-y-3">
              {/* Keep dir="ltr" so pointer clientX - rect.left matches inset/left math in RTL languages */}
              <div
                ref={containerRef}
                dir="ltr"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                className="relative mx-auto max-h-[54vh] overflow-hidden rounded-xl border border-[#D6D3D1] dark:border-[#3F3A36] bg-[repeating-conic-gradient(#e7e5e4_0%_25%,#fafaf9_0%_50%)] dark:bg-[repeating-conic-gradient(#292524_0%_25%,#1c1917_0%_50%)] bg-[length:16px_16px] select-none touch-none cursor-ew-resize flex items-center justify-center"
                style={{ minHeight: '280px' }}
              >
                <img
                  src={result.compressedBytes > 0 ? item.resultPreviewUrl : item.originalPreviewUrl}
                  alt={`${ui.compressedBadge}: ${item.file.name}`}
                  className="max-h-[54vh] w-auto max-w-full object-contain pointer-events-none"
                />

                <div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                >
                  <img
                    src={item.originalPreviewUrl}
                    alt={`${ui.originalBadge}: ${item.file.name}`}
                    className="max-h-[54vh] w-auto max-w-full object-contain"
                  />
                </div>

                {/* Vertical Divider Handle */}
                <div
                  className="absolute inset-y-0 w-0.5 bg-[#C2410C] shadow-sm pointer-events-none"
                  style={{ left: `${splitPercent}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#C2410C] text-[#FAFAF9] shadow-md flex items-center justify-center border-2 border-[#FAFAF9]">
                    <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>

                <span className="absolute top-3 left-3 bg-[#1C1917]/85 text-[#FAFAF9] text-xs font-semibold px-2.5 py-1 rounded pointer-events-none font-mono tabular-nums">
                  {ui.originalBadge} · {formatBytes(result.originalBytes, 1, locale)}
                </span>
                <span className="absolute top-3 right-3 bg-[#C2410C]/90 text-[#FAFAF9] text-xs font-semibold px-2.5 py-1 rounded pointer-events-none font-mono tabular-nums">
                  {ui.compressedBadge} · {formatBytes(result.compressedBytes, 1, locale)}
                </span>
              </div>

              <div className="flex items-center justify-center gap-3">
                <label htmlFor="split-slider-range" className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
                  {ui.comparisonSplit}
                </label>
                <input
                  id="split-slider-range"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(splitPercent)}
                  onChange={(e) => setSplitPercent(Number(e.target.value))}
                  className="w-48 accent-[#C2410C]"
                />
                <span className="text-xs font-mono tabular-nums text-[#57534E] dark:text-[#A8A29E] w-10">
                  {Math.round(splitPercent)}%
                </span>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#FAFAF9] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#3F3A36] rounded-xl p-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] mb-2">
                  <span>{ui.originalLabel} ({item.formatLabel})</span>
                  <span className="font-mono tabular-nums">
                    {formatBytes(result.originalBytes, 1, locale)} · {result.originalWidth}×{result.originalHeight}px
                  </span>
                </div>
                <div className="bg-[repeating-conic-gradient(#e7e5e4_0%_25%,#fafaf9_0%_50%)] dark:bg-[repeating-conic-gradient(#292524_0%_25%,#1c1917_0%_50%)] bg-[length:16px_16px] rounded-lg border border-[#D6D3D1] dark:border-[#3F3A36] flex items-center justify-center p-2 min-h-[220px]">
                  <img
                    src={item.originalPreviewUrl}
                    alt={`${ui.originalBadge} ${item.file.name}`}
                    className="max-h-[42vh] w-auto object-contain"
                  />
                </div>
              </div>

              <div className="bg-[#FAFAF9] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#3F3A36] rounded-xl p-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] mb-2">
                  <span>{ui.compressedLabel} ({result.outputExtension.toUpperCase()})</span>
                  <span className="font-mono tabular-nums">
                    {formatBytes(result.compressedBytes, 1, locale)} · {result.outputWidth}×{result.outputHeight}px
                  </span>
                </div>
                <div className="bg-[repeating-conic-gradient(#e7e5e4_0%_25%,#fafaf9_0%_50%)] dark:bg-[repeating-conic-gradient(#292524_0%_25%,#1c1917_0%_50%)] bg-[length:16px_16px] rounded-lg border border-[#D6D3D1] dark:border-[#3F3A36] flex items-center justify-center p-2 min-h-[220px]">
                  <img
                    src={item.resultPreviewUrl}
                    alt={`${ui.compressedBadge} ${item.file.name}`}
                    className="max-h-[42vh] w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Metrics & Action Footer */}
        <div className="px-5 py-4 border-t border-[#D6D3D1] dark:border-[#3F3A36] bg-[#FAFAF9] dark:bg-[#141210] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              {statusBadge()}
              {result.qualityUsed !== null && (
                <span className="text-xs text-[#57534E] dark:text-[#A8A29E] font-mono tabular-nums">
                  {ui.qualityLabel} {result.qualityUsed}%
                </span>
              )}
              <span className="text-xs text-[#57534E] dark:text-[#A8A29E] font-mono tabular-nums">
                · {result.iterations} {result.iterations === 1 ? wbUi.passSingular : wbUi.passPlural}
              </span>
            </div>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{result.explanation}</p>
            {result.suggestion && (
              <p className="text-xs text-[#1C1917] dark:text-[#F5F5F4] font-semibold">{result.suggestion}</p>
            )}
          </div>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center justify-center gap-2 px-4 h-10 ember-btn-primary text-sm font-semibold rounded-lg whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            {ui.downloadPrefix} {result.outputExtension.toUpperCase()} ({formatBytes(result.compressedBytes, 1, locale)})
          </button>
        </div>
      </div>
    </div>
  );
}
