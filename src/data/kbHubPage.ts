import type { LocaleCode } from '../i18n/locales';
import { KB_HUB_WAVE_L1 } from '../i18n/kbHubI18n';

export interface KbHubContent {
  title: string;
  metaDescription: string;
  h1: string;
  breadcrumb: string;
  directAnswer: string;
  softwareName: string;
  introHeading: string;
  introParagraphs: string[];
  presetsHeading: string;
  presetsSubtitle: string;
  howItWorksHeading: string;
  howItWorksParagraphs: string[];
  comparisonHeading: string;
  comparisonParagraphs: string[];
  tableCaption: string;
  tableHeaders: [string, string, string, string];
  tableRows: [string, string, string, string][];
  toolsHeading: string;
  faqHeading: string;
  faqs: { q: string; a: string }[];
  relatedLabels: {
    bulk: string;
    resizer: string;
    jpg: string;
    png: string;
    guide: string;
    calculator: string;
  };
}

export const KB_HUB_ENGLISH: KbHubContent = {
  title: 'Reduce Image Size in KB Online – Free Image Compressor',
  metaDescription:
    'Reduce image size in KB or MB directly in your browser. Use our image size reducer to compress photos to exact KB limits with previews and ZIP export.',
  h1: 'Reduce Image Size in KB Online',
  breadcrumb: 'Reduce Image Size in KB',
  directAnswer:
    'Use this free image size reducer to compress image size to any target in KB or MB locally inside your browser—binary quality search and smart resizing shrink JPG, PNG, and WebP cleanly with zero server uploads.',
  softwareName: 'ImageCompressPlus KB Size Reducer',
  introHeading: 'Compress Image to Specific Size Without Guesswork',
  introParagraphs: [
    'When a form rejects a 4 MB phone photo, a manual slider leaves you exporting ten drafts in a row. An image compressor by size solves that directly: type the byte limit you need, and ImageCompressPlus works as both an image compressor to KB and photo compressor to kb inside browser RAM.',
    'Whether you need to reduce image file size for visa portals, make image file smaller for job uploads, make photo file smaller for email attachments, or make picture file smaller for blog posts, our engine tests quality levels automatically until the output lands under your cap. Every pass doubles as an image file size compressor, image size optimizer, and image weight reducer with honest Before/After inspection.',
  ],
  presetsHeading: 'All Popular KB & MB Target Size Pages',
  presetsSubtitle:
    'Pick a target below to launch the workbench pre-configured for that exact byte limit, or enter any custom number above.',
  howItWorksHeading: 'How Our Image Size Minimizer Balances Quality vs. Bytes',
  howItWorksParagraphs: [
    'Every pixel format trades off image quality versus file size differently. To compress image file size reliably without crushing edges, our binary-search encoder evaluates JPG or WebP quality steps first. If you need to reduce image to specific kb limits like 20 KB or 50 KB from a 12-megapixel photo, enabling Smart Dimension Scaling lets you resize image to specific file size cleanly—working as a single resize and compress images online step.',
    'Rather than blurry presets, you get predictable results when you compress image to exact size or compress image to desired size targets: strip hidden GPS EXIF tags, decrease image file size for web grids, decrease photo size on laptops or phones, and decrease picture size across mixed file formats.',
    'If your workflow involves dozens of product folders, you can also act on directories directly as an image folder size reducer: reduce image storage size, reduce photo file size online, reduce picture file size online, and trim bloated albums using our smaller image online tools and photo size reducer online queue.',
  ],
  comparisonHeading: 'Format Choice, Storage Cleanup & Pixel Dimensions',
  comparisonParagraphs: [
    'People often ask which image format has smallest file size across websites and documents. For web delivery, AVIF and WebP consistently deliver crisp details at 25%–35% fewer bytes than JPG. For official job forms, tax filings, and visa checks, JPG remains the universal standard to reduce digital image size and lower image file size cleanly.',
    'Use palette quantization on flat graphics when you want to minimize image file size cleanly, or convert multi-megabyte camera rolls to lower photo file size and minimize photo size without leaving your browser tab. Built as both a lightweight image file size minimizer and picture size minimizer, the tool preserves readable text, smooth skin shading, and clean edges at every step.',
  ],
  tableCaption: 'Target Size Cheat Sheet: KB Limits, Pixel Dimensions & Best Formats',
  tableHeaders: ['Target File Size', 'Typical Scenario', 'Suggested Width Range', 'Best Format'],
  tableRows: [
    ['10 KB – 25 KB', 'Handwritten signatures, micro avatars, strict ID thumbnails', '150 px – 400 px', 'JPG / WebP'],
    ['30 KB – 50 KB', 'Passport portraits, KYC checks, scholarship & exam forms', '320 px – 850 px', 'JPG / WebP'],
    ['75 KB – 150 KB', 'Blog post headers, WordPress cards, marketplace listings', '700 px – 1400 px', 'WebP / JPG'],
    ['200 KB – 300 KB', 'Ecommerce product zoom, A4 invoices, landing banners', '1280 px – 2200 px', 'WebP / JPG'],
    ['500 KB – 1 MB', 'DSLR photo archives, insurance claim sets, print proofs', '1920 px – 4000 px', 'JPG / WebP'],
  ],
  toolsHeading: 'Companion Compression & Resizing Workflows',
  faqHeading: 'Frequently Asked Questions About Reducing Image Size in KB',
  faqs: [
    {
      q: 'What is the fastest way to reduce image size to an exact KB target?',
      a: 'Drop your JPG, PNG, or WebP photo into the tool above, click any KB preset (or type an exact limit such as 45 KB or 150 KB), and let iterative quality search reach your cap in seconds inside browser memory.',
    },
    {
      q: 'Which image format has smallest file size for web vs. application forms?',
      a: 'WebP typically yields the smallest clean file size for modern websites, blogs, and storefronts, whereas JPG offers highest compatibility for government, university, and HR form uploaders.',
    },
    {
      q: 'How does image quality versus file size behave under 100 KB?',
      a: 'Stripping EXIF tags and setting JPG/WebP quality around 76%–86% removes invisible sensor noise first. Beyond that, modest pixel downscaling preserves clean edges far better than forcing extreme low-quality JPEG artifacts.',
    },
    {
      q: 'Can I resize and compress images online together in one pass?',
      a: 'Yes. Keep Smart Dimension Scaling turned on in Target Size mode here, or use our dedicated Image Resizer to pick exact pixel, percentage, or centimeter targets before encoding.',
    },
    {
      q: 'Is there an image folder size reducer for batching dozens of photos?',
      a: 'Yes. Open our Bulk Image Compressor to load entire image folders cleanly in your browser and export every compressed asset inside one ZIP archive.',
    },
    {
      q: 'Do private documents upload to external servers when I compress image file size?',
      a: 'Never. All decoding, quality searching, and ZIP packaging stay inside your own browser RAM with zero server upload APIs.',
    },
  ],
  relatedLabels: {
    bulk: 'Bulk Image Compressor',
    resizer: 'Online Image Resizer',
    jpg: 'JPG Compressor',
    png: 'PNG Compressor',
    guide: 'How to Compress an Image Step by Step',
    calculator: 'Compression Ratio Calculator',
  },
};

export function getKbHubContent(locale: LocaleCode): { content: KbHubContent; isHandWritten: boolean } {
  if (locale === 'en') {
    return { content: KB_HUB_ENGLISH, isHandWritten: true };
  }
  const waveL1 = KB_HUB_WAVE_L1[locale];
  if (waveL1) {
    return { content: waveL1, isHandWritten: true };
  }
  return { content: KB_HUB_ENGLISH, isHandWritten: false };
}
