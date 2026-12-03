import type { LocaleCode } from './locales';
import { TARGET_SIZE_PROFILES, type TargetSizeProfile } from '../data/targetSizes';
import { TARGET_MILESTONES_A } from './targetMilestonesA';
import { TARGET_MILESTONES_B } from './targetMilestonesB';
import { TARGET_SIZES_WAVE_L1 } from './targetSizesWaveL1';

export interface TargetSizeSectionLabels {
  presetPrefix: string;
  whatMeansHeading: (label: string) => string;
  recommendedDimensions: string;
  bestOutputFormat: string;
  typicalQualityRange: string;
  howToCompress: (label: string) => string;
  situationsHeading: (label: string) => string;
  commonUseCases: (label: string) => string;
  tableHeading: (label: string) => string;
  practicalLimitations: (label: string) => string;
  tipsHeading: (label: string) => string;
  faqHeading: (label: string) => string;
  smallerTarget: (label: string) => string;
  largerTarget: (label: string) => string;
  relatedToolsHeading: string;
  allKbHubLabel: string;
  jpgCompressor: string;
  pngCompressor: string;
  bulkToSize: (label: string) => string;
  otherTargetSizes: string;
  otherTargetChipLabel: (label: string) => string;
}

export const TARGET_SIZE_LABELS: Record<LocaleCode, TargetSizeSectionLabels> = {
  en: {
    presetPrefix: 'Preset:',
    whatMeansHeading: (l) => `What ${l} actually means for images`,
    recommendedDimensions: 'Recommended Dimensions',
    bestOutputFormat: 'Best Output Format',
    typicalQualityRange: 'Typical Quality Range',
    howToCompress: (l) => `How to Compress an Image to ${l}`,
    situationsHeading: (l) => `Situations where ${l} is the right target`,
    commonUseCases: (l) => `Common ${l} Use Cases`,
    tableHeading: (l) => `What format and pixel size work best for ${l}`,
    practicalLimitations: (l) => `Practical Limitations at ${l}`,
    tipsHeading: (l) => `What to do if your file is still over ${l}`,
    faqHeading: (l) => `${l} Compression Questions`,
    smallerTarget: (l) => `Smaller target: ${l}`,
    largerTarget: (l) => `Larger target: ${l}`,
    relatedToolsHeading: 'Related Tools & Compression Guides',
    allKbHubLabel: 'All KB Size Targets Hub',
    jpgCompressor: 'JPG Compressor',
    pngCompressor: 'PNG Compressor',
    bulkToSize: (l) => `Bulk Compress Images to ${l}`,
    otherTargetSizes: 'Other Target File Sizes',
    otherTargetChipLabel: (l) => `Compress image to ${l}`,
  },
  es: {
    presetPrefix: 'Preajuste:',
    whatMeansHeading: (l) => `Qué implica realmente ${l} para tus imágenes`,
    recommendedDimensions: 'Dimensiones recomendadas',
    bestOutputFormat: 'Mejor formato de salida',
    typicalQualityRange: 'Rango de calidad típico',
    howToCompress: (l) => `Cómo comprimir una imagen a ${l}`,
    situationsHeading: (l) => `Cuándo ${l} es el límite adecuado`,
    commonUseCases: (l) => `Usos frecuentes de ${l}`,
    tableHeading: (l) => `Qué formato y píxeles funcionan mejor para ${l}`,
    practicalLimitations: (l) => `Limitaciones prácticas en ${l}`,
    tipsHeading: (l) => `Qué hacer si tu archivo sigue pasando de ${l}`,
    faqHeading: (l) => `Preguntas sobre compresión a ${l}`,
    smallerTarget: (l) => `Objetivo menor: ${l}`,
    largerTarget: (l) => `Objetivo mayor: ${l}`,
    relatedToolsHeading: 'Herramientas y Guías Relacionadas',
    allKbHubLabel: 'Todos los Límites en KB',
    jpgCompressor: 'Compresor JPG',
    pngCompressor: 'Compresor PNG',
    bulkToSize: (l) => `Comprimir lote a ${l}`,
    otherTargetSizes: 'Otros tamaños objetivo',
    otherTargetChipLabel: (l) => `Comprimir imagen a ${l}`,
  },
  pt: {
    presetPrefix: 'Predefinição:',
    whatMeansHeading: (l) => `O que ${l} realmente significa nas imagens`,
    recommendedDimensions: 'Dimensões recomendadas',
    bestOutputFormat: 'Melhor formato de saída',
    typicalQualityRange: 'Faixa típica de qualidade',
    howToCompress: (l) => `Como comprimir uma imagem para ${l}`,
    situationsHeading: (l) => `Situações em que ${l} é a meta ideal`,
    commonUseCases: (l) => `Usos comuns para ${l}`,
    tableHeading: (l) => `Qual formato e largura funcionam melhor em ${l}`,
    practicalLimitations: (l) => `Limitações práticas em ${l}`,
    tipsHeading: (l) => `O que fazer se o arquivo continuar acima de ${l}`,
    faqHeading: (l) => `Perguntas sobre compressão para ${l}`,
    smallerTarget: (l) => `Meta menor: ${l}`,
    largerTarget: (l) => `Meta maior: ${l}`,
    relatedToolsHeading: 'Ferramentas e Guias Relacionados',
    allKbHubLabel: 'Central de Metas em KB',
    jpgCompressor: 'Compressor JPG',
    pngCompressor: 'Compressor PNG',
    bulkToSize: (l) => `Comprimir lote para ${l}`,
    otherTargetSizes: 'Outros tamanhos desejados',
    otherTargetChipLabel: (l) => `Comprimir imagem para ${l}`,
  },
  fr: {
    presetPrefix: 'Préréglage :',
    whatMeansHeading: (l) => `Ce que ${l} représente concrètement pour vos images`,
    recommendedDimensions: 'Dimensions recommandées',
    bestOutputFormat: 'Meilleur format de sortie',
    typicalQualityRange: 'Plage de qualité habituelle',
    howToCompress: (l) => `Comment compresser une image à ${l}`,
    situationsHeading: (l) => `Quand ${l} est la bonne cible`,
    commonUseCases: (l) => `Usages courants à ${l}`,
    tableHeading: (l) => `Quel format et quelle résolution choisir pour ${l}`,
    practicalLimitations: (l) => `Limites pratiques à ${l}`,
    tipsHeading: (l) => `Que faire si votre fichier dépasse encore ${l}`,
    faqHeading: (l) => `Questions fréquentes (${l})`,
    smallerTarget: (l) => `Cible inférieure : ${l}`,
    largerTarget: (l) => `Cible supérieure : ${l}`,
    relatedToolsHeading: 'Outils et Guides Associés',
    allKbHubLabel: 'Tous les Objectifs Ko',
    jpgCompressor: 'Compresseur JPG',
    pngCompressor: 'Compresseur PNG',
    bulkToSize: (l) => `Compresser un lot à ${l}`,
    otherTargetSizes: 'Autres tailles cibles',
    otherTargetChipLabel: (l) => `Compresser une image à ${l}`,
  },
  de: {
    presetPrefix: 'Preset:',
    whatMeansHeading: (l) => `Was ${l} bei Bildern praktisch bedeutet`,
    recommendedDimensions: 'Empfohlene Bildmaße',
    bestOutputFormat: 'Bestes Ausgabeformat',
    typicalQualityRange: 'Typischer Qualitätsbereich',
    howToCompress: (l) => `So komprimieren Sie ein Bild auf ${l}`,
    situationsHeading: (l) => `Wann ${l} die richtige Zielgröße ist`,
    commonUseCases: (l) => `Typische Einsatzbereiche für ${l}`,
    tableHeading: (l) => `Welches Format und welche Pixelmaße zu ${l} passen`,
    practicalLimitations: (l) => `Praktische Grenzen bei ${l}`,
    tipsHeading: (l) => `Was tun, wenn die Datei noch über ${l} liegt`,
    faqHeading: (l) => `Fragen zur ${l}-Komprimierung`,
    smallerTarget: (l) => `Kleineres Ziel: ${l}`,
    largerTarget: (l) => `Größeres Ziel: ${l}`,
    relatedToolsHeading: 'Verwandte Tools & Ratgeber',
    allKbHubLabel: 'Alle KB-Zielgrößen',
    jpgCompressor: 'JPG-Kompressor',
    pngCompressor: 'PNG-Kompressor',
    bulkToSize: (l) => `Stapel auf ${l} komprimieren`,
    otherTargetSizes: 'Weitere Zielgrößen',
    otherTargetChipLabel: (l) => `Bild auf ${l} komprimieren`,
  },
  ja: {
    presetPrefix: '目標:',
    whatMeansHeading: (l) => `${l}という容量上限の技術的な意味`,
    recommendedDimensions: '推奨ピクセルサイズ',
    bestOutputFormat: '最適な出力形式',
    typicalQualityRange: '想定品質レンジ',
    howToCompress: (l) => `画像を${l}以下に圧縮する手順`,
    situationsHeading: (l) => `${l}が最適な主な場面`,
    commonUseCases: (l) => `${l}圧縮の主な用途`,
    tableHeading: (l) => `${l}に適した形式とピクセル幅`,
    practicalLimitations: (l) => `${l}圧縮における技術的注意点`,
    tipsHeading: (l) => `まだ${l}を超える場合の対処法`,
    faqHeading: (l) => `${l}圧縮に関するよくある質問`,
    smallerTarget: (l) => `より小さい目標: ${l}`,
    largerTarget: (l) => `より大きい目標: ${l}`,
    relatedToolsHeading: '関連ツール・圧縮ガイド',
    allKbHubLabel: 'すべてのKB目標ページ',
    jpgCompressor: 'JPG圧縮ツール',
    pngCompressor: 'PNG圧縮ツール',
    bulkToSize: (l) => `複数画像を${l}に一括圧縮`,
    otherTargetSizes: 'その他の目標サイズ',
    otherTargetChipLabel: (l) => `画像を${l}に圧縮`,
  },
  'zh-cn': {
    presetPrefix: '目标预设：',
    whatMeansHeading: (l) => `${l} 体积上限的实际含义`,
    recommendedDimensions: '推荐像素尺寸',
    bestOutputFormat: '最佳输出格式',
    typicalQualityRange: '常见画质范围',
    howToCompress: (l) => `如何将图片压缩到 ${l}`,
    situationsHeading: (l) => `适合设置 ${l} 上限的场景`,
    commonUseCases: (l) => `${l} 常见应用场景`,
    tableHeading: (l) => `压缩到 ${l} 推荐的格式与分辨率`,
    practicalLimitations: (l) => `${l} 目标的物理限制说明`,
    tipsHeading: (l) => `文件仍然超过 ${l} 时的处理建议`,
    faqHeading: (l) => `${l} 压缩常见问题`,
    smallerTarget: (l) => `更小目标：${l}`,
    largerTarget: (l) => `更大目标：${l}`,
    relatedToolsHeading: '相关工具与压缩教程',
    allKbHubLabel: '全部 KB 目标汇总',
    jpgCompressor: 'JPG 压缩器',
    pngCompressor: 'PNG 压缩器',
    bulkToSize: (l) => `批量压缩图片到 ${l}`,
    otherTargetSizes: '其他目标大小页面',
    otherTargetChipLabel: (l) => `将图片压缩到 ${l}`,
  },
  hi: {
    presetPrefix: 'प्रीसेट:',
    whatMeansHeading: (l) => `इमेज के लिए ${l} सीमा का वास्तविक अर्थ`,
    recommendedDimensions: 'सुझाए गए डाइमेंशन',
    bestOutputFormat: 'सर्वोत्तम आउटपुट फॉर्मेट',
    typicalQualityRange: 'सामान्य क्वालिटी रेंज',
    howToCompress: (l) => `इमेज को ${l} तक कैसे कंप्रेस करें`,
    situationsHeading: (l) => `वे स्थितियाँ जहाँ ${l} सही लक्ष्य है`,
    commonUseCases: (l) => `${l} के प्रमुख उपयोग`,
    tableHeading: (l) => `${l} के लिए उपयुक्त फॉर्मेट और पिक्सल साइज`,
    practicalLimitations: (l) => `${l} पर व्यावहारिक सीमाएं`,
    tipsHeading: (l) => `यदि फाइल अभी भी ${l} से बड़ी है तो क्या करें`,
    faqHeading: (l) => `${l} कम्प्रेशन से जुड़े प्रश्न`,
    smallerTarget: (l) => `छोटा साइज: ${l}`,
    largerTarget: (l) => `बड़ा साइज: ${l}`,
    relatedToolsHeading: 'संबंधित टूल्स और गाइड',
    allKbHubLabel: 'सभी KB टारगेट पेज',
    jpgCompressor: 'JPG कंप्रेसर',
    pngCompressor: 'PNG कंप्रेसर',
    bulkToSize: (l) => `कई इमेज एक साथ ${l} में कंप्रेस करें`,
    otherTargetSizes: 'अन्य टारगेट साइज',
    otherTargetChipLabel: (l) => `इमेज को ${l} में कंप्रेस करें`,
  },
  ar: {
    presetPrefix: 'الهدف:',
    whatMeansHeading: (l) => `ماذا يعني حد ${l} عمليًا للصور`,
    recommendedDimensions: 'الأبعاد الموصى بها',
    bestOutputFormat: 'أفضل صيغة إخراج',
    typicalQualityRange: 'نطاق الجودة المعتاد',
    howToCompress: (l) => `كيفية ضغط صورة إلى ${l}`,
    situationsHeading: (l) => `حالات يكون فيها ${l} الهدف المناسب`,
    commonUseCases: (l) => `أبرز استخدامات حجم ${l}`,
    tableHeading: (l) => `أفضل صيغة وأبعاد بكسل لحجم ${l}`,
    practicalLimitations: (l) => `الحدود العملية عند ${l}`,
    tipsHeading: (l) => `ماذا تفعل إذا بقيت الصورة أكبر من ${l}`,
    faqHeading: (l) => `أسئلة شائعة حول الضغط إلى ${l}`,
    smallerTarget: (l) => `حجم أصغر: ${l}`,
    largerTarget: (l) => `حجم أكبر: ${l}`,
    relatedToolsHeading: 'أدوات وأدلة ذات صلة',
    allKbHubLabel: 'جميع أهداف الكيلوبايت',
    jpgCompressor: 'ضاغط JPG',
    pngCompressor: 'ضاغط PNG',
    bulkToSize: (l) => `ضغط مجموعة صور إلى ${l}`,
    otherTargetSizes: 'أحجام مستهدفة أخرى',
    otherTargetChipLabel: (l) => `ضغط الصورة إلى ${l}`,
  },
  id: {
    presetPrefix: 'Preset:',
    whatMeansHeading: (l) => `Arti sebenarnya batas ${l} pada gambar`,
    recommendedDimensions: 'Dimensi Disarankan',
    bestOutputFormat: 'Format Output Terbaik',
    typicalQualityRange: 'Rentang Kualitas Umum',
    howToCompress: (l) => `Cara Mengompres Gambar ke ${l}`,
    situationsHeading: (l) => `Situasi di mana ${l} adalah target paling tepat`,
    commonUseCases: (l) => `Penggunaan Umum ${l}`,
    tableHeading: (l) => `Format dan ukuran piksel terbaik untuk ${l}`,
    practicalLimitations: (l) => `Batasan Praktis pada ${l}`,
    tipsHeading: (l) => `Yang perlu dilakukan jika file masih di atas ${l}`,
    faqHeading: (l) => `Pertanyaan seputar Kompresi ${l}`,
    smallerTarget: (l) => `Target lebih kecil: ${l}`,
    largerTarget: (l) => `Target lebih besar: ${l}`,
    relatedToolsHeading: 'Alat & Panduan Terkait',
    allKbHubLabel: 'Semua Preset Ukuran KB',
    jpgCompressor: 'Kompresor JPG',
    pngCompressor: 'Kompresor PNG',
    bulkToSize: (l) => `Kompres Massal ke ${l}`,
    otherTargetSizes: 'Ukuran Target Lainnya',
    otherTargetChipLabel: (l) => `Kompres gambar ke ${l}`,
  },
};

type SizeTier = 'micro' | 'portal' | 'web' | 'highres';

function getTier(kb: number): SizeTier {
  if (kb <= 25) return 'micro';
  if (kb <= 75) return 'portal';
  if (kb <= 250) return 'web';
  return 'highres';
}

interface TierCopy {
  format: string;
  useCases: (label: string) => string[];
  limitations: (label: string) => string;
  directAnswer: (label: string, dims: string) => string;
  steps: (label: string) => string[];
  faqs: (label: string) => { q: string; a: string }[];
}

interface LocaleTargetTemplate {
  title: (label: string, compact: string) => string;
  metaDescription: (label: string, compact: string, tier: SizeTier) => string;
  h1: (label: string) => string;
  tiers: Record<SizeTier, TierCopy>;
}

const LOCALE_TARGET_TEMPLATES: Record<Exclude<LocaleCode, 'en'>, LocaleTargetTemplate> = {
  es: {
    title: (l, c) => `Comprimir Imagen a ${c} Online Gratis (JPG, PNG, WebP)`,
    metaDescription: (l, c, tier) =>
      tier === 'micro'
        ? `Reduce imágenes por debajo de ${l} en tu navegador sin subir archivos. Ideal para firmas, carnés y portales estrictos.`
        : tier === 'portal'
          ? `Comprime fotos JPG, PNG o WebP a ${l} o menos localmente. Perfecto para visados, trámites y currículums.`
          : `Comprime imágenes a ${l} localmente sin perder nitidez ni subir archivos a servidores. Rápido y privado.`,
    h1: (l) => `Comprimir Imagen a ${l} Sin Subir Archivos`,
    tiers: {
      micro: {
        format: 'JPG o WebP (evita PNG sin pérdida en fotos)',
        directAnswer: (l, dims) =>
          `Para comprimir una imagen a ${l} o menos, codifica en JPG o WebP y reduce las dimensiones a ${dims}. Una foto multipíxel no cabe en ${l} a resolución completa sin perder legibilidad, por lo que el escalado inteligente es clave.`,
        useCases: (l) => [
          `Firmas escaneadas para formularios oficiales con tope de ${l}`,
          'Fotos tipo carné o avatares compactos',
          'Iconos ligeros y cabeceras de correo HTML',
        ],
        limitations: (l) =>
          `Un límite de ${l} exige reducir tanto calidad como píxeles en fotografías grandes. Mantén activado el escalado gradual de dimensiones.`,
        steps: (l) => [
          'Suelta tu archivo JPG, PNG o WebP en el compresor local.',
          `Verifica que el límite de ${l} está seleccionado en modo "Por debajo del límite (≤)".`,
          'Si tu imagen es un PNG fotográfico, cambia el formato de salida a JPG o WebP.',
          'Pulsa Comprimir imagen, revisa la legibilidad y descarga el archivo.',
        ],
        faqs: (l) => [
          {
            q: `¿Puedo comprimir una foto de móvil de 5 MB a ${l} sin cambiar dimensiones?`,
            a: `No a resolución 4K completa; incluso la calidad JPEG mínima supera ${l}. Activar el escalado inteligente ajusta el tamaño en píxeles para que la imagen se vea nítida dentro de ${l}.`,
          },
          {
            q: `¿Mis documentos personales se envían a un servidor al comprimir a ${l}?`,
            a: 'No. Todo se procesa dentro de tu propio navegador sin subir imágenes a ningún servidor.',
          },
        ],
      },
      portal: {
        format: 'JPG (portales) o WebP (web)',
        directAnswer: (l, dims) =>
          `Comprimir una imagen a ${l} logra fotos tipo pasaporte, trámites KYC y miniaturas web claras usando JPG o WebP alrededor de ${dims} con ajuste iterativo de calidad.`,
        useCases: (l) => [
          `Portales académicos, visados y trámites con límite de ${l}`,
          'Fotos de perfil profesional y currículums',
          'Tarjetas de blog y miniaturas de tienda online',
        ],
        limitations: (l) =>
          `Fondos muy cargados o capturas 4K en PNG pueden requerir escalado gradual o conversión a JPG/WebP para entrar cómodamente en ${l}.`,
        steps: (l) => [
          'Carga tu imagen en el compresor superior.',
          `Confirma que el objetivo ${l} está activo.`,
          'Haz clic en Comprimir imagen y revisa el deslizador Antes/Después.',
          'Descarga tu archivo optimizado.',
        ],
        faqs: (l) => [
          {
            q: `¿Cómo comprimo a ${l} sin que el rostro o texto se vea borroso?`,
            a: `Recorta el espacio vacío sobrante antes de comprimir y deja activo el escalado inteligente para equilibrar píxeles y calidad dentro de ${l}.`,
          },
          {
            q: `¿Funciona para varias fotos de ${l} a la vez?`,
            a: 'Sí, arrastra un lote completo y descarga todas las imágenes juntas en un archivo ZIP.',
          },
        ],
      },
      web: {
        format: 'WebP (web) o JPG (universal)',
        directAnswer: (l, dims) =>
          `Un presupuesto de ${l} es ideal para imágenes web rápidas y fotos de producto alrededor de ${dims} en WebP o JPG al 75%–86% de calidad perceptual.`,
        useCases: (l) => [
          `Imágenes de artículos WordPress, Shopify y Core Web Vitals bajo ${l}`,
          'Galerías de producto e-commerce y catálogos rápidos en 4G',
          'Documentos escaneados en portales con tope de carga',
        ],
        limitations: (l) =>
          `Archivos PNG sin pérdida de 4K superan fácilmente ${l}; convertir fotografías PNG a WebP reduce el peso drásticamente manteniendo gran nitidez.`,
        steps: (l) => [
          'Arrastra una o varias fotos al área de trabajo.',
          `Asegúrate de que ${l} esté marcado como objetivo.`,
          'Elige Mantener formato original o WebP para mayor nitidez.',
          'Comprime y descarga archivo por archivo o en ZIP.',
        ],
        faqs: (l) => [
          {
            q: `¿Comprimir a ${l} reduce siempre la resolución en píxeles?`,
            a: `No. Si bajar la calidad JPEG o WebP ya logra quedar bajo ${l}, mantenemos tus dimensiones originales exactas.`,
          },
          {
            q: `¿Es ${l} un buen tamaño para mejorar Google PageSpeed?`,
            a: `Sí, mantener tus imágenes web entre 80 KB y ${l} mejora notablemente el tiempo de carga (LCP).`,
          },
        ],
      },
      highres: {
        format: 'JPG, WebP o PNG optimizado',
        directAnswer: (l, dims) =>
          `Con un límite de ${l}, fotos de cámara de varios megabytes conservan gran resolución (${dims}) entre 84% y 94% de calidad sin pérdida visual apreciable.`,
        useCases: (l) => [
          `Portafolios fotográficos, inmobiliaria y envíos con límite de ${l}`,
          'Adjuntos de correo electrónico con alta nitidez',
          'Banners de escritorio y pantallas Retina',
        ],
        limitations: (l) =>
          `Si tu imagen original ya pesa menos de ${l}, el modo "Por debajo del límite" la devuelve intacta para evitar recomprimirla sin necesidad.`,
        steps: (l) => [
          'Selecciona tus fotografías de alta resolución.',
          `Verifica el ajuste de ${l}.`,
          'Pulsa Comprimir imagen y comprueba el ahorro en MB.',
          'Descarga el resultado localmente.',
        ],
        faqs: (l) => [
          {
            q: `¿Cómo reducir una foto de 8 MB a menos de ${l} sin recortarla?`,
            a: `La mayoría de cámaras guardan al 98%–100% de calidad; ajustar al ~85% con búsqueda binaria suele bajarla por debajo de ${l} conservando alta resolución.`,
          },
          {
            q: '¿Se eliminan los datos GPS EXIF de la cámara?',
            a: 'Sí, al recodificar localmente mediante Canvas se eliminan metadatos ocultos como ubicación GPS y modelo de cámara.',
          },
        ],
      },
    },
  },

  pt: {
    title: (l, c) => `Comprimir Imagem para ${c} Online Grátis (JPG, PNG, WebP)`,
    metaDescription: (l, c, tier) =>
      tier === 'micro'
        ? `Reduza imagens abaixo de ${l} no navegador sem enviar arquivos. Ideal para assinaturas, crachás e editais.`
        : `Comprima imagens JPG, PNG e WebP para ${l} ou menos localmente no navegador, com total privacidade e visualização Antes/Depois.`,
    h1: (l) => `Comprimir Imagem para ${l} Sem Enviar ao Servidor`,
    tiers: {
      micro: {
        format: 'JPG ou WebP (evite PNG sem perdas para fotos)',
        directAnswer: (l, dims) =>
          `Para comprimir uma imagem para ${l} ou menos, codifique em JPG ou WebP e reduza as dimensões para cerca de ${dims}. O ajuste inteligente de escala mantém o texto e o rosto legíveis dentro do limite.`,
        useCases: (l) => [
          `Assinaturas digitalizadas e fotos 3x4 para portais com limite de ${l}`,
          'Avatares pequenos e miniaturas compactas',
          'Ícones leves para assinaturas de e-mail HTML',
        ],
        limitations: (l) =>
          `Um teto de ${l} exige reduzir dimensões de fotos grandes. Mantenha o redimensionamento gradual ativado.`,
        steps: (l) => [
          'Envie seu arquivo JPG, PNG ou WebP para o compressor local.',
          `Confirme a meta de ${l} em modo "Abaixo do limite (≤)".`,
          'Se for foto em PNG, mude o formato de saída para JPG ou WebP.',
          'Clique em Comprimir imagem e baixe o arquivo.',
        ],
        faqs: (l) => [
          {
            q: `Consigo comprimir uma foto de 12 MP para ${l} mantendo a resolução 4K?`,
            a: `Não. Em resolução máxima apenas os cabeçalhos já superam ${l}. O escalonamento inteligente reduz os pixels proporcionalmente para manter a nitidez dentro de ${l}.`,
          },
        ],
      },
      portal: {
        format: 'JPG (editais/portais) ou WebP (sites)',
        directAnswer: (l, dims) =>
          `Comprimir para ${l} garante retratos nítidos para concursos, passaportes, currículos e cartões web em ${dims} usando JPG ou WebP.`,
        useCases: (l) => [
          `Inscrições em concursos, vistos e processos seletivos com teto de ${l}`,
          'Fotos de currículo e perfis corporativos',
          'Miniaturas leves para blogs e lojas virtuais',
        ],
        limitations: (l) =>
          `Capturas de tela em PNG ou fundos muito detalhados podem exigir conversão para JPG/WebP para caber em ${l}.`,
        steps: (l) => [
          'Adicione sua imagem na área acima.',
          `Verifique se ${l} está selecionado.`,
          'Clique em Comprimir imagem e compare no slider.',
          'Baixe seu arquivo pronto.',
        ],
        faqs: (l) => [
          {
            q: `Como atingir ${l} sem borrar uma assinatura ou rosto?`,
            a: 'Recorte bordas vazias antes de comprimir e mantenha a escala inteligente ativa.',
          },
        ],
      },
      web: {
        format: 'WebP (web) ou JPG (universal)',
        directAnswer: (l, dims) =>
          `O limite de ${l} é ideal para imagens de sites rápidos e catálogos e-commerce entre ${dims}, mantendo excelente nitidez entre 75% e 86% de qualidade.`,
        useCases: (l) => [
          `Imagens de artigos no WordPress, Shopify e lojas virtuais até ${l}`,
          'Documentos digitalizados para portais oficiais',
          'Cards de destaque e galerias de produtos',
        ],
        limitations: (l) =>
          `PNGs fotográficos grandes superam ${l} facilmente por serem sem perdas; use WebP ou JPG para alcançar ${l} em alta resolução.`,
        steps: (l) => [
          'Arraste uma ou várias fotos para a fila.',
          `Mantenha ${l} selecionado.`,
          'Escolha WebP para sites ou JPG para portais.',
          'Comprima e baixe individualmente ou em ZIP.',
        ],
        faqs: (l) => [
          {
            q: `Comprimir para ${l} reduz sempre as dimensões em pixels?`,
            a: `Não. Se apenas o ajuste de qualidade atingir menos de ${l}, preservamos largura e altura originais.`,
          },
        ],
      },
      highres: {
        format: 'JPG, WebP ou PNG otimizado',
        directAnswer: (l, dims) =>
          `Com até ${l}, fotos pesadas de câmera e celular mantêm resolução ${dims} com altíssima qualidade visual (84%–94%), economizando até 85% de espaço.`,
        useCases: (l) => [
          `Envio de fotos por e-mail e portais com limite de ${l}`,
          'Portfólios de fotografia, arquitetura e imóveis',
          'Banners de alta definição (Retina)',
        ],
        limitations: (l) =>
          `Arquivos que já estiverem abaixo de ${l} no modo "Abaixo do limite" são preservados sem perda extra.`,
        steps: (l) => [
          'Selecione suas fotos de alta resolução.',
          `Confirme a opção ${l}.`,
          'Execute a compressão local e baixe o arquivo ou ZIP.',
        ],
        faqs: (l) => [
          {
            q: `Posso reduzir uma foto de 8 MB para menos de ${l} sem cortar?`,
            a: `Sim, a busca binária reduz a qualidade imperceptível (de 99% para ~86%) mantendo resolução elevada abaixo de ${l}.`,
          },
        ],
      },
    },
  },

  fr: {
    title: (l, c) => `Compresser une Image à ${c} en Ligne Gratuit (JPG, PNG, WebP)`,
    metaDescription: (l, c, tier) =>
      tier === 'micro'
        ? `Réduisez une image sous ${l} directement dans votre navigateur sans téléversement. Idéal pour signatures et formulaires stricts.`
        : `Compressez vos images JPG, PNG et WebP à ${l} ou moins localement sans perte visible ni envoi sur serveur.`,
    h1: (l) => `Compresser une Image à ${l} Sans Téléversement`,
    tiers: {
      micro: {
        format: 'JPG ou WebP (évitez le PNG sur les photos)',
        directAnswer: (l, dims) =>
          `Pour compresser une image sous ${l}, encodez en JPG ou WebP avec des dimensions adaptées (${dims}). Le redimensionnement progressif intelligent préserve la lisibilité sans artefacts grossiers.`,
        useCases: (l) => [
          `Signatures numérisées et photos d’identité sous ${l}`,
          'Avatars de profil et vignettes compactes',
          'Icônes légères pour signatures e-mail HTML',
        ],
        limitations: (l) =>
          `Un plafond de ${l} ne permet pas de conserver une photo 4K brute ; laissez activée la mise à l’échelle progressive.`,
        steps: (l) => [
          'Déposez votre image JPG, PNG ou WebP ci-dessus.',
          `Vérifiez que ${l} est sélectionné en mode "Sous la limite (≤)".`,
          'Pour un PNG photographique, choisissez JPG ou WebP en sortie.',
          'Lancez la compression et téléchargez le résultat.',
        ],
        faqs: (l) => [
          {
            q: `Peut-on compresser une photo 12 MP à ${l} sans changer les dimensions ?`,
            a: `Non à pleine résolution 4000×3000 px ; le redimensionnement progressif ajuste la taille en pixels pour rester net sous ${l}.`,
          },
        ],
      },
      portal: {
        format: 'JPG (portails) ou WebP (web)',
        directAnswer: (l, dims) =>
          `Un objectif de ${l} convient parfaitement aux photos de démarches en ligne, CV, visas et miniatures web autour de ${dims} en JPG ou WebP.`,
        useCases: (l) => [
          `Portails administratifs, dossiers de visa ou d’inscription limités à ${l}`,
          'Portraits de CV et trombinoscopes',
          'Vignettes d’articles et cartes e-commerce',
        ],
        limitations: (l) =>
          `Les captures d’écran en PNG ou arrière-plans très complexes peuvent nécessiter une conversion JPG/WebP pour passer sous ${l}.`,
        steps: (l) => [
          'Ajoutez votre fichier dans la zone ci-dessus.',
          `Confirmez le préréglage ${l}.`,
          'Cliquez sur Compresser l’image et vérifiez l’aperçu.',
          'Téléchargez votre fichier.',
        ],
        faqs: (l) => [
          {
            q: `Comment obtenir ${l} sans flouter un document ou portrait ?`,
            a: 'Recadrez les marges blanches inutiles avant de compresser et laissez activée la mise à l’échelle intelligente.',
          },
        ],
      },
      web: {
        format: 'WebP (web) ou JPG (universel)',
        directAnswer: (l, dims) =>
          `Une limite de ${l} est la référence pour un web rapide : des photos nettes en ${dims} encodées en WebP ou JPG entre 75% et 86% de qualité.`,
        useCases: (l) => [
          `Images WordPress, Shopify et blogs optimisées sous ${l}`,
          'Fiches produits e-commerce rapides sur mobile 4G',
          'Justificatifs numérisés pour démarches en ligne',
        ],
        limitations: (l) =>
          `Les grands PNG sans perte dépassent souvent ${l} ; passez en WebP pour conserver transparence et légèreté.`,
        steps: (l) => [
          'Glissez une ou plusieurs images dans l’outil.',
          `Gardez ${l} sélectionné.`,
          'Choisissez WebP ou le format d’origine puis lancez la compression.',
        ],
        faqs: (l) => [
          {
            q: `Compresser à ${l} réduit-il toujours la résolution ?`,
            a: `Non : si la recherche de qualité suffit à passer sous ${l}, vos dimensions exactes restent inchangées.`,
          },
        ],
      },
      highres: {
        format: 'JPG, WebP ou PNG optimisé',
        directAnswer: (l, dims) =>
          `À ${l}, vos photos de plusieurs mégaoctets conservent une grande définition (${dims}) avec une qualité de 84% à 94%, quasi indiscernable de l’original.`,
        useCases: (l) => [
          `Envois par e-mail et portails acceptant jusqu’à ${l}`,
          'Galeries photo, immobilier et bannières Retina',
          'Archivage léger sans perte visuelle perceptible',
        ],
        limitations: (l) =>
          `Si votre image pèse déjà moins de ${l}, le mode "Sous la limite" la conserve intacte sans réencodage inutile.`,
        steps: (l) => [
          'Sélectionnez vos photos haute définition.',
          `Vérifiez l’objectif ${l}.`,
          'Compressez localement et téléchargez en image ou ZIP.',
        ],
        faqs: (l) => [
          {
            q: `Comment passer une photo de 8 Mo sous ${l} sans la rogner ?`,
            a: `La recherche binaire ramène la qualité de 99% vers ~85%, ce qui divise le poids par 6 ou 8 tout en passant sous ${l}.`,
          },
        ],
      },
    },
  },

  de: {
    title: (l, c) => `Bild auf ${c} komprimieren – Kostenlos & Ohne Upload (JPG, PNG, WebP)`,
    metaDescription: (l, c, tier) =>
      tier === 'micro'
        ? `Verkleinern Sie Bilder direkt im Browser auf unter ${l} – ohne Server-Upload. Ideal für Unterschriften, Ausweise und Formulare.`
        : `Komprimieren Sie JPG-, PNG- und WebP-Bilder lokal auf ${l} oder weniger mit Vorher-Nachher-Vergleich und hoher Schärfe.`,
    h1: (l) => `Bild auf ${l} komprimieren ohne Upload`,
    tiers: {
      micro: {
        format: 'JPG oder WebP (verlustfreies PNG für Fotos meiden)',
        directAnswer: (l, dims) =>
          `Um ein Bild auf unter ${l} zu komprimieren, nutzen Sie JPG oder WebP bei etwa ${dims}. Die schrittweise Skalierung sorgt dafür, dass Unterschriften und Gesichter trotz winzigem Limit lesbar bleiben.`,
        useCases: (l) => [
          `Unterschriften-Scans und Passbilder für Portale mit ${l}-Limit`,
          'Kleine Profil-Avatare und Vorschaubilder',
          'Leichte E-Mail-Signaturen und Icons',
        ],
        limitations: (l) =>
          `Bei maximal ${l} brauchen hochauflösende Fotos eine Verkleinerung der Pixelmaße. Lassen Sie die schrittweise Skalierung aktiv.`,
        steps: (l) => [
          'Legen Sie Ihre JPG-, PNG- oder WebP-Datei oben ab.',
          `Prüfen Sie das Preset ${l} im Modus "Unter Limit (≤)".`,
          'Wählen Sie bei PNG-Fotos am besten JPG oder WebP als Ausgabeformat.',
          'Komprimieren Sie das Bild und prüfen Sie die Schärfe vor dem Download.',
        ],
        faqs: (l) => [
          {
            q: `Kann man ein 12-MP-Foto in voller Größe auf ${l} komprimieren?`,
            a: `Nicht bei 4000×3000 px – dafür ist die Datenmenge zu groß. Die intelligente Skalierung verkleinert die Maße behutsam auf ein für ${l} klares Format.`,
          },
        ],
      },
      portal: {
        format: 'JPG (Bewerbungsportale) oder WebP (Web)',
        directAnswer: (l, dims) =>
          `Ein Ziel von ${l} bietet ideale Reserven für Bewerbungsfotos, KYC-Nachweise und kompakte Web-Karten in JPG oder WebP bei etwa ${dims}.`,
        useCases: (l) => [
          `Bewerbungen, Behörden- und Visumportale bis ${l}`,
          'Lebenslauf-Porträts und Mitarbeiter-Avatare',
          'Blog-Thumbnails und Katalogkarten',
        ],
        limitations: (l) =>
          `Detailreiche PNG-Screenshots benötigen für ${l} oft eine Umwandlung in WebP oder JPG.`,
        steps: (l) => [
          'Bild in den Kompressor ziehen.',
          `${l}-Zielgröße prüfen.`,
          'Komprimierung starten und im Vorher-Nachher-Vergleich kontrollieren.',
          'Fertige Datei herunterladen.',
        ],
        faqs: (l) => [
          {
            q: `Wie erreiche ich ${l} mit möglichst hoher Schärfe?`,
            a: 'Schneiden Sie überflüssige weiße Ränder vorab weg und aktivieren Sie die schrittweise Skalierung.',
          },
        ],
      },
      web: {
        format: 'WebP (Websites) oder JPG (Universal)',
        directAnswer: (l, dims) =>
          `${l} ist das ideale Ziel für schnelle Websites: Fotos mit ${dims} bleiben in WebP oder JPG bei 75%–86% Qualität gestochen scharf.`,
        useCases: (l) => [
          `WordPress-, Shopify- und Blog-Bilder unter ${l} für Core Web Vitals`,
          'Schnelle Produktkarten im E-Commerce',
          'Gescannte PDF-Beilagen und Online-Formulare',
        ],
        limitations: (l) =>
          `Unkomprimierte 4K-PNGs überschreiten ${l}; WebP bietet sowohl Transparenz als auch sehr kleine Dateigrößen.`,
        steps: (l) => [
          'Ein oder mehrere Bilder ablegen.',
          `Ziel ${l} aktiv lassen.`,
          'Originalformat behalten oder WebP wählen und komprimieren.',
        ],
        faqs: (l) => [
          {
            q: `Wird die Auflösung bei ${l} immer reduziert?`,
            a: `Nein. Wenn bereits die Qualitätsanpassung unter ${l} bleibt, bleiben Ihre Originalpixel erhalten.`,
          },
        ],
      },
      highres: {
        format: 'JPG, WebP oder optimiertes PNG',
        directAnswer: (l, dims) =>
          `Bei ${l} behalten mehr-MB-große Kameraaufnahmen eine hohe Auflösung (${dims}) bei 84%–94% Qualität ohne sichtbare Verluste.`,
        useCases: (l) => [
          `Fotoportfolios, Immobilienanzeigen und Portale bis ${l}`,
          'Scharfe E-Mail-Anhänge mit mehreren Fotos',
          'Retina-Hero-Banner für Desktop-Websites',
        ],
        limitations: (l) =>
          `Bilder, die bereits unter ${l} liegen, bleiben im Modus "Unter Limit" unverändert.`,
        steps: (l) => [
          'Hochauflösende Fotos auswählen.',
          `${l} aktiv prüfen.`,
          'Lokal komprimieren und einzeln oder als ZIP laden.',
        ],
        faqs: (l) => [
          {
            q: `Wie verkleinere ich ein 8-MB-Foto unter ${l}?`,
            a: `Unsere binäre Qualitätssuche senkt übertriebene 99%-Kameraexporte auf ~85% und erreicht so ${l} bei starker Schärfe.`,
          },
        ],
      },
    },
  },

  ja: {
    title: (l, c) => `画像を${c}に圧縮 — 無料・サーバー送信なし (JPG/PNG/WebP)`,
    metaDescription: (l, c, tier) =>
      tier === 'micro'
        ? `画像をブラウザ上で${l}以下に軽量化。サーバー送信なしで証明写真、署名スキャン、各種Web申請フォームに最適です。`
        : `JPG・PNG・WebP画像をブラウザ内で${l}以下に圧縮。画質を保ちながら前後比較して安全にダウンロードできます。`,
    h1: (l) => `画像をサーバー送信なしで${l}に圧縮`,
    tiers: {
      micro: {
        format: 'JPGまたはWebP（写真でPNGは非推奨）',
        directAnswer: (l, dims) =>
          `画像を${l}以下に圧縮するには、JPGまたはWebP形式で${dims}程度に調整するのが最適です。自動リサイズを併用することで文字や顔写真の視認性を保ちながら${l}以内に収めます。`,
        useCases: (l) => [
          `オンライン試験・申請フォームの${l}以下制限付き写真・署名`,
          'プロフィールアイコンや小型サムネイル',
          '軽量HTMLメール用アイコン',
        ],
        limitations: (l) =>
          `${l}の厳しい上限では高画素写真のまま収めることは物理的に困難です。「段階的に解像度を縮小する」を有効にしてご利用ください。`,
        steps: (l) => [
          'JPG・PNG・WebP画像を圧縮エリアにドロップします。',
          `目標サイズ「${l}」と「上限以下 (≤)」が選択されていることを確認します。`,
          'PNG画像の場合は出力形式をJPGまたはWebPに変更すると圧縮しやすくなります。',
          '「画像を圧縮」を押し、比較画面で確認して保存します。',
        ],
        faqs: (l) => [
          {
            q: `高解像度のスマホ写真をピクセル数のまま${l}にできますか？`,
            a: `いいえ。4000pxのままではヘッダーだけでも${l}を超えます。自動リサイズにより画質劣化を防ぎつつ${l}以下に調整します。`,
          },
        ],
      },
      portal: {
        format: 'JPG（申請サイト向け）またはWebP（Web用）',
        directAnswer: (l, dims) =>
          `${l}はパスポート写真・本人確認(KYC)・採用応募写真・Webサムネイルに最適な容量で、JPG/WebP形式の${dims}で鮮明な画質を維持できます。`,
        useCases: (l) => [
          `行政手続き・ビザ・求人サイト等の${l}アップロード制限`,
          '履歴書・プロフィール用ポートレート',
          'ブログ記事一覧やECサイトのサムネイル',
        ],
        limitations: (l) =>
          `文字の多いPNGスクリーンショットは${l}に収まりにくいため、余白を切り抜くかWebP/JPG変換をおすすめします。`,
        steps: (l) => [
          '圧縮したい画像をドロップします。',
          `${l}が選ばれていることを確認します。`,
          '「画像を圧縮」をクリックし前後スライダーで確認します。',
          '圧縮済みファイルをダウンロードします。',
        ],
        faqs: (l) => [
          {
            q: `${l}まで小さくしても文字や顔をくっきり保つコツは？`,
            a: '不要な余白をトリミングしてから圧縮し、自動段階リサイズを有効にしておくことです。',
          },
        ],
      },
      web: {
        format: 'WebP（Web推奨）またはJPG（汎用）',
        directAnswer: (l, dims) =>
          `${l}は高速なWebページ制作の標準的な目安です。${dims}程度の写真をWebPまたはJPG品質75%〜86%で圧縮すれば、見た目を変えずに大幅軽量化できます。`,
        useCases: (l) => [
          `WordPress・Shopify・ブログ記事向けの${l}以下Web最適化画像`,
          'ECサイトの商品一覧・詳細カード',
          '各種オンライン提出書類スキャン',
        ],
        limitations: (l) =>
          `可逆PNGの大きな写真は${l}を超えやすいため、透過が必要な場合はWebP出力を選択してください。`,
        steps: (l) => [
          '1枚または複数枚の画像をドロップします。',
          `${l}プリセットのまま進めます。`,
          '元の形式またはWebPを選び、圧縮して保存またはZIPダウンロードします。',
        ],
        faqs: (l) => [
          {
            q: `${l}に圧縮すると必ず解像度も小さくなりますか？`,
            a: `いいえ。品質調整だけで${l}以下になる場合は、元の幅と高さピクセルがそのまま保持されます。`,
          },
        ],
      },
      highres: {
        format: 'JPG・WebP・最適化PNG',
        directAnswer: (l, dims) =>
          `${l}の上限があれば、数MBある一眼カメラやスマホ写真も${dims}の高精細なまま品質84%〜94%で自然に軽量化できます。`,
        useCases: (l) => [
          `高画質ポートフォリオ・不動産写真・${l}上限付き応募フォーム`,
          'メール添付用の高精細写真まとめ',
          'Retinaディスプレイ対応ヒーローバナー',
        ],
        limitations: (l) =>
          `すでに${l}未満の画像は「上限以下 (≤)」モードでは再圧縮せず無劣化のまま返します。`,
        steps: (l) => [
          '高解像度写真を選択します。',
          `${l}が選択中であることを確認します。`,
          'ローカル圧縮を実行し個別またはZIPで保存します。',
        ],
        faqs: (l) => [
          {
            q: `8MBの写真を切り抜かずに${l}以下へ減らせますか？`,
            a: `はい。カメラ保存の過剰な99%品質を約85%へ自動調整するだけで、高い解像度を保ったまま${l}以下に収まることが多くあります。`,
          },
        ],
      },
    },
  },

  'zh-cn': {
    title: (l, c) => `在线将图片压缩到 ${c} 免费版 — 无需上传 (JPG/PNG/WebP)`,
    metaDescription: (l, c, tier) =>
      tier === 'micro'
        ? `在浏览器本地将图片压缩至 ${l} 以下，无需上传服务器。适合手写签名、报名头像与严格限制大小的表单。`
        : `免费在线将 JPG、PNG 和 WebP 图片本地压缩到 ${l} 以内，保留清晰画质并支持前后对比与 ZIP 导出。`,
    h1: (l) => `无需上传将图片压缩到 ${l}`,
    tiers: {
      micro: {
        format: 'JPG 或 WebP（照片请避免使用无损 PNG）',
        directAnswer: (l, dims) =>
          `要将图片压缩到 ${l} 以内，建议采用 JPG 或 WebP 格式并将尺寸缩放至约 ${dims}。开启智能尺寸缩放后，既能满足严苛字节限制又可保证签名和五官清晰可辨。`,
        useCases: (l) => [
          `考试报名、银行或政务系统中限制 ${l} 的签名与头像照片`,
          '小型个人头像与列表缩略图',
          '邮件签名图标与轻量徽章',
        ],
        limitations: (l) =>
          `${l} 空间极其有限，高像素原图若不缩小尺寸无法在正常画质下压缩至 ${l}，请保持“允许逐步缩小像素尺寸”勾选状态。`,
        steps: (l) => [
          '将 JPG、PNG 或 WebP 图片拖入上方工作台。',
          `确认已选中 ${l} 且策略为“不超过上限 (≤)”。`,
          '若原图为 PNG 照片或扫描件，可将输出格式切为 JPG 或 WebP。',
          '点击开始压缩，确认效果后下载保存。',
        ],
        faqs: (l) => [
          {
            q: `1200 万像素的原图能在不缩小尺寸下压到 ${l} 吗？`,
            a: `不能。4000×3000 像素即使采用最低画质也会超过 ${l}，智能尺寸缩放会自动降低宽高像素以保留最佳清晰度。`,
          },
        ],
      },
      portal: {
        format: 'JPG（报名表单通用）或 WebP（网页）',
        directAnswer: (l, dims) =>
          `压缩到 ${l} 非常适合证件照、签证/考试上传以及清晰网页卡片，在 JPG 或 WebP 格式下约 ${dims} 即可兼具良好五官与文字锐度。`,
        useCases: (l) => [
          `限制 ${l} 的签证、资格考试、求职简历照片`,
          '团队头像与新闻列表配图',
          '轻量级文章封面缩略图',
        ],
        limitations: (l) =>
          `背景杂乱的照片或高分 PNG 截图在 ${l} 下可能需适当缩小分辨率，建议先裁剪多余空白边。`,
        steps: (l) => [
          '选择或拖入需要压缩的图片。',
          `确认 ${l} 目标处于选中状态。`,
          '点击开始压缩并用前后滑块检查清晰度。',
          '下载处理后的文件。',
        ],
        faqs: (l) => [
          {
            q: `如何将照片压缩到 ${l} 而又不模糊？`,
            a: '压缩前先裁掉周围大片空白背景，并保持“智能逐步缩放尺寸”勾选即可获得最佳平衡。',
          },
        ],
      },
      web: {
        format: 'WebP（网站首选）或 JPG（通用）',
        directAnswer: (l, dims) =>
          `${l} 是网页高速加载的黄金体积区间：约 ${dims} 的摄影图使用 WebP 或 JPG 在 75%–86% 画质下几乎看不出与原图差异。`,
        useCases: (l) => [
          `WordPress、Shopify 及博客正文 ${l} 以内的配图优化`,
          '电商商品卡片与快速加载移动网页',
          '有体积限制的扫描件与证件上传',
        ],
        limitations: (l) =>
          `无损 PNG 大图通常远超 ${l}；如需同时兼顾透明背景与 ${l} 体积，请改为输出 WebP。`,
        steps: (l) => [
          '拖入单张或多张待优化图片。',
          `保留 ${l} 预设。`,
          '选择保持原格式或转为 WebP，压缩后单张下载或打包 ZIP。',
        ],
        faqs: (l) => [
          {
            q: `压缩到 ${l} 一定会改变图片尺寸吗？`,
            a: `不会。如果仅微调压缩画质就能小于 ${l}，您的原始像素宽高会 100% 保持不变。`,
          },
        ],
      },
      highres: {
        format: 'JPG、WebP 或优化 PNG',
        directAnswer: (l, dims) =>
          `设置 ${l} 上限可将 5MB–20MB 相机照片缩减 80% 以上，同时保持 ${dims} 高分辨率与 84%–94% 卓越画质。`,
        useCases: (l) => [
          `限制 ${l} 的政务、保险与高画质图库上传`,
          '通过邮件批量分享清晰照片',
          '高清 Retina 桌面网站横幅',
        ],
        limitations: (l) =>
          `在“不超过上限”模式下，原本就小于 ${l} 的图片将原样返回，避免重复损耗画质。`,
        steps: (l) => [
          '添加高像素图片至队列。',
          `确认已选中 ${l} 目标。`,
          '点击压缩并下载单张图片或 ZIP 压缩包。',
        ],
        faqs: (l) => [
          {
            q: `如何在不裁剪的情况下将 10MB 照片压到 ${l} 以下？`,
            a: `相机导出往往使用极高冗余的 98%–100% 画质，二分法自动调整至约 85% 即可轻松降至 ${l} 以下。`,
          },
        ],
      },
    },
  },

  hi: {
    title: (l, c) => `इमेज को ${c} में ऑनलाइन कंप्रेस करें (मुफ़्त JPG, PNG, WebP)`,
    metaDescription: (l, c, tier) =>
      tier === 'micro'
        ? `बिना सर्वर अपलोड किए ब्राउज़र में फोटो या साइन को ${l} से कम करें। परीक्षा फॉर्म, हस्ताक्षर और पोर्टल के लिए उत्तम।`
        : `JPG, PNG और WebP इमेज को सीधे अपने ब्राउज़र में ${l} या उससे कम साइज में कंप्रेस करें—पूरी प्राइवेसी और स्पष्ट प्रीव्यू के साथ।`,
    h1: (l) => `बिना अपलोड किए इमेज को ${l} में कंप्रेस करें`,
    tiers: {
      micro: {
        format: 'JPG या WebP (फोटो के लिए PNG न चुनें)',
        directAnswer: (l, dims) =>
          `इमेज को ${l} या उससे कम करने के लिए JPG या WebP फॉर्मेट और लगभग ${dims} पिक्सल आकार सबसे उपयुक्त रहता है। स्मार्ट स्केलिंग से हस्ताक्षर और चेहरा स्पष्ट रहते हैं।`,
        useCases: (l) => [
          `सरकारी, बैंक व प्रतियोगी परीक्षा फॉर्म में ${l} हस्ताक्षर/फोटो अपलोड`,
          'छोटे प्रोफ़ाइल आइकन और थंबनेल',
          'ईमेल सिग्नेचर बैज',
        ],
        limitations: (l) =>
          `${l} की बहुत छोटी सीमा में 4K फोटो को बिना रिज़ॉल्यूशन घटाए नहीं रखा जा सकता; इसलिए डाइमेंशन स्केलिंग चालू रखें।`,
        steps: (l) => [
          'ऊपर दिए टूल में अपनी JPG, PNG या WebP फाइल डालें।',
          `सुनिश्चित करें कि ${l} और "सीमा से कम (≤)" विकल्प चयनित है।`,
          'यदि फाइल PNG में है तो आउटपुट फॉर्मेट JPG या WebP चुनें।',
          'कंप्रेस बटन दबाएं, प्रीव्यू देखें और डाउनलोड करें।',
        ],
        faqs: (l) => [
          {
            q: `क्या मोबाइल की बड़ी फोटो को बिना रिज़ॉल्यूशन घटाए ${l} किया जा सकता है?`,
            a: `नहीं, 4000px फोटो का हेडर डेटा ही ${l} से ज्यादा होता है। स्मार्ट स्केलिंग से पिक्सल घटते हैं ताकि फोटो ${l} में भी साफ दिखे।`,
          },
        ],
      },
      portal: {
        format: 'JPG (फॉर्म पोर्टल के लिए) या WebP (वेब के लिए)',
        directAnswer: (l, dims) =>
          `${l} की सीमा पासपोर्ट फोटो, एडमिशन फॉर्म, KYC सत्यापन और वेब थंबनेल के लिए आदर्श है—JPG या WebP में ${dims} पर चेहरा व अक्षर साफ दिखते हैं।`,
        useCases: (l) => [
          `UPSC, SSC, वीज़ा और नौकरी पोर्टल के ${l} फोटो नियम`,
          'रिज्यूमे हेडशॉट और आईडी कार्ड फोटो',
          'ब्लॉग कार्ड व ई-कॉमर्स थंबनेल',
        ],
        limitations: (l) =>
          `गहरे टेक्सचर वाली PNG इमेज को ${l} के भीतर रखने के लिए JPG या WebP में बदलना बेहतर रहता है।`,
        steps: (l) => [
          'फोटो या दस्तावेज़ को ड्रॉप करें।',
          `${l} टारगेट सक्रिय जांचें।`,
          'इमेज कंप्रेस करें और Before/After से जांचें।',
          'तैयार फाइल डाउनलोड करें।',
        ],
        faqs: (l) => [
          {
            q: `${l} तक कंप्रेस करते समय हस्ताक्षर या चेहरा साफ कैसे रखें?`,
            a: 'कम्प्रेशन से पहले फालतू सफेद किनारों को क्रॉप करें और स्मार्ट डाइमेंशन स्केलिंग चालू रखें।',
          },
        ],
      },
      web: {
        format: 'WebP (वेबसाइट) या JPG (यूनिवर्सल)',
        directAnswer: (l, dims) =>
          `तेज़ वेबसाइट्स और पोर्टल अपलोड के लिए ${l} एक संतुलित लक्ष्य है। ${dims} आकार के फोटो WebP या JPG (75%–86% क्वालिटी) में बिल्कुल साफ रहते हैं।`,
        useCases: (l) => [
          `WordPress, Shopify व ब्लॉग कंटेंट इमेज (${l} के अंदर)`,
          'ई-कॉमर्स प्रोडक्ट गैलरी और मोबाइल वेब पेज',
          'दस्तावेज़ अपलोड पोर्टल',
        ],
        limitations: (l) =>
          `बड़ी लॉसलेस PNG फाइलें अक्सर ${l} से ऊपर रहती हैं; पारदर्शिता के साथ छोटा साइज पाने के लिए WebP चुनें।`,
        steps: (l) => [
          'एक या कई इमेज चुनें।',
          `${l} विकल्प सक्रिय रखें।`,
          'WebP या मूल फॉर्मेट के साथ कंप्रेस करें और डाउनलोड या ZIP लें।',
        ],
        faqs: (l) => [
          {
            q: `क्या ${l} में कंप्रेस करने से हमेशा पिक्सल साइज घटता है?`,
            a: `नहीं। यदि सिर्फ क्वालिटी समायोजन से साइज ${l} से नीचे आ जाए तो मूल पिक्सल आकार सुरक्षित रहता है।`,
          },
        ],
      },
      highres: {
        format: 'JPG, WebP या ऑप्टिमाइज़्ड PNG',
        directAnswer: (l, dims) =>
          `${l} सीमा के साथ बड़े 5MB–15MB कैमरा फोटो भी ${dims} के हाई रिज़ॉल्यूशन व 84%–94% बेहतरीन क्वालिटी पर आसानी से फिट हो जाते हैं।`,
        useCases: (l) => [
          `प्रिंट प्रूफ, रियल एस्टेट और ${l} लिमिट वाले फॉर्म`,
          'ईमेल अटैचमेंट में साफ तस्वीरें भेजना',
          'हाई-DPI डेस्कटॉप वेब बैनर',
        ],
        limitations: (l) =>
          `यदि आपकी फाइल पहले से ${l} से कम है तो "सीमा से कम" मोड में उसे बिना बदले लौटा दिया जाता है।`,
        steps: (l) => [
          'बड़े आकार की तस्वीरें अपलोड करें।',
          `${l} प्रीसेट जांचें।`,
          'लोकल कंप्रेस चलाएं और फाइल या ZIP सेव करें।',
        ],
        faqs: (l) => [
          {
            q: `10MB फोटो को बिना क्रॉप किए ${l} के नीचे कैसे लाएं?`,
            a: `हमारा बाइनरी क्वालिटी सर्च अनावश्यक 99% फाइल भार को घटाकर ~85% करता है जिससे हाई रिज़ॉल्यूशन में भी साइज ${l} से कम हो जाता है।`,
          },
        ],
      },
    },
  },

  ar: {
    title: (l, c) => `ضغط الصورة إلى ${c} أونلاين مجانًا (JPG وPNG وWebP)`,
    metaDescription: (l, c, tier) =>
      tier === 'micro'
        ? `صغّر حجم الصورة إلى أقل من ${l} داخل متصفحك دون رفعها لأي خادم. مثالي للتوقيعات والصور الشخصية والنماذج الرسمية.`
        : `اضغط صور JPG وPNG وWebP إلى ${l} أو أقل محليًا في متصفحك مع الحفاظ على الوضوح ومعاينة قبل وبعد الضغط.`,
    h1: (l) => `ضغط الصورة إلى ${l} دون رفعها للخادم`,
    tiers: {
      micro: {
        format: 'JPG أو WebP (تجنب PNG للصور الفوتوغرافية)',
        directAnswer: (l, dims) =>
          `لضغط صورة إلى ${l} أو أقل، استخدم صيغة JPG أو WebP مع أبعاد تقارب ${dims}. يحافظ التحجيم التدريجي الذكي على وضوح التوقيع والملامح ضمن الحد الصارم.`,
        useCases: (l) => [
          `مسوحات التوقيع والصور الشخصية لبوابات التقديم بحد ${l}`,
          'الأفاتار الصغيرة والصور المصغرة',
          'شعارات البريد الإلكتروني الخفيفة',
        ],
        limitations: (l) =>
          `ميزانية ${l} صغيرة جدًا للصور عالية الدقة دون تصغير الأبعاد؛ أبقِ خيار تصغير الأبعاد التدريجي مفعّلًا.`,
        steps: (l) => [
          'أفلت ملف JPG أو PNG أو WebP في الأداة أعلاه.',
          `تأكد من تحديد ${l} وخيار "أقل من الحد (≤)".`,
          'إذا كانت الصورة PNG فوتوغرافية، حوّل صيغة الإخراج إلى JPG أو WebP.',
          'اضغط زر الضغط وعاين النتيجة ثم نزّلها.',
        ],
        faqs: (l) => [
          {
            q: `هل يمكن ضغط صورة هاتف 12 ميجابكسل إلى ${l} بنفس أبعادها الكاملة؟`,
            a: `لا، لأن بيانات صورة 4000×3000 بكسل تتجاوز ${l} حتى عند أدنى جودة. التحجيم الذكي يخفض الأبعاد بوضوح متوازن للوصول إلى ${l}.`,
          },
        ],
      },
      portal: {
        format: 'JPG (لبوابات التقديم) أو WebP (للويب)',
        directAnswer: (l, dims) =>
          `الحجم المستهدف ${l} مثالي لصور جواز السفر والتحقق من الهوية والنماذج الإلكترونية بجودة واضحة وأبعاد ${dims} بصيغة JPG أو WebP.`,
        useCases: (l) => [
          `طلبات التأشيرات والجامعات وبوابات التوظيف بحد ${l}`,
          'الصور الشخصية للسيرة الذاتية',
          'مصغرات المدونات وبطاقات المتاجر',
        ],
        limitations: (l) =>
          `الصور ذات الخلفيات المزدحمة أو لقطات PNG الكبيرة قد تحتاج تحويلًا إلى JPG/WebP للبقاء تحت ${l}.`,
        steps: (l) => [
          'اختر صورتك أو أسقطها في الصندوق.',
          `تأكد من تفعيل ${l}.`,
          'شغّل الضغط وقارن النتيجة عبر منزلق قبل/بعد.',
          'نزّل الصورة النهائية.',
        ],
        faqs: (l) => [
          {
            q: `كيف أحافظ على وضوح الوجه أو النص عند حجم ${l}؟`,
            a: 'اقطع الهوامش الفارغة الزائدة قبل الضغط وأبقِ التحجيم الذكي مفعّلًا.',
          },
        ],
      },
      web: {
        format: 'WebP (للمواقع) أو JPG (شامل)',
        directAnswer: (l, dims) =>
          `حد ${l} هو المعيار الذهبي لسرعة المواقع: صور بأبعاد ${dims} بصيغة WebP أو JPG وجودة 75%–86% تبدو مطابقة للأصل تقريبًا.`,
        useCases: (l) => [
          `صور مقالات WordPress وShopify السريعة تحت ${l}`,
          'معارض منتجات المتاجر الإلكترونية',
          'رفع المستندات الممسوحة ضوئيًا',
        ],
        limitations: (l) =>
          `ملفات PNG غير المفقودة تتجاوز ${l} بسهولة؛ استعمل WebP للجمع بين الشفافية وصغر الحجم.`,
        steps: (l) => [
          'أضف صورة أو عدة صور للقائمة.',
          `أبقِ خيار ${l} نشطًا.`,
          'اختر WebP أو الصيغة الأصلية ثم اضغط ونزّل الملفات أو ZIP.',
        ],
        faqs: (l) => [
          {
            q: `هل يقلّل الضغط إلى ${l} الدقة دائمًا؟`,
            a: `لا. إذا كان تعديل الجودة وحده كافيًا للنزول تحت ${l} فستبقى الأبعاد الأصلية كما هي.`,
          },
        ],
      },
      highres: {
        format: 'JPG أو WebP أو PNG محسّن',
        directAnswer: (l, dims) =>
          `يسمح حد ${l} بتقليص صور الكاميرا الكبيرة (5–20 ميجابايت) بنسبة 80%+ مع إبقاء دقة عالية (${dims}) وجودة 84%–94%.`,
        useCases: (l) => [
          `معارض التصوير والعقارات والمنصات التي تشترط حد ${l}`,
          'مرفقات البريد الإلكتروني عالية النقاء',
          'لافتات المواقع عالية الدقة Retina',
        ],
        limitations: (l) =>
          `الصور الأصغر أصلًا من ${l} تُرجع كما هي في وضع "أقل من الحد" لحماية جودتها.`,
        steps: (l) => [
          'ارفع صورك عالية الدقة محليًا.',
          `تحقق من اختيار ${l}.`,
          'اضغط الصورة ونزّلها منفردة أو ضمن ملف ZIP.',
        ],
        faqs: (l) => [
          {
            q: `كيف أقلّص صورة 10 ميجابايت لأقل من ${l} دون قصها؟`,
            a: `البحث الثنائي للجودة يضبط الترميز نحو ~85% بدلًا من 99% غير الضرورية، مما يوصل الصورة تحت ${l} بدقة عالية.`,
          },
        ],
      },
    },
  },

  id: {
    title: (l, c) => `Kompres Gambar ke ${c} Online Gratis (JPG, PNG, WebP)`,
    metaDescription: (l, c, tier) =>
      tier === 'micro'
        ? `Perkecil gambar di bawah ${l} langsung di browser tanpa unggah ke server. Cocok untuk tanda tangan, pasfoto, dan portal pendaftaran.`
        : `Kompres gambar JPG, PNG, dan WebP di bawah ${l} secara lokal di browser dengan pratinjau Sebelum/Sesudah dan privasi penuh.`,
    h1: (l) => `Kompres Gambar ke ${l} Tanpa Unggah Server`,
    tiers: {
      micro: {
        format: 'JPG atau WebP (hindari PNG untuk foto)',
        directAnswer: (l, dims) =>
          `Untuk mengompres gambar ke ${l} atau kurang, gunakan format JPG atau WebP dengan dimensi sekitar ${dims}. Penskalaan pintar menjaga teks dan wajah tetap terbaca dalam batas ketat.`,
        useCases: (l) => [
          `Scan tanda tangan dan pasfoto portal CPNS/kampus dengan batas ${l}`,
          'Avatar profil kecil dan thumbnail ringkas',
          'Ikon email HTML yang sangat ringan',
        ],
        limitations: (l) =>
          `Batas ${l} tidak cukup untuk foto kamera beresolusi penuh tanpa mengecilkan piksel; biarkan penskalaan dimensi bertahap tetap aktif.`,
        steps: (l) => [
          'Masukkan file JPG, PNG, atau WebP Anda ke alat di atas.',
          `Pastikan target ${l} dan mode "Di bawah batas (≤)" aktif.`,
          'Jika file asli adalah foto PNG, ubah Format Output ke JPG atau WebP.',
          'Klik Kompres Gambar, periksa ketajaman, lalu unduh hasilnya.',
        ],
        faqs: (l) => [
          {
            q: `Bisakah foto HP 12MP dikompres ke ${l} tanpa mengecilkan resolusi?`,
            a: `Tidak pada 4000×3000 piksel; header data saja melampaui ${l}. Penskalaan pintar menurunkan dimensi secukupnya agar tetap jelas di bawah ${l}.`,
          },
        ],
      },
      portal: {
        format: 'JPG (untuk portal resmi) atau WebP (untuk web)',
        directAnswer: (l, dims) =>
          `Target ${l} menghasilkan pasfoto, berkas verifikasi KYC, dan thumbnail web yang tajam pada ukuran ${dims} dengan format JPG atau WebP.`,
        useCases: (l) => [
          `Portal lamaran kerja, visa, dan beasiswa dengan batas ${l}`,
          'Foto profil CV dan direktori tim',
          'Thumbnail kartu artikel blog & toko online',
        ],
        limitations: (l) =>
          `Tangkapan layar PNG dengan teks kecil mungkin perlu diubah ke WebP/JPG agar pas di bawah ${l}.`,
        steps: (l) => [
          'Pilih atau seret gambar ke kotak di atas.',
          `Pastikan preset ${l} terpilih.`,
          'Klik Kompres Gambar dan cek perbandingan Sebelum/Sesudah.',
          'Unduh file hasil kompresi.',
        ],
        faqs: (l) => [
          {
            q: `Bagaimana menjaga teks atau wajah tetap tajam pada ${l}?`,
            a: 'Potong pinggiran putih yang kosong sebelum mengompres dan biarkan penskalaan pintar aktif.',
          },
        ],
      },
      web: {
        format: 'WebP (web) atau JPG (universal)',
        directAnswer: (l, dims) =>
          `${l} adalah ukuran ideal untuk website cepat: foto ${dims} dalam WebP atau JPG pada kualitas 75%–86% terlihat nyaris identik dengan file asli.`,
        useCases: (l) => [
          `Gambar artikel WordPress, Shopify, dan blog di bawah ${l} untuk Core Web Vitals`,
          'Foto katalog produk toko online yang cepat di jaringan 4G',
          'Dokumen pindaian portal resmi',
        ],
        limitations: (l) =>
          `PNG lossless resolusi 4K mudah melebihi ${l}; beralihlah ke WebP jika butuh latar transparan sekaligus ukuran kecil.`,
        steps: (l) => [
          'Seret satu atau banyak foto ke area kerja.',
          `Biarkan preset ${l} aktif.`,
          'Pilih Pertahankan Format Asli atau WebP lalu unduh satuan atau ZIP.',
        ],
        faqs: (l) => [
          {
            q: `Apakah mengompres ke ${l} selalu mengubah dimensi piksel?`,
            a: `Tidak. Jika penyesuaian kualitas saja sudah di bawah ${l}, dimensi piksel asli tetap dipertahankan.`,
          },
        ],
      },
      highres: {
        format: 'JPG, WebP, atau PNG teroptimasi',
        directAnswer: (l, dims) =>
          `Batas ${l} mampu mengecilkan foto kamera 5MB–20MB hingga 80%+ sambil mempertahankan resolusi tinggi (${dims}) di kualitas 84%–94%.`,
        useCases: (l) => [
          `Portofolio fotografi, properti, dan portal dengan batas ${l}`,
          'Lampiran email multi-foto beresolusi tinggi',
          'Banner hero Retina untuk desktop',
        ],
        limitations: (l) =>
          `Gambar yang sudah lebih kecil dari ${l} tidak akan dikompres ulang pada mode "Di bawah batas" agar kualitas tetap murni.`,
        steps: (l) => [
          'Unggah foto beresolusi tinggi ke browser.',
          `Konfirmasi target ${l}.`,
          'Jalankan kompresi lokal dan unduh file atau ZIP.',
        ],
        faqs: (l) => [
          {
            q: `Bagaimana cara mengecilkan foto 10MB ke bawah ${l} tanpa dipotong?`,
            a: `Pencarian biner menurunkan kualitas kamera yang berlebihan (99% → ~85%) sehingga tetap tajam jauh di bawah ${l}.`,
          },
        ],
      },
    },
  },
};

export function hasHandWrittenTargetOverride(slug: string, locale: LocaleCode): boolean {
  if (locale === 'en') return true;
  return Boolean(TARGET_SIZES_WAVE_L1[locale]?.[slug]);
}

export function getLocalizedTargetSizeProfile(
  slug: string,
  locale: LocaleCode = 'en',
): TargetSizeProfile | undefined {
  const base = TARGET_SIZE_PROFILES.find((p) => p.slug === slug);
  if (!base) return undefined;
  if (locale === 'en') return base;

  const waveL1Override = TARGET_SIZES_WAVE_L1[locale]?.[slug];
  if (waveL1Override) {
    return {
      slug: base.slug,
      kb: base.kb,
      ...waveL1Override,
    };
  }

  const milestoneOverride =
    locale in TARGET_MILESTONES_A
      ? TARGET_MILESTONES_A[locale as keyof typeof TARGET_MILESTONES_A]?.[slug]
      : TARGET_MILESTONES_B[locale as keyof typeof TARGET_MILESTONES_B]?.[slug];

  if (milestoneOverride) {
    return {
      slug: base.slug,
      kb: base.kb,
      ...milestoneOverride,
    };
  }

  const tpl = LOCALE_TARGET_TEMPLATES[locale];
  const tier = getTier(base.kb);
  const tierCopy = tpl.tiers[tier];
  const localizedLabel =
    locale === 'fr'
      ? base.kb >= 1024
        ? `${base.kb / 1024} Mo`
        : `${base.kb} Ko`
      : base.label;
  const compact = localizedLabel.replace(' ', '');

  return {
    slug: base.slug,
    kb: base.kb,
    label: localizedLabel,
    title: tpl.title(localizedLabel, compact),
    metaDescription: tpl.metaDescription(localizedLabel, compact, tier),
    h1: tpl.h1(localizedLabel),
    directAnswer: tierCopy.directAnswer(localizedLabel, base.recommendedDimensions),
    idealUseCases: tierCopy.useCases(localizedLabel),
    recommendedDimensions: base.recommendedDimensions,
    recommendedFormat: tierCopy.format,
    expectedQualityRange: base.expectedQualityRange,
    limitations: tierCopy.limitations(localizedLabel),
    steps: tierCopy.steps(localizedLabel),
    faqs: tierCopy.faqs(localizedLabel),
  };
}
