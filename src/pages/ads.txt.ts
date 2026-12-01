import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../config/site';

export const prerender = true;

export const GET: APIRoute = () => {
  const rawPub = SITE_CONFIG.adsense.publisherId.trim();
  const normalizedPub = rawPub.replace(/^ca-/, '');

  const body =
    normalizedPub && /^pub-\d{10,}$/.test(normalizedPub)
      ? `google.com, ${normalizedPub}, DIRECT, f08c47fec0942fa0\n`
      : [
          '# ImageCompressPlus ads.txt',
          '# Set PUBLIC_ADSENSE_PUBLISHER_ID (e.g., ca-pub-XXXXXXXXXXXXXXXX) in your build environment',
          '# and rebuild to publish your verified Google AdSense seller record automatically.',
          '# Format: google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0',
          '',
        ].join('\n');

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
