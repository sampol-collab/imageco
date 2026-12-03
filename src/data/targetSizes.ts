import { WAVE1_SIZES_PART_A } from './targetSizesWave1A';
import { WAVE1_SIZES_PART_B } from './targetSizesWave1B';

export interface TargetSizeProfile {
  slug: string;
  kb: number;
  label: string;
  primaryKeyword?: string;
  keywordVariants?: string[];
  title: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  whatSizeMeans?: string[];
  idealUseCases: string[];
  situations?: { title: string; detail: string }[];
  recommendedDimensions: string;
  recommendedFormat: string;
  expectedQualityRange: string;
  limitations: string;
  steps: string[];
  tipsOverLimit?: string[];
  sizeTable?: { headers: [string, string, string]; rows: [string, string, string][] };
  faqs: { q: string; a: string }[];
  relatedGuideSlugs?: { slug: string; label: string }[];
  lastUpdated?: string;
}

const INTERMEDIATE_TARGET_PROFILES: TargetSizeProfile[] = [
  {
    slug: 'compress-image-to-60kb',
    kb: 60,
    label: '60 KB',
    primaryKeyword: 'photo compressor 60kb',
    keywordVariants: [],
    title: 'Compress Image to 60KB Online – Photo Compressor 60KB',
    metaDescription:
      'Use our local photo compressor 60KB tool to shrink JPG, PNG, or WebP photos under 60KB in your browser. Ideal for visa uploads, job portals, and thumbnails.',
    h1: 'Compress Image to 60KB in Your Browser',
    directAnswer:
      'Targeting 60KB provides comfortable headroom for 600–850 pixel wide JPG or WebP photos—delivering cleaner edges than 40KB–50KB limits on strict submission portals.',
    idealUseCases: [
      'Document and job application portals with 60KB–100KB size caps',
      'Mobile blog thumbnails and directory portraits',
      'Fast-loading newsletter spot illustrations',
    ],
    recommendedDimensions: '550×400 px to 850×600 px',
    recommendedFormat: 'JPG or WebP',
    expectedQualityRange: '70% – 85%',
    limitations:
      'Full-resolution PNG screenshots with thousands of colors usually need WebP conversion or gentle scaling to fit under 60KB.',
    steps: [
      'Upload one or more photos into the workbench.',
      'Confirm the 60 KB target preset is highlighted.',
      'Run compression and verify clarity via Before/After compare.',
      'Download individual images or a ZIP archive.',
    ],
    faqs: [
      {
        q: 'Is 60KB better than 50KB for scanned certificates or ID photos?',
        a: 'Yes, when a portal accepts up to 60KB–100KB, using the extra headroom keeps small printed letters noticeably sharper.',
      },
    ],
    lastUpdated: '2026-12-03',
  },
  {
    slug: 'compress-image-to-80kb',
    kb: 80,
    label: '80 KB',
    primaryKeyword: 'photo compressor 80kb',
    keywordVariants: [],
    title: 'Compress Image to 80KB Online – Photo Compressor 80KB',
    metaDescription:
      'Local photo compressor 80KB tool to reduce JPG, PNG, and WebP file size under 80KB in your browser. Balanced quality for websites, ecommerce, and online forms.',
    h1: 'Compress Image to 80KB Without Server Uploads',
    directAnswer:
      'An 80KB budget cleanly supports 800–1100 pixel wide WebP and JPG photos at ~75%–85% quality—widely used for blog hero cards and fast marketplace galleries.',
    idealUseCases: [
      'High-speed blog feature cards and Core Web Vitals optimization',
      'Online application document scans requiring sub-100KB clarity',
      'Product category grid thumbnails',
    ],
    recommendedDimensions: '700×525 px to 1100×733 px',
    recommendedFormat: 'WebP (web) or JPG (portals)',
    expectedQualityRange: '74% – 86%',
    limitations:
      'Raw multi-megapixel DSLR photos still benefit from capping width around 1200px so bytes preserve subject sharpness.',
    steps: [
      'Drop your JPG, PNG, or WebP files above.',
      'Verify 80 KB is active in Target File Size.',
      'Click Compress Image and review byte reduction and compression ratio.',
      'Download your compressed image locally.',
    ],
    faqs: [
      {
        q: 'Does compressing an image to 80KB remove EXIF GPS metadata?',
        a: 'Yes. Browser Canvas re-encoding automatically removes hidden GPS location and camera tags for cleaner privacy and smaller byte size.',
      },
    ],
    lastUpdated: '2026-12-03',
  },
  {
    slug: 'compress-image-to-90kb',
    kb: 90,
    label: '90 KB',
    primaryKeyword: 'photo compressor 90kb',
    keywordVariants: [],
    title: 'Compress Image to 90KB Online – Photo Compressor 90KB',
    metaDescription:
      'Use our photo compressor 90KB mode to compress photos to 90KB or less locally in your browser, leaving a safe buffer under strict 100KB upload limits.',
    h1: 'Compress Image to 90KB for Strict Sub-100KB Limits',
    directAnswer:
      'Targeting 90KB gives you a safe 10% buffer beneath strict 100KB upload validators (which sometimes measure decimal 100,000 bytes rather than 102,400 bytes) while keeping crisp 900–1300px visual quality.',
    idealUseCases: [
      'Portals enforcing strict 100KB (100,000 byte) maximum limits',
      'Responsive blog content photos and WordPress article cards',
      'Product thumbnails with fine typography or labels',
    ],
    recommendedDimensions: '800×600 px to 1300×866 px',
    recommendedFormat: 'JPG or WebP',
    expectedQualityRange: '75% – 86%',
    limitations:
      'Always use Below-Limit (≤) mode when targeting 90KB so no output accidentally drifts above a portal’s byte cap.',
    steps: [
      'Select your image or folder of images.',
      'Confirm the 90 KB target size preset.',
      'Run compression and inspect the Before/After slider.',
      'Download your file directly from browser memory.',
    ],
    faqs: [
      {
        q: 'Why target 90KB instead of 100KB for strict forms?',
        a: 'Some web forms check decimal 100,000 bytes (≈97.6 KiB). Setting 90 KB guarantees your compressed file passes both binary and decimal size validators.',
      },
    ],
    lastUpdated: '2026-12-03',
  },
  {
    slug: 'compress-image-to-120kb',
    kb: 120,
    label: '120 KB',
    primaryKeyword: 'photo compressor 120kb',
    keywordVariants: [],
    title: 'Compress Image to 120KB Online – Photo Compressor 120KB',
    metaDescription:
      'Local photo compressor 120KB tool to reduce JPG, PNG, and WebP photos below 120KB directly in your browser for Shopify, WooCommerce, and web articles.',
    h1: 'Compress Image to 120KB with High Visual Detail',
    directAnswer:
      'At 120KB, 1100–1500 pixel wide JPG and WebP images retain natural skin tones, crisp product textures, and smooth gradients—making it a top choice for e-commerce stores and blogs.',
    idealUseCases: [
      'WooCommerce and Shopify catalog images with zoom-friendly clarity',
      'Blog post hero graphics and social share cards',
      'Scanned PDF-ready documents under 150KB caps',
    ],
    recommendedDimensions: '1000×750 px to 1500×1000 px',
    recommendedFormat: 'WebP or JPG',
    expectedQualityRange: '76% – 88%',
    limitations:
      'High-resolution PNG images with photographic backgrounds should be converted to WebP or JPG to hit 120KB cleanly.',
    steps: [
      'Add one or multiple photos to the queue.',
      'Keep 120 KB active in Target File Size.',
      'Click Compress Image and compare quality before saving.',
      'Download individual images or a batch ZIP.',
    ],
    faqs: [
      {
        q: 'Is 120KB fast enough for mobile PageSpeed and Core Web Vitals?',
        a: 'Yes. Serving 120KB WebP images for main visuals typically achieves fast Largest Contentful Paint scores even on 4G mobile connections.',
      },
    ],
    lastUpdated: '2026-12-03',
  },
  {
    slug: 'compress-image-to-250kb',
    kb: 250,
    label: '250 KB',
    primaryKeyword: 'image under 250kb',
    keywordVariants: ['photo compressor 250kb'],
    title: 'Compress Image Under 250KB Online – Photo Compressor',
    metaDescription:
      'Use our photo compressor 250KB mode to create crisp JPG, PNG, and WebP images as an image under 250KB in your browser for portfolios, banners, and CMS uploads.',
    h1: 'Compress an Image Under 250KB Locally',
    directAnswer:
      '250KB provides ample capacity for 1600–2000 pixel JPGs or Full HD transparent PNG UI screenshots with clean sharpness and accurate color.',
    idealUseCases: [
      'Full-width blog banners and OpenGraph social share cards',
      'Portfolio case study imagery',
      'Medium-resolution transparent PNG product cutouts',
    ],
    recommendedDimensions: '1400×933 px to 2000×1333 px',
    recommendedFormat: 'JPG, WebP, or optimized PNG',
    expectedQualityRange: '80% – 90%',
    limitations:
      'Raw camera exports wider than 4000px still benefit from capping width at 2000px so bytes go toward detail rather than redundant pixels.',
    steps: [
      'Select your files to compress.',
      'Keep 250 KB active in the target selector.',
      'Click Compress Image and inspect visual fidelity.',
      'Save your file locally.',
    ],
    faqs: [
      {
        q: 'Can transparent PNGs fit inside 250KB?',
        a: 'Yes, especially logos, flat UI diagrams, and medium-sized cutouts. Enabling PNG palette optimization helps strip unused color entropy.',
      },
    ],
    lastUpdated: '2026-12-03',
  },
  {
    slug: 'compress-image-to-400kb',
    kb: 400,
    label: '400 KB',
    primaryKeyword: 'photo compressor 400kb',
    keywordVariants: [],
    title: 'Compress Image to 400KB Online – Photo Compressor 400KB',
    metaDescription:
      'Free photo compressor 400KB utility to shrink large photos below 400KB in your browser. Built for high-resolution galleries, print proofs, and real estate listings.',
    h1: 'Compress Image to 400KB with High Visual Fidelity',
    directAnswer:
      'A 400KB target maintains crisp 2000–2500 pixel resolution for photography portfolios, real-estate listings, and detailed product zoom.',
    idealUseCases: [
      'Real-estate interior photography portals',
      'Photography galleries and client proofing',
      'High-DPI Retina web banners',
    ],
    recommendedDimensions: '1800×1200 px to 2560×1706 px',
    recommendedFormat: 'JPG or WebP',
    expectedQualityRange: '84% – 92%',
    limitations:
      'Images already smaller than 400KB are returned untouched in Below-Limit mode to avoid needless re-encoding.',
    steps: [
      'Drop your high-resolution images above.',
      'Confirm 400 KB is selected.',
      'Run compression and download.',
    ],
    faqs: [
      {
        q: 'What happens if my image is already 320KB?',
        a: 'In Below-Limit mode, ImageCompressPlus detects that your file is already under 400KB and leaves it unchanged so zero quality is lost.',
      },
    ],
    lastUpdated: '2026-12-03',
  },
  {
    slug: 'compress-image-to-600kb',
    kb: 600,
    label: '600 KB',
    primaryKeyword: 'photo compressor 600kb',
    keywordVariants: [],
    title: 'Compress Image to 600KB Online – Photo Compressor 600KB',
    metaDescription:
      'Local photo compressor 600KB mode to reduce oversized image files under 600KB in your browser for high-DPI web photography and client attachments.',
    h1: 'Compress Image to 600KB in Your Browser',
    directAnswer:
      '600KB comfortably supports full-size 2400–3000 pixel photography at high JPEG or WebP quality settings with virtually zero visible artifacts.',
    idealUseCases: [
      'Retina showcase photography and lookbooks',
      'Submission portals with 600KB–1MB caps',
      'Large transparent PNG product shots',
    ],
    recommendedDimensions: '2000×1333 px to 3000×2000 px',
    recommendedFormat: 'JPG, WebP, or PNG',
    expectedQualityRange: '86% – 94%',
    limitations:
      'Extremely noisy RAW-converted PNGs may still need WebP/JPG encoding if kept above 3000px wide.',
    steps: [
      'Upload your images into the tool.',
      'Keep 600 KB selected.',
      'Click Compress Image and download.',
    ],
    faqs: [
      {
        q: 'Does 600KB compression strip camera EXIF GPS data?',
        a: 'Yes. Re-encoding through the browser canvas naturally strips hidden EXIF metadata such as GPS coordinates and camera serial numbers.',
      },
    ],
    lastUpdated: '2026-12-03',
  },
  {
    slug: 'compress-image-to-800kb',
    kb: 800,
    label: '800 KB',
    primaryKeyword: 'photo compressor 800kb',
    keywordVariants: [],
    title: 'Compress Image to 800KB Online – Photo Compressor 800KB',
    metaDescription:
      'Free photo compressor 800KB mode to compress high-megapixel photos under 800KB directly in your browser for print previews, architecture galleries, and fast uploads.',
    h1: 'Compress Image to 800KB Without Server Uploads',
    directAnswer:
      'An 800KB target shrinks bulky 5MB–15MB smartphone or DSLR JPEGs down by 80%–90% while maintaining large print-friendly pixel dimensions.',
    idealUseCases: [
      'Architecture and interior design portfolios',
      'Digital document submissions under 1MB',
      'Multi-photo email threads',
    ],
    recommendedDimensions: '2400×1600 px to 3600×2400 px',
    recommendedFormat: 'JPG or WebP',
    expectedQualityRange: '87% – 94%',
    limitations:
      'Very large PNG scans of multi-page documents should be saved as JPG to stay below 800KB cleanly.',
    steps: [
      'Select your large photos.',
      'Keep 800 KB selected.',
      'Run compression and download.',
    ],
    faqs: [
      {
        q: 'Why is an 800KB JPEG almost identical to a 6MB original?',
        a: 'Camera manufacturers often export at 96–100% quality, where the top 10% of quality doubles or triples file size for imperceptible high-frequency noise.',
      },
    ],
    lastUpdated: '2026-12-03',
  },
];

export const TARGET_SIZE_PROFILES: TargetSizeProfile[] = [
  ...WAVE1_SIZES_PART_A,
  ...WAVE1_SIZES_PART_B,
  ...INTERMEDIATE_TARGET_PROFILES,
].sort((a, b) => a.kb - b.kb);

export const TARGET_SIZE_MAP = new Map(TARGET_SIZE_PROFILES.map((p) => [p.slug, p]));
