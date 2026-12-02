import type { LocaleCode } from '../../i18n/locales';

export type SupportedMime =
  | 'image/jpeg'
  | 'image/png'
  | 'image/webp'
  | 'image/avif'
  | 'image/bmp'
  | 'image/gif'
  | 'image/svg+xml';

export type OutputFormatOption =
  | 'original'
  | 'image/jpeg'
  | 'image/png'
  | 'image/webp'
  | 'image/avif';

export type CompressionMode = 'target-size' | 'quality' | 'optimize-web';

export type TargetStrategy = 'below' | 'closest';

export type TargetAttainmentStatus =
  | 'achieved'
  | 'approximate'
  | 'unachievable'
  | 'already-under-target';

export interface ValidationResult {
  valid: boolean;
  detectedMime?: SupportedMime;
  formatLabel?: string;
  error?: string;
  unsupportedReason?: string;
}

export interface CompressionOptions {
  mode: CompressionMode;
  targetBytes?: number; // Required when mode === 'target-size'
  targetStrategy: TargetStrategy;
  quality: number; // 0.1 to 1.0 when mode === 'quality'
  outputFormat: OutputFormatOption;
  allowDimensionScaling: boolean;
  allowPngPaletteOptimization: boolean;
  maxWidth?: number;
  maxHeight?: number;
  resizePercent?: number;
  maintainAspectRatio?: boolean;
  locale?: LocaleCode;
}

export interface CompressionResult {
  blob: Blob;
  outputMime: SupportedMime;
  outputExtension: 'jpg' | 'png' | 'webp' | 'avif' | 'svg';
  originalBytes: number;
  compressedBytes: number;
  savedBytes: number;
  savedPercent: number;
  compressionRatio: number;
  originalWidth: number;
  originalHeight: number;
  outputWidth: number;
  outputHeight: number;
  qualityUsed: number | null; // null when lossless PNG or SVG vector
  iterations: number;
  scaledDown: boolean;
  paletteReduced: boolean;
  attainment: TargetAttainmentStatus;
  explanation: string;
  suggestion?: string;
}

export interface QueueItem {
  id: string;
  file: File;
  relativePath?: string;
  detectedMime: SupportedMime;
  formatLabel: string;
  originalWidth: number;
  originalHeight: number;
  originalPreviewUrl: string;
  customTargetBytes?: number; // Optional per-image override
  status: 'queued' | 'processing' | 'done' | 'error' | 'cancelled';
  progress: number; // 0..100
  result?: CompressionResult;
  resultPreviewUrl?: string;
  error?: string;
}
