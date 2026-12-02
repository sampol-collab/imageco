import assert from 'node:assert/strict';
import { optimizeSvgMarkup } from '../src/lib/compression/svg';

// 1. Valid SVG with gradients, <use>, and decimals must stay functional and valid
const benignSvg = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Illustrator export -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 120 120">
  <metadata>Private tool metadata</metadata>
  <defs>
    <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#C2410C"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <circle id="dot" cx="12.34567" cy="24.98765" r="8"/>
  </defs>
  <path d="M10.12345 20.67891 L100 100" fill="url(#grad)"/>
  <use xlink:href="#dot"/>
</svg>`;

const benignResult = optimizeSvgMarkup(benignSvg, 2);
assert.equal(benignResult.width, 120);
assert.equal(benignResult.height, 120);
assert.ok(benignResult.optimizedSvg.includes('<linearGradient id="grad"'));
assert.ok(benignResult.optimizedSvg.includes('<use xlink:href="#dot"/>'));
assert.ok(benignResult.optimizedSvg.includes('10.12 20.68'));
assert.ok(!benignResult.optimizedSvg.includes('<metadata>'));
assert.ok(!benignResult.optimizedSvg.includes('Illustrator export'));

// 2. Malicious SVG attack vectors
const maliciousCases: Array<{ name: string; input: string; forbidden: RegExp[] }> = [
  {
    name: 'Direct <script> tag',
    input: '<svg viewBox="0 0 10 10"><script>alert(1)</script><rect width="10" height="10"/></svg>',
    forbidden: [/<script/i, /alert\(1\)/i],
  },
  {
    name: 'Nested <scr<script>ipt> bypass',
    input: '<svg viewBox="0 0 10 10"><scr<script>ipt>alert(2)</scr</script>ipt><circle r="4"/></svg>',
    forbidden: [/<script/i, /alert\(2\)/i],
  },
  {
    name: 'Namespaced <svg:script> tag',
    input: '<svg viewBox="0 0 10 10"><svg:script>fetch("https://evil.test")</svg:script></svg>',
    forbidden: [/script/i, /evil\.test/i],
  },
  {
    name: '<foreignObject> with embedded HTML/iframe',
    input: '<svg viewBox="0 0 10 10"><foreignObject width="10" height="10"><body xmlns="http://www.w3.org/1999/xhtml"><iframe src="https://evil.test"></iframe></body></foreignObject></svg>',
    forbidden: [/foreignObject/i, /<iframe/i],
  },
  {
    name: '<object> and <embed>',
    input: '<svg viewBox="0 0 10 10"><object data="data:text/html,hi"></object><embed src="x"/></svg>',
    forbidden: [/<object/i, /<embed/i],
  },
  {
    name: 'Inline event handlers (onload, onclick, quoted & unquoted)',
    input: '<svg onload=alert(1) viewBox="0 0 10 10"><rect onclick="alert(2)" svg:onfocus=\'alert(3)\' width="5" height="5"/></svg>',
    forbidden: [/onload/i, /onclick/i, /onfocus/i, /alert\(/i],
  },
  {
    name: 'javascript: and HTML-entity obfuscated xlink:href',
    input: '<svg viewBox="0 0 10 10"><a xlink:href="&#x6a;ava&#x09;script:alert(4)"><text>click</text></a><a href="vbscript:msgbox(1)">v</a></svg>',
    forbidden: [/javascript:/i, /vbscript:/i, /alert\(4\)/i],
  },
  {
    name: 'data:text/html and data:image/svg+xml URIs',
    input: '<svg viewBox="0 0 10 10"><image href="data:text/html,<script>alert(5)</script>"/><image href="data:image/png;base64,AAAA"/></svg>',
    forbidden: [/data:text\/html/i, /alert\(5\)/i],
  },
  {
    name: 'SMIL <animate>/<set> mutating href or event handlers',
    input: '<svg viewBox="0 0 10 10"><a><set attributeName="href" to="javascript:alert(6)"/><animate attributeName="onbegin" to="alert(7)"/></a></svg>',
    forbidden: [/javascript:/i, /onbegin/i, /alert\(/i],
  },
  {
    name: 'CSS <style> @import and inline style expression()',
    input: '<svg viewBox="0 0 10 10"><style>@import url("https://evil.test/x.css"); rect { background: url("javascript:alert(8)"); }</style><rect style="width:expression(alert(9));fill:red"/></svg>',
    forbidden: [/@import/i, /javascript:/i, /expression\(/i, /alert\(/i],
  },
];

for (const testCase of maliciousCases) {
  const { optimizedSvg } = optimizeSvgMarkup(testCase.input);
  for (const pattern of testCase.forbidden) {
    assert.ok(
      !pattern.test(optimizedSvg),
      `[${testCase.name}] failed: output still matched ${pattern} -> ${optimizedSvg}`,
    );
  }
}

// Confirm safe base64 PNG <image> survived in case 8 while data:text/html was removed
const imgCase = optimizeSvgMarkup(maliciousCases[7].input);
assert.ok(imgCase.optimizedSvg.includes('data:image/png;base64,AAAA'));

console.log(`PASS: All ${maliciousCases.length + 1} SVG optimizer & sanitizer security checks passed.`);
