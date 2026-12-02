/**
 * Pure client-side SVG vector optimizer & sanitizer.
 * Safely strips active scripts, event handlers, dangerous URI schemes,
 * foreignObject/embed frames, XML comments, editor metadata, redundant
 * whitespace, and excessive floating-point precision without breaking valid SVG vectors.
 */

const DANGEROUS_TAG_PATTERN =
  /<(?:[a-zA-Z0-9_-]+:)?(script|foreignObject|iframe|frame|frameset|object|embed|applet|base|link|meta|handler|listener)\b[^>]*>[\s\S]*?<\/(?:[a-zA-Z0-9_-]+:)?\1\s*>/gi;

const DANGEROUS_SELF_CLOSING_OR_UNCLOSED_PATTERN =
  /<(?:[a-zA-Z0-9_-]+:)?(script|foreignObject|iframe|frame|frameset|object|embed|applet|base|link|meta|handler|listener)\b[^>]*\/?>/gi;

const ANIMATE_TAG_PATTERN =
  /<(?:[a-zA-Z0-9_-]+:)?(?:animate|animateColor|animateMotion|animateTransform|set)\b([^>]*)(?:\/>|>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?(?:animate|animateColor|animateMotion|animateTransform|set)\s*>)/gi;

const EVENT_HANDLER_ATTR_PATTERN =
  /(^|[\s"'/])(?:[a-zA-Z0-9_-]+:)?on[a-zA-Z0-9_:-]*\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;

const URI_ATTR_PATTERN =
  /(^|\s)((?:[a-zA-Z0-9_-]+:)?(?:href|src|action|formaction|poster|data|from|to|values))\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/gi;

const STYLE_ATTR_PATTERN = /(^|\s)style\s*=\s*("([^"]*)"|'([^']*)')/gi;

const STYLE_BLOCK_PATTERN = /<style\b([^>]*)>([\s\S]*?)<\/style>/gi;

function decodeHtmlEntitiesForSchemeCheck(raw: string): string {
  return raw
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex: string) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : '';
    })
    .replace(/&#([0-9]+);?/g, (_, dec: string) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : '';
    })
    .replace(/&colon;/gi, ':')
    .replace(/&tab;/gi, '\t')
    .replace(/&newline;/gi, '\n')
    .replace(/&amp;/gi, '&');
}

function isDangerousUriValue(rawValue: string): boolean {
  const decoded = decodeHtmlEntitiesForSchemeCheck(rawValue);
  // eslint-disable-next-line no-control-regex
  const compact = decoded.replace(/[\u0000-\u0020\u007f-\u009f\s]+/g, '').toLowerCase();
  return (
    compact.startsWith('javascript:') ||
    compact.startsWith('vbscript:') ||
    compact.startsWith('livescript:') ||
    /^data:(?:text\/html|application\/|image\/svg\+xml)/i.test(compact)
  );
}

function sanitizeStyleText(cssText: string): string {
  return cssText
    .replace(/@import\b[^;]*(?:;|$)/gi, '')
    .replace(/expression\s*\([^)]*\)/gi, 'none')
    .replace(/-moz-binding\s*:[^;]*(?:;|$)/gi, '')
    .replace(/behavior\s*:[^;]*(?:;|$)/gi, '')
    .replace(/url\s*\(\s*([^)]+)\)/gi, (full, inner: string) => {
      const cleaned = inner.trim().replace(/^["']|["']$/g, '');
      if (isDangerousUriValue(cleaned)) {
        return 'url(#removed)';
      }
      return full;
    });
}

function stripDangerousSvgConstructs(input: string): string {
  let out = input;

  for (let pass = 0; pass < 10; pass++) {
    const prev = out;

    out = out
      .replace(/^\uFEFF/, '')
      .replace(/<\?xml[\s\S]*?\?>/gi, '')
      .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
      .replace(/<!ENTITY[\s\S]*?>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      // Remove SVG dangerous paired and self-closing/unclosed active elements
      .replace(DANGEROUS_TAG_PATTERN, '')
      .replace(DANGEROUS_SELF_CLOSING_OR_UNCLOSED_PATTERN, '')
      // Remove SMIL animation tags targeting href, xlink:href, or on* event attributes
      .replace(ANIMATE_TAG_PATTERN, (full, attrs: string) => {
        const attrNameMatch = attrs.match(/\battributeName\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const targetAttr = (attrNameMatch?.[1] ?? attrNameMatch?.[2] ?? attrNameMatch?.[3] ?? '')
          .trim()
          .toLowerCase();
        if (
          targetAttr === 'href' ||
          targetAttr === 'xlink:href' ||
          targetAttr.endsWith(':href') ||
          targetAttr.startsWith('on') ||
          /\b(?:href|src)\s*=/.test(attrs.toLowerCase())
        ) {
          return '';
        }
        return full;
      })
      // Remove inline event handler attributes (onload, onclick, onbegin, svg:onload, etc.)
      .replace(EVENT_HANDLER_ATTR_PATTERN, (_m, prefix: string) => (prefix === '' ? '' : ' '))
      // Sanitize URI attributes (href, xlink:href, src, etc.)
      .replace(
        URI_ATTR_PATTERN,
        (full, ws: string, attrName: string, _rawQuoted: string, dq?: string, sq?: string, bare?: string) => {
          const val = dq ?? sq ?? bare ?? '';
          if (isDangerousUriValue(val)) {
            return ws ? ' ' : '';
          }
          // Preserve safe local fragment references, raster data URIs, etc.
          void attrName;
          return full;
        },
      )
      // Sanitize inline style="..." attributes
      .replace(STYLE_ATTR_PATTERN, (_m, ws: string, quoted: string, dq?: string, sq?: string) => {
        const inner = dq ?? sq ?? '';
        const sanitized = sanitizeStyleText(inner);
        const quoteChar = quoted.startsWith("'") ? "'" : '"';
        return `${ws}style=${quoteChar}${sanitized}${quoteChar}`;
      })
      // Sanitize <style> blocks
      .replace(STYLE_BLOCK_PATTERN, (_m, attrs: string, css: string) => {
        return `<style${attrs}>${sanitizeStyleText(css)}</style>`;
      });

    if (out === prev) {
      break;
    }
  }

  return out;
}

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

  let out = stripDangerousSvgConstructs(rawSvg)
    // Remove editor metadata blocks (<metadata>, <sodipodi:namedview>)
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
