/**
 * Applies controlled color bit-depth quantization with subtle ordered dithering to reduce PNG entropy
 * so lossless PNG DEFLATE compression achieves dramatically smaller file sizes while keeping alpha transparency.
 */
export function quantizeImageDataForPng(
  source: ImageData,
  levelsPerChannel: number,
): ImageData {
  const { width, height, data } = source;
  const out = new Uint8ClampedArray(data.length);
  const step = 255 / Math.max(1, levelsPerChannel - 1);

  // 2x2 Bayer threshold matrix normalized to [-0.5, 0.5]
  const bayer = [
    [-0.375, 0.125],
    [0.375, -0.125],
  ];

  for (let y = 0; y < height; y++) {
    const rowOffset = y * width * 4;
    const bayerRow = bayer[y & 1];
    for (let x = 0; x < width; x++) {
      const idx = rowOffset + x * 4;
      const dither = bayerRow[x & 1] * step * 0.65;

      out[idx] = Math.min(255, Math.max(0, Math.round((data[idx] + dither) / step) * step));
      out[idx + 1] = Math.min(255, Math.max(0, Math.round((data[idx + 1] + dither) / step) * step));
      out[idx + 2] = Math.min(255, Math.max(0, Math.round((data[idx + 2] + dither) / step) * step));
      // Quantize alpha gently only at aggressive levels, otherwise keep crisp alpha edges
      const a = data[idx + 3];
      out[idx + 3] = a === 0 || a === 255 ? a : Math.round(a / step) * step;
    }
  }

  return new ImageData(out, width, height);
}
