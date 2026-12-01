/**
 * Pure client-side SVG vector optimizer.
 * Safely strips XML comments, editor metadata, redundant namespaces, whitespace,
 * and excessive floating-point precision without altering vector appearance.
 */

export function parseSvgDimensions(svgText: string): { width: number; height: number } {
  const widthMatch = svgText.match(/\bwidth=["']\s*([0-9.]+)(?:px)?\s*["']/i);
  const heightMatch = svgText.match(/\bheight=["']\s*([0-9.]+)(?:px)?\s*["']/i);

  let width = widthMatch ? Math.round(parseFloat(widthMatch[1])) : 0;
  let height = heightMatch ? Math.round(parseFloat(heightMatch[1])) : 0;

  if (!width || !height) {
    const viewBoxMatch = svgText.match(/\bviewBox=["']\s*[-0-9.]+\s+[-0-9.]+\s+([0-9.]+)\s+([0-9.]+)\s*["']/i);
    if (viewBoxMatch) {
      width = width || Math.max(1, Math.round(parseFloat(viewBoxMatch[1])));
      height = height || Math.max(1, Math.round(parseFloat(viewBoxMatch[2])));
    }
  }

  return {
    width: width > 0 ? width : 512,
    height: height > 0 ? height : 512,
  };
}

export function optimizeSvgMarkup(
  rawSvg: string,
  precision = 2,
): { optimizedSvg: string; width: number; height: number } {
  const dims = parseSvgDimensions(rawSvg);

  let out = rawSvg
    // Remove UTF-8 BOM & XML declaration if present
    .replace(/^\uFEFF/, '')
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    // Remove HTML/XML comments
    .replace(/<!--[\s\S]*?-->/g, '')
    // Remove editor metadata blocks (<metadata>, <sodipodi:namedview>, <inkscape:*>)
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
    .replace(/<sodipodi:namedview[\s\S]*?(?:\/>|<\/sodipodi:namedview>)/gi, '')
    // Remove common editor-only namespaces & attributes while leaving core SVG/xlink intact
    .replace(/\s+xmlns:(?:inkscape|sodipodi|sketch|dc|cc|rdf|illustrator|adobe|serif)=["'][^"']*["']/gi, '')
    .replace(/\s+(?:inkscape|sodipodi|sketch):[a-zA-Z0-9_-]+=["'][^"']*["']/gi, '')
    .replace(/\s+data-name=["'][^"']*["']/gi, '')
    // Remove empty <defs/> or <defs></defs>
    .replace(/<defs>\s*<\/defs>/gi, '')
    // Collapse whitespace inside tags & between tags carefully
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+\/>/g, '/>')
    .replace(/\s+>/g, '>')
    .trim();

  // Safely trim overly long decimals (e.g. 12.3456789 -> 12.35) inside path data and coordinate attributes
  const factor = Math.pow(10, precision);
  out = out.replace(/(-?\d+\.\d{4,})/g, (numStr) => {
    const num = Number(numStr);
    if (!Number.isFinite(num)) return numStr;
    const rounded = Math.round(num * factor) / factor;
    return String(rounded);
  });

  // Remove empty group wrappers <g></g>
  let prevLen = -1;
  while (out.length !== prevLen) {
    prevLen = out.length;
    out = out.replace(/<g(?:\s+[^>]*)?>\s*<\/g>/gi, '');
  }

  return {
    optimizedSvg: out,
    width: dims.width,
    height: dims.height,
  };
}
