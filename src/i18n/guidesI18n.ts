import { GUIDE_ARTICLES, type GuideArticle } from '../data/guides';
import { localizePath, type LocaleCode } from './locales';
import { FAQ_GUIDE_TRANSLATIONS } from './faqGuideI18n';
import { BENCHMARK_GUIDE_TRANSLATIONS } from './benchmarkGuideI18n';

type NonEnglishLocale = Exclude<LocaleCode, 'en'>;

type GuideTranslationPatch = {
  title: string;
  metaDescription: string;
  category: string;
  readTime: string;
  directAnswer: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  faqsHeading?: string;
  faqs?: { q: string; a: string }[];
  relatedLabels: string[];
};

const GUIDE_TRANSLATIONS: Record<NonEnglishLocale, Record<string, GuideTranslationPatch>> = {
  es: {
    'what-is-image-compression': {
      title: '¿Qué es la compresión de imágenes y cómo funciona?',
      metaDescription:
        'Comprende qué es la compresión de imágenes, cómo reducen el peso los algoritmos con pérdida y sin pérdida, y cómo equilibrar tamaño y nitidez.',
      category: 'Fundamentos',
      readTime: '5 min de lectura',
      directAnswer:
        'La compresión de imágenes codifica los datos visuales usando menos bytes al eliminar patrones de píxeles redundantes (sin pérdida) o detalles imperceptibles para el ojo humano (con pérdida), reduciendo el almacenamiento y acelerando la carga web.',
      sections: [
        {
          heading: 'Cómo reduce el tamaño de archivo la compresión',
          paragraphs: [
            'Una imagen bitmap sin comprimir almacena valores exactos de rojo, verde y azul por cada píxel. Una fotografía de 12 megapíxeles contiene unos 36 MB de datos sin procesar.',
            'Los codificadores agrupan colores repetitivos, separan luminancia de variaciones sutiles de color y eliminan metadatos EXIF pesados como coordenadas GPS o miniaturas incrustadas.',
          ],
        },
        {
          heading: 'Compresión con pérdida vs. sin pérdida',
          paragraphs: ['Todo flujo de optimización elige entre dos enfoques principales:'],
          bullets: [
            'Sin pérdida (PNG, WebP sin pérdida, optimización XML de SVG): reorganiza secuencias de píxeles o nodos vectoriales para restaurar el contenido exacto. Ideal para logotipos, capturas de UI y diagramas.',
            'Con pérdida (JPG/JPEG, WebP con pérdida, AVIF): descarta detalles de alta frecuencia poco perceptibles y logra reducciones del 60 % al 90 % en fotografías.',
          ],
        },
        {
          heading: 'Compresión vs. Redimensionamiento vs. Conversión',
          paragraphs: [
            'La compresión mejora la eficiencia de codificación manteniendo el ancho y alto en píxeles. El redimensionamiento cambia los píxeles totales (por ejemplo, de 4000×3000 px a 1200×900 px). La conversión cambia de códec (por ejemplo, PNG a WebP o AVIF).',
            'Para límites estrictos como 50 KB o 100 KB, combinar redimensionamiento moderado con ajuste inteligente de calidad conserva mucha mejor nitidez.',
          ],
        },
      ],
      table: {
        caption: 'Comparativa entre compresión con pérdida y sin pérdida',
        headers: ['Atributo', 'Con pérdida (JPG, WebP, AVIF)', 'Sin pérdida (PNG, SVG, WebP sin pérdida)'],
        rows: [
          ['Reducción típica', '60 % – 92 % en fotos', '10 % – 55 % (mayor con paleta)'],
          ['Fidelidad de píxeles', 'Coincidencia perceptual cercana', '100 % exacta por píxel/vector'],
          ['Mejor uso', 'Fotografías, retratos, degradados', 'Logotipos, texto nítido, capturas'],
          ['Transparencia', 'Sí en WebP/AVIF · No en JPG', 'Sí (canal alfa completo / SVG)'],
        ],
      },
      relatedLabels: ['Abrir compresor de imágenes', 'Leer: JPG vs PNG vs WebP', 'Mantener calidad visual'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG vs PNG vs WebP: ¿qué formato de imagen elegir?',
      metaDescription:
        'Compara JPG, PNG, WebP, AVIF y SVG en peso, transparencia, comportamiento de calidad y mejores usos para sitios web y trámites.',
      category: 'Formatos',
      readTime: '6 min de lectura',
      directAnswer:
        'Usa WebP (o AVIF) para máxima velocidad web y transparencias ligeras, JPG para fotografías universales y formularios estrictos, PNG para nitidez sin pérdida en capturas, y SVG para logotipos e iconos vectoriales.',
      sections: [
        {
          heading: '¿Por qué un PNG pesa más que un JPG?',
          paragraphs: [
            'Las fotografías tienen grano y degradados continuos donde casi ningún píxel contiguo es idéntico. Al ser sin pérdida, PNG debe guardar toda esa variación y genera archivos de 4× a 10× más grandes que un JPG limpio.',
            'En cambio, un logotipo de pocos colores se comprime muy bien en PNG y mantiene bordes perfectos sin artefactos alrededor del texto.',
          ],
        },
        {
          heading: '¿Qué formato produce el archivo más ligero?',
          paragraphs: [
            'Entre los formatos universales del navegador, WebP reduce entre un 25 % y un 35 % frente a JPG y hasta un 80 % frente a un PNG fotográfico manteniendo transparencia. AVIF puede ahorrar otro 20 %–30 % adicional en fotografía web cuando la plataforma lo admite.',
          ],
        },
        {
          heading: 'Otros formatos (SVG, AVIF, BMP, GIF, HEIC, TIFF)',
          paragraphs: [
            'ImageCompressPlus optimiza el código XML de gráficos vectoriales SVG localmente sin rasterizar, convierte BMP sin comprimir y GIF estáticos de un solo fotograma a WebP/PNG/JPG, y admite codificación AVIF nativa en navegadores modernos (con respaldo WebP transparente). Los GIF animados multifotograma, HEIC en escritorio Windows y TIFF multipágina se detectan y explican con claridad sin degradarlos en silencio.',
          ],
        },
      ],
      table: {
        caption: 'Matriz de decisión de formatos',
        headers: ['Formato', 'Compresión', 'Transparencia', 'Uso recomendado'],
        rows: [
          ['JPG / JPEG', 'Con pérdida', 'No', 'Fotos, portales de trámites, correo electrónico'],
          ['PNG', 'Sin pérdida', 'Sí', 'Logotipos, capturas con texto pequeño, recortes'],
          ['WebP', 'Con pérdida y sin pérdida', 'Sí', 'Sitios web, Core Web Vitals, tiendas online'],
          ['AVIF', 'Con pérdida y sin pérdida', 'Sí', 'Fotografía web de última generación y banners ligeros'],
          ['SVG', 'Vector XML', 'Sí', 'Logotipos, iconos de interfaz y diagramas escalables'],
        ],
      },
      relatedLabels: ['Compresor JPG', 'Compresor PNG', 'Compresor WebP', 'Optimizador SVG'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'Cómo elegir la calidad de imagen sin dañar la nitidez visual',
      metaDescription:
        'Guía práctica para elegir porcentajes de calidad en JPG y WebP, evitar recomprimir archivos y cumplir límites en KB con buen aspecto.',
      category: 'Optimización',
      readTime: '6 min de lectura',
      directAnswer:
        'Empieza entre 78 % y 85 % de calidad en JPG o WebP, reduce fotos de más de 4000 px al ancho real de diseño y verifica texturas finas con el comparador Antes/Después.',
      sections: [
        {
          heading: 'Rendimientos decrecientes del 95 %–100 %',
          paragraphs: [
            'Exportar un JPG al 95 %–100 % suele duplicar o triplicar el peso respecto al 82 % sin aportar mejoras visibles a distancia normal de lectura.',
            'Al 82 %, los bordes, tonos de piel y líneas arquitectónicas se mantienen nítidos con menos de la mitad de bytes.',
          ],
        },
        {
          heading: 'Por qué escalar dimensiones supera la sobrecompresión',
          paragraphs: [
            'Para bajar una foto 4000×3000 px a 50 KB, forzar calidad al 10 % genera bloques visibles. Reducir primero a ~800×600 px permite usar ~75 % de calidad y mantener una imagen limpia.',
            'Activar el escalado gradual permite a ImageCompressPlus reducir píxeles solo cuando el suelo de calidad ya no basta.',
          ],
        },
        {
          heading: 'Evita recomprimir imágenes con pérdida repetidas veces',
          paragraphs: [
            'Cada guardado sucesivo en JPG acumula artefactos de cuantización. Comprime siempre desde el archivo original sin recortes previos.',
          ],
          bullets: [
            'Revisa textos pequeños, cielos y cabellos en el deslizador Antes/Después.',
            'Elige WebP cuando tu plataforma permita un ahorro adicional del 25 %–35 %.',
            'Conserva una copia maestra original antes de reemplazar archivos de cámara.',
          ],
        },
      ],
      table: {
        caption: 'Niveles de calidad recomendados según el uso',
        headers: ['Nivel de calidad', 'Resultado visual', 'Ahorro estimado', 'Uso ideal'],
        rows: [
          ['88 % – 92 %', 'Prácticamente idéntico al original', '30 % – 45 %', 'Portafolios de fotografía y vistas previas'],
          ['78 % – 85 %', 'Equilibrio óptimo en pantalla', '55 % – 75 %', 'Banners web, tiendas online y entregas'],
          ['68 % – 76 %', 'Ligero ahorro extra para límites estrictos', '75 % – 85 %', 'Miniaturas, correo y portales de 100 KB'],
          ['Menos de 55 %', 'Posibles bloques en degradados', '85 % – 92 %', 'Solo en topes extremos de 10–30 KB'],
        ],
      },
      faqsHeading: 'Preguntas frecuentes sobre calidad de compresión',
      faqs: [
        {
          q: '¿Cuál es el mejor porcentaje JPG sin pérdida visible?',
          a: 'Entre 78 % y 84 % la mayoría de las fotografías lucen igual que al 95 % en pantalla normal reduciendo el peso a menos de la mitad.',
        },
        {
          q: '¿Subir un JPG ya comprimido al 100 % recupera el detalle perdido?',
          a: 'No. Los artefactos con pérdida no se revierten; volver a guardarlo al 100 % solo aumenta los KB. Parte siempre del original.',
        },
        {
          q: '¿Cuándo conviene desactivar el escalado automático de dimensiones?',
          a: 'Desactívalo si un formulario exige medidas exactas en píxeles (como 1200×630 px) por encima del peso máximo.',
        },
      ],
      relatedLabels: ['Comprimir a 50 KB', 'Comprimir a 100 KB', 'Redimensionador de imágenes', 'Calculadora de ratio'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Cómo comprimir imágenes en Windows, Mac, iPhone y Android',
      metaDescription:
        'Métodos paso a paso para reducir peso de imágenes en escritorio y móvil, y cuándo conviene un compresor web por tamaño objetivo.',
      category: 'Dispositivos',
      readTime: '6 min de lectura',
      directAnswer:
        'Las apps nativas permiten exportar o redimensionar, pero casi nunca apuntan a un límite exacto como 50 KB o 100 KB. Un compresor en navegador funciona igual en cualquier sistema sin instalar nada.',
      sections: [
        {
          heading: 'En Windows 10 y 11',
          paragraphs: [
            'La app Fotos de Windows permite redimensionar de forma aproximada, pero no garantiza un límite exacto de KB ni exporta en lote a ZIP.',
            'En Edge, Chrome o Firefox puedes escribir 50 KB o 100 KB directamente en ImageCompressPlus o arrastrar carpetas completas desde el Explorador.',
          ],
        },
        {
          heading: 'En Mac (macOS)',
          paragraphs: [
            'Vista Previa ofrece Archivo → Exportar con estimación manual, pero exige prueba y error para portales estrictos.',
            'Con el procesamiento por lotes en navegador puedes elegir carpetas de Finder y asignar metas por documento sin sincronizar con la nube.',
          ],
        },
        {
          heading: 'En iPhone (iOS) y Android',
          paragraphs: [
            'Al elegir fotos desde Safari en iPhone o Chrome en Android, el navegador entrega una secuencia compatible (incluido HEIC convertido al vuelo) lista para comprimir localmente.',
          ],
          bullets: [
            'Sin instalar apps adicionales ni conceder permisos amplios de almacenamiento.',
            'Misma interfaz en Windows, macOS, Linux, iOS y Android.',
            'Documentos y pasaportes permanecen en la memoria del dispositivo.',
          ],
        },
      ],
      table: {
        caption: 'Apps nativas del sistema vs. Compresor en navegador',
        headers: ['Función', 'Fotos (Windows) / Vista Previa (Mac)', 'ImageCompressPlus (Navegador)'],
        rows: [
          ['Meta exacta en KB (50 KB / 100 KB)', 'Ajuste manual aproximado', 'Búsqueda iterativa automática'],
          ['Carpetas y descarga ZIP', 'Guardado manual por archivo', 'ZIP local en un clic'],
          ['Metas distintas por archivo', 'No', 'Sí, dentro de la cola'],
          ['Salida WebP y AVIF', 'Limitada según versión', 'Integrada en navegador'],
        ],
      },
      faqsHeading: 'Preguntas sobre compresión en dispositivos',
      faqs: [
        {
          q: '¿Puedo comprimir fotos HEIC de iPhone directamente en Safari?',
          a: 'Sí. Al elegir fotos desde tu galería en iOS Safari, el sistema entrega datos listos para exportar en JPG, PNG o WebP al tamaño deseado.',
        },
        {
          q: '¿Funciona en Chromebook y Linux?',
          a: 'Sí. Cualquier navegador moderno con soporte Canvas y Web Workers ejecuta toda la compresión de manera local.',
        },
        {
          q: '¿Por qué el archivo se guarda directo en Descargas?',
          a: 'Porque el proceso ocurre al 100 % en tu dispositivo sin servidor remoto, usando descargas locales Blob del navegador.',
        },
      ],
      relatedLabels: ['Guía móvil iPhone y Android', 'Guía escritorio Windows y Mac', 'Privacidad local en navegador'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'Cómo comprimir varias imágenes a la vez (flujo por lotes)',
      metaDescription:
        'Aprende a comprimir decenas de imágenes JPG, PNG y WebP localmente con metas individuales por archivo y descarga en ZIP.',
      category: 'Flujos de trabajo',
      readTime: '5 min de lectura',
      directAnswer:
        'Suelta múltiples archivos o una carpeta completa en ImageCompressPlus, define una meta compartida o individual por imagen, procesa en paralelo con Web Workers y descarga un único archivo ZIP local.',
      sections: [
        {
          heading: 'Meta común vs. límites individuales por archivo',
          paragraphs: [
            'Para catálogos web o tiendas Shopify, una meta única (como 120 KB) mantiene todas las tarjetas ligeras.',
            'Para trámites con requisitos mixtos —por ejemplo 20 KB en firma, 50 KB en foto y 200 KB en documento—, ajusta la meta individual de cada fila antes de iniciar.',
          ],
        },
        {
          heading: 'Carpetas y concurrencia en Web Workers',
          paragraphs: [
            'El motor procesa dos imágenes a la vez en segundo plano y libera la memoria temporal al terminar cada archivo para que el navegador siga fluido incluso con lotes grandes.',
          ],
          bullets: [
            'Barra de progreso por archivo y cancelación inmediata en medio del lote.',
            'Resumen total con peso original, peso final y bytes ahorrados.',
            'Archivo ZIP generado localmente respetando subcarpetas relativas.',
          ],
        },
      ],
      table: {
        caption: 'Opciones de flujo por lotes',
        headers: ['Escenario', 'Modo recomendado', 'Estrategia de tamaño', 'Formato'],
        rows: [
          ['Catálogo e-commerce', 'Optimizar para web / Tamaño', 'Límite común 100–150 KB', 'WebP o JPG'],
          ['Portales de empleo o visa', 'Tamaño objetivo (≤)', 'Metas personalizadas por fila', 'JPG / JPEG'],
          ['Limpieza de fotos de cámara', 'Control de calidad (82 %–85 %)', 'Sin tope rígido en KB', 'Original'],
        ],
      },
      faqsHeading: 'Preguntas frecuentes sobre compresión por lotes',
      faqs: [
        {
          q: '¿Cuántas imágenes puedo comprimir a la vez?',
          a: 'No hay cuotas diarias ni límites de subida al servidor; el procesamiento de dos en dos permite trabajar decenas de fotos de hasta 50 MB sin bloquear la pestaña.',
        },
        {
          q: '¿Puedo asignar un tamaño distinto a cada imagen?',
          a: 'Sí. Haz clic en Ajustar objetivo individual en cualquier fila de la cola antes de pulsar Comprimir todo.',
        },
        {
          q: '¿Generar el archivo ZIP sube mis fotos a internet?',
          a: 'No. El paquete ZIP se construye íntegramente en la memoria de tu navegador.',
        },
      ],
      relatedLabels: ['Abrir compresor masivo', 'Optimizar fotos de producto', 'Guía para portales'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'Cómo reducir eficazmente el tamaño de archivos PNG y WebP',
      metaDescription:
        'Por qué pesan tanto algunos archivos PNG y métodos prácticos para aligerar recursos PNG con transparencia y WebP para la web.',
      category: 'Técnica',
      readTime: '6 min de lectura',
      directAnswer:
        'Para reducir un PNG manteniendo transparencia, aplica cuantización de paleta y ajusta dimensiones sobrantes. Para fotografías con transparencia, convertir PNG a WebP suele ahorrar entre 60 % y 85 %.',
      sections: [
        {
          heading: 'Optimización segura de PNG transparentes',
          paragraphs: [
            'Los PNG de 24 bits + canal alfa guardan millones de tonos innecesarios en iconos o capturas. Reducir la profundidad de color con tramado controlado baja mucho la entropía DEFLATE sin dañar los bordes.',
          ],
        },
        {
          heading: 'Cuándo conservar PNG y cuándo cambiar a WebP',
          paragraphs: [
            'Conserva PNG para portales antiguos que rechazan WebP o diagramas exactos por píxel. Usa WebP con calidad del 78 %–84 % en sitios web modernos, WordPress y Shopify para mejorar Core Web Vitals (LCP).',
          ],
          bullets: [
            'Evita subir capturas fotográficas de 3000 px en PNG sin redimensionar.',
            'Para logotipos geométricos simples, prefiere SVG optimizado.',
            'Verifica sombras semitransparentes en el comparador Antes/Después.',
          ],
        },
      ],
      table: {
        caption: 'Técnicas de optimización PNG y WebP',
        headers: ['Método', 'Formato final', 'Ahorro típico', 'Transparencia'],
        rows: [
          ['Optimizar paleta PNG', '.png', '35 % – 65 %', 'Sí (cuantizada)'],
          ['Redimensionar PNG', '.png', '40 % – 85 %', 'Sí (completa)'],
          ['PNG → WebP (80 %–84 %)', '.webp', '60 % – 85 %', 'Sí (canal alfa completo)'],
        ],
      },
      faqsHeading: 'Preguntas sobre compresión PNG y WebP',
      faqs: [
        {
          q: '¿Por qué un PNG apenas baja de peso sin optimizar paleta?',
          a: 'Porque el PNG estándar es sin pérdida y conserva cada variación de píxel. Activa la optimización de paleta, reduce dimensiones o convierte a WebP.',
        },
        {
          q: '¿Convertir PNG a WebP elimina el fondo transparente?',
          a: 'No. WebP conserva el canal alfa de transparencia con archivos entre 60 % y 85 % más ligeros.',
        },
        {
          q: '¿Todos los navegadores modernos soportan WebP?',
          a: 'Sí: Chrome, Safari, Firefox, Edge, iOS y Android soportan WebP de forma nativa.',
        },
      ],
      relatedLabels: ['Abrir compresor PNG', 'Abrir compresor WebP', 'Optimizador SVG'],
    },
  },
  pt: {
    'what-is-image-compression': {
      title: 'O que é compressão de imagens e como funciona?',
      metaDescription:
        'Entenda o que é compressão de imagens, como funcionam algoritmos com perda e sem perda e como equilibrar peso e nitidez.',
      category: 'Fundamentos',
      readTime: '5 min de leitura',
      directAnswer:
        'A compressão de imagens codifica dados visuais usando menos bytes ao remover padrões redundantes de pixels (sem perda) ou detalhes imperceptíveis ao olho humano (com perda), economizando espaço e acelerando sites.',
      sections: [
        {
          heading: 'Como a compressão reduz o tamanho do arquivo',
          paragraphs: [
            'Um bitmap sem compressão guarda valores RGB exatos para cada pixel; uma foto de 12 MP equivale a cerca de 36 MB brutos.',
            'Os codificadores agrupam cores repetidas, separam brilho de variações sutis de cor e removem cabeçalhos EXIF pesados como GPS e miniaturas.',
          ],
        },
        {
          heading: 'Compressão com perda vs. sem perda',
          paragraphs: ['Todo fluxo escolhe entre duas abordagens fundamentais:'],
          bullets: [
            'Sem perda (PNG, WebP sem perda, otimização XML de SVG): reorganiza sequências de pixels ou nós vetoriais mantendo 100% da fidelidade original. Ideal para logotipos e capturas de tela.',
            'Com perda (JPG/JPEG, WebP com perda, AVIF): descarta detalhes de alta frequência pouco visíveis, reduzindo fotografias em 60% a 90%.',
          ],
        },
        {
          heading: 'Compressão vs. Redimensionamento vs. Conversão',
          paragraphs: [
            'Comprimir otimiza a codificação mantendo largura e altura em pixels. Redimensionar altera os pixels totais (por exemplo, de 4000×3000 px para 1200×900 px). Converter troca o codec subjacente (ex.: PNG para WebP ou AVIF).',
            'Para limites rígidos como 50 KB ou 100 KB, combinar redimensionamento moderado com ajuste de qualidade preserva muito mais nitidez.',
          ],
        },
      ],
      table: {
        caption: 'Comparação entre compressão com perda e sem perda',
        headers: ['Atributo', 'Com perda (JPG, WebP, AVIF)', 'Sem perda (PNG, SVG, WebP sem perda)'],
        rows: [
          ['Redução típica', '60% – 92% em fotos', '10% – 55% (maior com quantização)'],
          ['Preservação de pixels', 'Equivalência perceptual', '100% exata por pixel/vetor'],
          ['Melhor uso', 'Fotografias e gradientes', 'Logotipos, ícones e texto nítido'],
          ['Transparência', 'Sim no WebP/AVIF · Não no JPG', 'Sim (canal alfa completo / SVG)'],
        ],
      },
      relatedLabels: ['Testar compressor de imagens', 'Ler: JPG vs PNG vs WebP', 'Manter qualidade visual'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG vs PNG vs WebP: qual formato de imagem escolher?',
      metaDescription:
        'Compare JPG, PNG, WebP, AVIF e SVG em tamanho de arquivo, transparência, qualidade e casos de uso ideais para web e formulários.',
      category: 'Formatos',
      readTime: '6 min de leitura',
      directAnswer:
        'Use WebP (ou AVIF) para máxima velocidade na web e transparência leve, JPG para fotografias e portais rígidos, PNG para nitidez sem perda em interfaces e SVG para logotipos vetoriais infinitamente escaláveis.',
      sections: [
        {
          heading: 'Por que um PNG é maior que um JPG?',
          paragraphs: [
            'Fotografias têm ruído natural e gradientes contínuos onde quase nenhum pixel vizinho é idêntico; por ser sem perda, o PNG grava cada variação, gerando arquivos 4× a 10× maiores que um JPG limpo.',
            'Já um logotipo com poucas cores comprime muito bem em PNG e mantém bordas nítidas sem artefatos ao redor do texto.',
          ],
        },
        {
          heading: 'Qual formato gera o menor arquivo?',
          paragraphs: [
            'Entre formatos amplamente suportados, o WebP entrega arquivos 25% a 35% menores que o JPG com qualidade equivalente e até 80% menores que PNGs fotográficos. O AVIF reduz fotos em mais 20%–30% quando suportado pela plataforma.',
          ],
        },
        {
          heading: 'Outros formatos (SVG, AVIF, BMP, GIF, HEIC, TIFF)',
          paragraphs: [
            'O ImageCompressPlus otimiza código XML de SVG vetorial localmente sem rasterizar, converte BMPs sem compressão e GIFs estáticos de quadro único em WebP/PNG/JPG, e oferece codificação AVIF nativa em navegadores modernos (com fallback transparente para WebP). GIFs animados, HEIC em desktop Windows e TIFFs multipágina são detectados com avisos claros em vez de degradação silenciosa.',
          ],
        },
      ],
      table: {
        caption: 'Matriz de decisão de formatos',
        headers: ['Formato', 'Compressão', 'Transparência', 'Melhor caso de uso'],
        rows: [
          ['JPG / JPEG', 'Com perda', 'Não', 'Fotos, cadastros e anexos de e-mail'],
          ['PNG', 'Sem perda', 'Sim', 'Logotipos, capturas com texto e recortes'],
          ['WebP', 'Com e sem perda', 'Sim', 'Sites, Core Web Vitals e e-commerce'],
          ['AVIF', 'Com e sem perda', 'Sim', 'Fotografia web avançada e banners leves'],
          ['SVG', 'Vetor XML', 'Sim', 'Logotipos, ícones de UI e diagramas escaláveis'],
        ],
      },
      relatedLabels: ['Compressor JPG', 'Compressor PNG', 'Compressor WebP', 'Otimizador SVG'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'Como escolher a qualidade da imagem sem perder nitidez',
      metaDescription:
        'Guia prático para definir qualidade JPG e WebP, evitar recomprimir arquivos e atingir tamanhos em KB com nitidez.',
      category: 'Otimização',
      readTime: '6 min de leitura',
      directAnswer:
        'Comece entre 78% e 85% de qualidade para JPG ou WebP, redimensione fotos acima de 4000 px para a largura real de exibição e confira texturas no comparador Antes/Depois.',
      sections: [
        {
          heading: 'Retorno decrescente entre 95% e 100%',
          paragraphs: [
            'Exportar em 95%–100% costuma dobrar ou triplicar o tamanho em comparação a 82% sem ganho visual perceptível na tela.',
            'Em 82%, tons de pele, bordas e texturas continuam nítidos economizando mais da metade dos bytes.',
          ],
        },
        {
          heading: 'Redimensionar vence a qualidade extrema',
          paragraphs: [
            'Para colocar uma foto 4000×3000 px abaixo de 50 KB, ajustar para ~800×600 px permite manter ~75% de qualidade sem blocos visíveis.',
          ],
          bullets: [
            'Evite recomprimir várias vezes um JPG já reduzido; parta sempre do original.',
            'Confira detalhes finos no controle deslizante Antes/Depois.',
            'Use WebP quando o destino permitir economia adicional de 25%–35%.',
          ],
        },
      ],
      table: {
        caption: 'Faixas de qualidade recomendadas',
        headers: ['Qualidade', 'Resultado visual', 'Economia típica', 'Uso ideal'],
        rows: [
          ['88% – 92%', 'Praticamente idêntico ao original', '30% – 45%', 'Portfólios de fotografia'],
          ['78% – 85%', 'Alta nitidez no dia a dia', '55% – 75%', 'Sites, e-commerce e entregas'],
          ['68% – 76%', 'Ideal para limites rígidos de KB', '75% – 85%', 'Portais de 50–100 KB e e-mail'],
        ],
      },
      faqsHeading: 'Perguntas sobre qualidade de compressão',
      faqs: [
        {
          q: 'Qual é a melhor porcentagem JPG sem perda visível?',
          a: 'Entre 78% e 84% as fotos parecem idênticas ao arquivo de 95% na visualização normal em tela.',
        },
        {
          q: 'Salvar um JPG ruim em 100% restaura os detalhes?',
          a: 'Não. Artefatos com perda são irreversíveis; sempre comprima a partir do arquivo mestre original.',
        },
        {
          q: 'Quando desativar a redução automática de dimensões?',
          a: 'Desative se um portal exigir exatamente a largura e altura originais em pixels.',
        },
      ],
      relatedLabels: ['Comprimir para 50 KB', 'Comprimir para 100 KB', 'Redimensionador de imagens', 'Calculadora de taxa'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Como comprimir imagens no Windows, Mac, iPhone e Android',
      metaDescription:
        'Passos práticos para reduzir imagens no computador e celular e quando um compressor por meta em KB no navegador é mais rápido.',
      category: 'Dispositivos',
      readTime: '6 min de leitura',
      directAnswer:
        'Apps nativos redimensionam ou ajustam qualidade de modo aproximado, mas não miram um limite exato como 50 KB ou 100 KB. O ImageCompressPlus roda igual no navegador de qualquer aparelho.',
      sections: [
        {
          heading: 'No Windows 10/11 e macOS',
          paragraphs: [
            'Em vez de estimar manualmente no Fotos ou Preview, digite o limite exato em KB no navegador e obtenha o arquivo pronto ou baixe pastas inteiras em ZIP.',
          ],
        },
        {
          heading: 'No iPhone (iOS) e Android',
          paragraphs: [
            'Selecione fotos direto do Safari ou Chrome sem instalar aplicativos; inclusive capturas HEIC do iPhone são convertidas no seletor do sistema e processadas localmente.',
          ],
          bullets: [
            'Funciona sem instalação no Windows, Mac, Linux, iOS e Android.',
            'Documentos e fotos pessoais nunca saem da memória do dispositivo.',
            'Suporte a metas individuais por arquivo dentro da fila.',
          ],
        },
      ],
      table: {
        caption: 'Ferramentas nativas vs. Compressor no navegador',
        headers: ['Recurso', 'Fotos / Preview', 'ImageCompressPlus'],
        rows: [
          ['Meta exata em KB (50 KB / 100 KB)', 'Tentativa e erro manual', 'Busca automática precisa'],
          ['Pastas e ZIP em lote', 'Limitado', 'ZIP local em um clique'],
          ['Saída WebP / AVIF', 'Limitada', 'Nativa no navegador'],
        ],
      },
      faqsHeading: 'Dúvidas sobre dispositivos',
      faqs: [
        {
          q: 'Posso comprimir fotos HEIC do iPhone pelo Safari?',
          a: 'Sim. Ao escolher fotos da galeria no Safari do iOS, o navegador fornece os dados prontos para comprimir em JPG, PNG ou WebP.',
        },
        {
          q: 'Funciona em Chromebook e Linux?',
          a: 'Sim, qualquer navegador moderno com Canvas e Web Workers executa toda a ferramenta.',
        },
        {
          q: 'Onde os arquivos comprimidos são salvos?',
          a: 'Diretamente na pasta de Downloads do seu aparelho, sem passar por servidores.',
        },
      ],
      relatedLabels: ['Guia iPhone e Android', 'Guia Windows e Mac', 'Privacidade no navegador'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'Como comprimir várias imagens de uma vez (fluxo em lote)',
      metaDescription:
        'Aprenda a comprimir dezenas de arquivos JPG, PNG e WebP no navegador com metas individuais por imagem e exportação ZIP.',
      category: 'Fluxos',
      readTime: '5 min de leitura',
      directAnswer:
        'Arraste várias imagens ou uma pasta inteira para o ImageCompressPlus, escolha um limite global ou por arquivo, execute via Web Workers e baixe tudo em um único ZIP local.',
      sections: [
        {
          heading: 'Meta única vs. metas individuais',
          paragraphs: [
            'Combine documentos diferentes na mesma fila — por exemplo, 20 KB para assinatura e 200 KB para comprovante — antes de iniciar o lote.',
          ],
        },
        {
          heading: 'Web Workers em segundo plano',
          paragraphs: [
            'O sistema processa duas imagens por vez e libera a memória temporária após cada arquivo, mantendo o navegador rápido mesmo em lotes de 20 a 50 fotos.',
          ],
          bullets: [
            'Progresso individual e botão para cancelar a qualquer momento.',
            'Resumo total de bytes economizados.',
            'ZIP gerado localmente preservando subpastas.',
          ],
        },
      ],
      table: {
        caption: 'Estratégias para processamento em lote',
        headers: ['Cenário', 'Modo indicado', 'Alvo', 'Formato'],
        rows: [
          ['Catálogo de loja virtual', 'Otimizar para web', '100–150 KB padrão', 'WebP ou JPG'],
          ['Editais e portais de visto', 'Tamanho alvo (≤)', 'Alvo individual por arquivo', 'JPG / JPEG'],
          ['Backup de câmera', 'Controle de qualidade (82%)', 'Sem limite rígido', 'Original'],
        ],
      },
      faqsHeading: 'Perguntas sobre compressão em lote',
      faqs: [
        {
          q: 'Quantas imagens posso comprimir de uma vez?',
          a: 'Não há limite diário de servidor; os Web Workers processam dezenas de arquivos de até 50 MB de forma estável.',
        },
        {
          q: 'Posso definir tamanhos diferentes na mesma fila?',
          a: 'Sim, basta clicar em Definir alvo individual em qualquer item da fila.',
        },
        {
          q: 'O pacote ZIP é criado sem upload?',
          a: 'Sim, 100% montado na memória do navegador.',
        },
      ],
      relatedLabels: ['Abrir compressor em massa', 'Otimizar fotos de produtos', 'Guia para portais'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'Como reduzir o tamanho de arquivos PNG e WebP com eficiência',
      metaDescription:
        'Entenda por que arquivos PNG ficam pesados e como reduzir assets PNG transparentes e WebP para sites e aplicativos.',
      category: 'Técnico',
      readTime: '6 min de leitura',
      directAnswer:
        'Para diminuir PNG mantendo transparência, aplique quantização de paleta e ajuste dimensões excedentes. Para fotos com transparência, converter PNG em WebP reduz 60%–85% do peso.',
      sections: [
        {
          heading: 'Otimização segura de PNG transparente',
          paragraphs: [
            'Reduzir cores redundantes com dithering sutil diminui o tamanho DEFLATE preservando bordas nítidas em ícones e interfaces.',
          ],
        },
        {
          heading: 'Quando manter PNG ou mudar para WebP',
          paragraphs: [
            'Mantenha PNG para sistemas legados que exigem `.png`. Adote WebP em sites modernos, WordPress e Shopify para acelerar o LCP.',
          ],
          bullets: [
            'Redimensione capturas acima de 2000 px antes de publicar.',
            'Para ícones vetoriais, prefira SVG minificado.',
            'Confira sombras suaves no comparador Antes/Depois.',
          ],
        },
      ],
      table: {
        caption: 'Métodos de redução PNG e WebP',
        headers: ['Técnica', 'Formato', 'Economia típica', 'Transparência'],
        rows: [
          ['Otimização de paleta PNG', '.png', '35% – 65%', 'Sim'],
          ['Redimensionamento PNG', '.png', '40% – 85%', 'Sim'],
          ['PNG → WebP (80%–84%)', '.webp', '60% – 85%', 'Sim'],
        ],
      },
      faqsHeading: 'Dúvidas sobre PNG e WebP',
      faqs: [
        {
          q: 'Por que o PNG quase não diminui sem otimizar paleta?',
          a: 'Porque PNG padrão é sem perdas. Ative a otimização de paleta, diminua dimensões ou converta para WebP.',
        },
        {
          q: 'Converter PNG para WebP mantém o fundo transparente?',
          a: 'Sim, o formato WebP preserva totalmente o canal alfa.',
        },
        {
          q: 'Todos os navegadores modernos abrem WebP?',
          a: 'Sim: Chrome, Safari, Firefox, Edge, iOS e Android exibem WebP nativamente.',
        },
      ],
      relatedLabels: ['Abrir compressor PNG', 'Abrir compressor WebP', 'Otimizador SVG'],
    },
  },
  fr: {
    'what-is-image-compression': {
      title: "Qu'est-ce que la compression d'image et comment fonctionne-t-elle ?",
      metaDescription:
        'Comprenez la compression avec ou sans perte, la réduction du poids en Ko/Mo et comment préserver la netteté visuelle.',
      category: 'Fondamentaux',
      readTime: '5 min de lecture',
      directAnswer:
        "La compression d'image encode les données visuelles avec moins d'octets en supprimant les motifs de pixels redondants (sans perte) ou les micro-détails imperceptibles (avec perte), accélérant l'affichage web.",
      sections: [
        {
          heading: 'Comment la compression réduit le poids',
          paragraphs: [
            'Un bitmap brut stocke les canaux RVB de chaque pixel : 12 millions de pixels représentent environ 36 Mo non compressés.',
            "Les encodeurs regroupent les couleurs répétitives et suppriment les métadonnées EXIF lourdes comme les coordonnées GPS ou les vignettes intégrées.",
          ],
        },
        {
          heading: 'Compression avec perte vs sans perte',
          paragraphs: ['Chaque méthode répond à un besoin précis :'],
          bullets: [
            'Sans perte (PNG, WebP sans perte, optimisation XML SVG) : restitue chaque pixel ou tracé à l’identique. Idéal pour logos, captures et schémas.',
            'Avec perte (JPG/JPEG, WebP, AVIF) : réduit le poids des photos de 60 % à 90 % en écartant les hautes fréquences peu visibles.',
          ],
        },
        {
          heading: 'Compression vs Redimensionnement vs Conversion',
          paragraphs: [
            'La compression optimise l’encodage en gardant la largeur et la hauteur en pixels intactes. Le redimensionnement modifie les dimensions (par ex. 4000×3000 px vers 1200×900 px). La conversion change de codec (ex. PNG vers WebP ou AVIF).',
            'Pour respecter des plafonds stricts de 50 Ko ou 100 Ko, associer un redimensionnement modéré à un ajustement intelligent de qualité conserve une bien meilleure netteté.',
          ],
        },
      ],
      table: {
        caption: 'Comparatif avec perte vs sans perte',
        headers: ['Critère', 'Avec perte (JPG, WebP, AVIF)', 'Sans perte (PNG, SVG, WebP sans perte)'],
        rows: [
          ['Réduction typique', '60 % – 92 % sur photos', '10 % – 55 % (plus avec palette)'],
          ['Fidélité des pixels', 'Proximité perceptuelle', '100 % exacte par pixel/vecteur'],
          ['Sujet idéal', 'Photos, portraits, dégradés', 'Logos, captures avec texte net'],
          ['Transparence', 'Oui (WebP/AVIF) · Non (JPG)', 'Oui (canal alpha complet / SVG)'],
        ],
      },
      relatedLabels: ['Ouvrir le compresseur', 'Lire : JPG vs PNG vs WebP', 'Préserver la qualité'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG vs PNG vs WebP : quel format image choisir ?',
      metaDescription:
        'Comparez JPG, PNG, WebP, AVIF et SVG : poids, transparence, qualité et usages recommandés pour sites web et démarches.',
      category: 'Formats',
      readTime: '6 min de lecture',
      directAnswer:
        'Choisissez WebP (ou AVIF) pour la performance web et la transparence légère, JPG pour les photos et formulaires stricts, PNG pour les captures sans perte et SVG pour des logos vectoriels infiniment nets.',
      sections: [
        {
          heading: 'Pourquoi un PNG est-il plus lourd qu’un JPG ?',
          paragraphs: [
            'Une photo contient du bruit capteur continu qu’un encodage sans perte comme le PNG doit mémoriser intégralement, produisant des fichiers 4× à 10× plus volumineux qu’un JPG propre.',
            'À l’inverse, un logo à peu de couleurs se compresse très efficacement en PNG tout en gardant des contours nets autour du texte.',
          ],
        },
        {
          heading: 'Quel format génère le fichier le plus léger ?',
          paragraphs: [
            'WebP produit des fichiers 25 % à 35 % plus légers que JPG à qualité équivalente et 60 % à 80 % plus légers qu’un PNG photo, tout en gérant la transparence. AVIF réduit encore les photographies de 20 %–30 % sur les navigateurs compatibles.',
          ],
        },
        {
          heading: 'Autres formats (SVG, AVIF, BMP, GIF, HEIC, TIFF)',
          paragraphs: [
            'ImageCompressPlus minifie les fichiers vectoriels SVG localement sans rastériser, convertit les BMP bruts et GIF statiques mono-image en WebP/PNG/JPG, et encode en AVIF natif (avec repli WebP transparent). Les GIF animés multi-images, HEIC sous Windows et TIFF multipages sont détectés avec explication claire.',
          ],
        },
      ],
      table: {
        caption: 'Matrice de choix de format',
        headers: ['Format', 'Compression', 'Transparence', 'Meilleur usage'],
        rows: [
          ['JPG / JPEG', 'Avec perte', 'Non', 'Photos, portails administratifs, e-mails'],
          ['PNG', 'Sans perte', 'Oui', 'Logos, captures UI, détourages nets'],
          ['WebP', 'Avec et sans perte', 'Oui', 'Sites web, Core Web Vitals, e-commerce'],
          ['AVIF', 'Avec et sans perte', 'Oui', 'Photographie web nouvelle génération & bannières'],
          ['SVG', 'Vecteur XML', 'Oui', 'Logos d’entreprise, icônes UI, schémas'],
        ],
      },
      relatedLabels: ['Compresseur JPG', 'Compresseur PNG', 'Compresseur WebP', 'Optimiseur SVG'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'Comment régler la qualité sans dégrader le rendu visuel',
      metaDescription:
        'Méthode pratique pour choisir le bon pourcentage JPG/WebP, éviter les ré-enregistrements et atteindre une taille cible en Ko.',
      category: 'Optimisation',
      readTime: '6 min de lecture',
      directAnswer:
        'Démarrez entre 78 % et 85 % en JPG ou WebP, redimensionnez les photos de plus de 4000 px à la largeur affichée et contrôlez les détails au curseur Avant/Après.',
      sections: [
        {
          heading: 'Le coût inutile du 95 %–100 %',
          paragraphs: [
            'Exporter à 95 %–100 % double ou triple souvent le poids par rapport à 82 % sans gain visible à l’écran.',
          ],
        },
        {
          heading: 'Pourquoi le redimensionnement évite les blocs',
          paragraphs: [
            'Passer une photo 4000×3000 px vers ~800×600 px avant encodage à 75 % permet d’atteindre 50 Ko avec une excellente netteté.',
          ],
          bullets: [
            'Compressez toujours depuis l’original haute résolution, jamais depuis une miniature déjà compressée.',
            'Vérifiez les textes et ciels dégradés dans l’aperçu Avant/Après.',
            'Préférez WebP pour économiser 25 %–35 % supplémentaires sur le web.',
          ],
        },
      ],
      table: {
        caption: 'Niveaux de qualité recommandés',
        headers: ['Qualité', 'Rendu visuel', 'Gain estimé', 'Usage recommandé'],
        rows: [
          ['88 % – 92 %', 'Quasi identique à l’original', '30 % – 45 %', 'Portfolios photo et impression'],
          ['78 % – 85 %', 'Netteté optimale (idéal web)', '55 % – 75 %', 'Bannières, boutiques en ligne'],
          ['68 % – 76 %', 'Léger gain pour limites strictes', '75 % – 85 %', 'Formulaires 50–100 Ko et e-mail'],
        ],
      },
      faqsHeading: 'Questions fréquentes sur la qualité',
      faqs: [
        {
          q: 'Quel pourcentage JPG choisir sans perte visible ?',
          a: 'Entre 78 % et 84 %, le rendu reste indiscernable du 95 % à taille d’affichage normale tout en divisant le poids par plus de deux.',
        },
        {
          q: 'Ré-exporter un JPG flou à 100 % restaure-t-il les détails ?',
          a: 'Non. La compression avec perte est irréversible ; partez toujours de la photo source d’origine.',
        },
        {
          q: 'Quand désactiver la mise à l’échelle automatique ?',
          a: 'Décochez l’option si un site impose exactement une résolution en pixels précise.',
        },
      ],
      relatedLabels: ['Compresser à 50 Ko', 'Compresser à 100 Ko', 'Redimensionneur d’image', 'Calculateur de ratio'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Comment compresser des images sur Windows, Mac, iPhone et Android',
      metaDescription:
        'Méthodes simples sur ordinateur et smartphone pour réduire la taille des images à un poids exact en Ko sans installer de logiciel.',
      category: 'Appareils',
      readTime: '6 min de lecture',
      directAnswer:
        'Les outils natifs (Aperçu, Photos) estiment le poids sans cibler un plafond exact comme 50 Ko ou 100 Ko. Un compresseur local dans le navigateur fonctionne à l’identique sur tout appareil.',
      sections: [
        {
          heading: 'Sur Windows, Mac, iOS et Android',
          paragraphs: [
            'Ouvrez ImageCompressPlus dans Chrome, Edge ou Safari, saisissez votre limite en Ko (ou glissez un dossier complet) et téléchargez le résultat traité localement.',
            'Sur iPhone Safari, la sélection depuis Photos convertit automatiquement le flux HEIC pour une compression rapide vers JPG, PNG ou WebP.',
          ],
          bullets: [
            'Aucune installation ni création de compte requise.',
            'Interface identique sur ordinateur et mobile.',
            'Confidentialité totale en mémoire locale.',
          ],
        },
      ],
      table: {
        caption: 'Outils système vs. Compresseur navigateur',
        headers: ['Critère', 'Photos / Aperçu', 'ImageCompressPlus'],
        rows: [
          ['Cible exacte en Ko', 'Réglage manuel approximatif', 'Recherche itérative automatique'],
          ['Lot et export ZIP', 'Limité', 'ZIP local en un clic'],
          ['Export WebP / AVIF', 'Variable selon OS', 'Intégré au navigateur'],
        ],
      },
      faqsHeading: 'Questions multi-appareils',
      faqs: [
        {
          q: 'Puis-je compresser des photos HEIC d’iPhone dans Safari ?',
          a: 'Oui, iOS Safari fournit automatiquement les données image prêtes à être compressées en JPG ou WebP.',
        },
        {
          q: 'L’outil fonctionne-t-il sur Chromebook et Linux ?',
          a: 'Oui, tout navigateur moderne supportant Canvas et Web Workers exécute le compresseur.',
        },
        {
          q: 'Où sont enregistrées les images compressées ?',
          a: 'Directement dans votre dossier Téléchargements local via Blob.',
        },
      ],
      relatedLabels: ['Guide iPhone & Android', 'Guide Windows & Mac', 'Confidentialité locale'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'Comment compresser plusieurs images en une fois (lot ZIP)',
      metaDescription:
        'Traitez des dizaines de photos JPG, PNG et WebP localement avec cibles en Ko individuelles et export ZIP.',
      category: 'Productivité',
      readTime: '5 min de lecture',
      directAnswer:
        'Déposez plusieurs images ou un dossier complet dans la file, choisissez une cible globale ou par fichier, lancez les Web Workers puis téléchargez une archive ZIP générée localement.',
      sections: [
        {
          heading: 'Cible commune ou limites par document',
          paragraphs: [
            'Attribuez 20 Ko à une signature et 200 Ko à une pièce justificative au sein du même lot avant compression.',
            'Le moteur traite deux fichiers en parallèle dans des Web Workers et libère la mémoire immédiatement pour garder le navigateur fluide.',
          ],
          bullets: [
            'Suivi individuel et bouton d’annulation en cours de lot.',
            'Bilan cumulé des Mo économisés.',
            'ZIP local préservant l’arborescence des dossiers.',
          ],
        },
      ],
      table: {
        caption: 'Scénarios de traitement par lot',
        headers: ['Besoin', 'Mode conseillé', 'Cible', 'Format'],
        rows: [
          ['Catalogue e-commerce', 'Optimiser pour le web', '100–150 Ko partagé', 'WebP ou JPG'],
          ['Dossier administratif', 'Taille cible (≤)', 'Cible par fichier', 'JPG / JPEG'],
          ['Archivage photo', 'Contrôle qualité (82 %)', 'Sans plafond Ko strict', 'Original'],
        ],
      },
      faqsHeading: 'Questions sur le mode par lot',
      faqs: [
        {
          q: 'Combien d’images puis-je traiter ensemble ?',
          a: 'Aucune limite serveur : le traitement deux par deux gère facilement des dizaines d’images jusqu’à 50 Mo chacune.',
        },
        {
          q: 'Puis-je fixer une taille différente par photo ?',
          a: 'Oui, cliquez sur Cible individuelle sur chaque ligne de la file.',
        },
        {
          q: 'Le ZIP est-il créé localement ?',
          a: 'Oui, l’archive ZIP est générée directement dans la RAM de votre navigateur.',
        },
      ],
      relatedLabels: ['Compresseur en masse', 'Optimiser fiches produits', 'Guide portails'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'Comment réduire efficacement le poids des fichiers PNG et WebP',
      metaDescription:
        'Pourquoi certains PNG restent volumineux et comment alléger vos ressources PNG transparentes et WebP pour le web.',
      category: 'Technique',
      readTime: '6 min de lecture',
      directAnswer:
        'Pour alléger un PNG transparent, appliquez une quantification de palette et réduisez les pixels superflus. Pour une photo avec transparence, WebP économise 60 % à 85 %.',
      sections: [
        {
          heading: 'Optimisation PNG sans perte et bascule WebP',
          paragraphs: [
            'La quantification de palette réduit les couleurs superflues tout en gardant des bords nets. Conservez le PNG pour les portails anciens ou captures très fines ; privilégiez WebP à 78 %–84 % sur tout site web moderne.',
          ],
          bullets: [
            'Ne publiez pas de grandes captures photo en PNG non redimensionné.',
            'Utilisez SVG pour les logos vectoriels simples.',
            'Vérifiez les ombres semi-transparentes dans la vue Avant/Après.',
          ],
        },
      ],
      table: {
        caption: 'Comparatif des gains PNG et WebP',
        headers: ['Méthode', 'Format', 'Gain typique', 'Transparence'],
        rows: [
          ['Optimisation palette PNG', '.png', '35 % – 65 %', 'Oui'],
          ['Redimensionnement PNG', '.png', '40 % – 85 %', 'Oui'],
          ['PNG → WebP (80 %–84 %)', '.webp', '60 % – 85 %', 'Oui'],
        ],
      },
      faqsHeading: 'Questions PNG et WebP',
      faqs: [
        {
          q: 'Pourquoi un PNG reste-t-il lourd sans palette optimisée ?',
          a: 'Le PNG standard étant sans perte, il garde chaque variation de pixel. Activez la palette PNG, réduisez les dimensions ou convertissez en WebP.',
        },
        {
          q: 'La conversion PNG vers WebP garde-t-elle la transparence ?',
          a: 'Oui, WebP prend en charge le canal alpha complet.',
        },
        {
          q: 'WebP fonctionne-t-il sur tous les navigateurs récents ?',
          a: 'Oui : Chrome, Safari, Firefox, Edge, iOS et Android le gèrent nativement.',
        },
      ],
      relatedLabels: ['Compresseur PNG', 'Compresseur WebP', 'Optimiseur SVG'],
    },
  },
  de: {
    'what-is-image-compression': {
      title: 'Was ist Bildkomprimierung und wie funktioniert sie?',
      metaDescription:
        'Verstehen Sie verlustbehaftete vs. verlustfreie Bildkomprimierung und wie Sie Dateigröße und Bildschärfe optimal ausbalancieren.',
      category: 'Grundlagen',
      readTime: '5 Min. Lesezeit',
      directAnswer:
        'Bildkomprimierung speichert Bilddaten mit weniger Bytes, indem redundante Pixelmuster (verlustfrei) oder für das Auge kaum sichtbare Details (verlustbehaftet) entfernt werden.',
      sections: [
        {
          heading: 'Wie Komprimierung Dateigröße spart',
          paragraphs: [
            'Unkomprimierte 12-Megapixel-Bilder belegen rund 36 MB Rohdaten. Encoder fassen ähnliche Farbbereiche zusammen, trennen Helligkeit von feinen Farbübergängen und entfernen unnötige EXIF-Metadaten wie GPS-Koordinaten.',
          ],
        },
        {
          heading: 'Verlustbehaftet vs. verlustfrei',
          paragraphs: ['Beide Verfahren haben klare Stärken:'],
          bullets: [
            'Verlustfrei (PNG, WebP Lossless, SVG-XML-Optimierung): stellt jedes Pixel oder jeden Vektorpfad exakt wieder her – ideal für Logos, UI-Screenshots und Diagramme.',
            'Verlustbehaftet (JPG/JPEG, WebP Lossy, AVIF): reduziert Fotos um 60 %–90 % bei nahezu identischer Wahrnehmung.',
          ],
        },
        {
          heading: 'Komprimierung vs. Skalierung vs. Formatwechsel',
          paragraphs: [
            'Komprimierung verbessert die Kodierung bei unveränderter Pixelbreite und -höhe. Skalierung reduziert die Pixelzahl (z. B. von 4000×3000 px auf 1200×900 px). Formatkonvertierung wechselt den Codec (z. B. PNG zu WebP oder AVIF).',
            'Für strenge Limits wie 50 KB oder 100 KB liefert moderates Skalieren plus gezielte Qualitätsanpassung sichtbar schärfere Ergebnisse als reine Extremkomprimierung.',
          ],
        },
      ],
      table: {
        caption: 'Vergleich: Verlustbehaftete vs. verlustfreie Komprimierung',
        headers: ['Merkmal', 'Verlustbehaftet (JPG, WebP, AVIF)', 'Verlustfrei (PNG, SVG, WebP Lossless)'],
        rows: [
          ['Typische Einsparung', '60 % – 92 % bei Fotos', '10 % – 55 % (höher mit Palette)'],
          ['Pixeltreue', 'Visuell nahezu identisch', '100 % exakt (Pixel/Vektor)'],
          ['Ideal für', 'Fotos, Porträts, Verläufe', 'Logos, Text-Screenshots, Grafiken'],
          ['Transparenz', 'WebP & AVIF ja · JPG nein', 'Ja (voller Alphakanal / SVG)'],
        ],
      },
      relatedLabels: ['Bildkompressor öffnen', 'JPG vs PNG vs WebP lesen', 'Qualität erhalten'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG vs. PNG vs. WebP: Welches Bildformat ist das richtige?',
      metaDescription:
        'Vergleich von JPG, PNG, WebP, AVIF und SVG bei Dateigröße, Transparenz, Qualität und Einsatzbereichen im Web.',
      category: 'Formate',
      readTime: '6 Min. Lesezeit',
      directAnswer:
        'Nutzen Sie WebP (oder AVIF) für schnelle Websites und leichte Transparenz, JPG für Fotos und Bewerbungsportale, PNG für verlustfreie Screenshots und SVG für gestochen scharfe Logos.',
      sections: [
        {
          heading: 'Warum ist PNG größer als JPG?',
          paragraphs: [
            'Fotos enthalten kontinuierliche Farbverläufe und Sensorrauschen, die PNG verlustfrei exakt speichern muss – oft 4× bis 10× größer als JPG.',
            'Ein Logo mit wenigen flachen Farben dagegen komprimiert in PNG sehr kompakt und hält Textkanten ohne Kompressionsartefakte sauber.',
          ],
        },
        {
          heading: 'Welches Format erzeugt die kleinste Datei?',
          paragraphs: [
            'Unter den breit unterstützten Webformaten spart WebP meist 25 %–35 % gegenüber JPG und 60 %–80 % gegenüber Foto-PNGs bei voller Transparenz. AVIF reduziert Fotos bei passender Plattform oft um weitere 20 %–30 %.',
          ],
        },
        {
          heading: 'Weitere Formate (SVG, AVIF, BMP, GIF, HEIC, TIFF)',
          paragraphs: [
            'ImageCompressPlus optimiert SVG-Vektorgrafiken lokal ohne Rasterung, konvertiert unkomprimierte BMPs sowie statische Einzelbild-GIFs sauber nach WebP/PNG/JPG und bietet native AVIF-Kodierung im Browser (mit transparentem WebP-Fallback). Animierte GIFs, HEIC unter Windows und mehrseitige TIFFs werden transparent erkannt und erklärt.',
          ],
        },
      ],
      table: {
        caption: 'Format-Entscheidungsmatrix',
        headers: ['Format', 'Komprimierung', 'Transparenz', 'Empfohlener Einsatz'],
        rows: [
          ['JPG / JPEG', 'Verlustbehaftet', 'Nein', 'Fotos, Online-Portale, E-Mail-Anhänge'],
          ['PNG', 'Verlustfrei', 'Ja', 'Logos, Screenshots mit Text, Freisteller'],
          ['WebP', 'Beides', 'Ja', 'Websites, Core Web Vitals, Online-Shops'],
          ['AVIF', 'Beides', 'Ja', 'Moderne Webfotografie & leichte Hero-Motive'],
          ['SVG', 'Vektor-XML', 'Ja', 'Firmenlogos, UI-Icons, skalierbare Diagramme'],
        ],
      },
      relatedLabels: ['JPG-Kompressor', 'PNG-Kompressor', 'WebP-Kompressor', 'SVG-Optimierer'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'Bildqualität richtig wählen ohne Schärfeverlust',
      metaDescription:
        'Praxisleitfaden für JPG- und WebP-Qualitätsstufen, Vermeidung von Mehrfachspeicherungen und exakte KB-Grenzen.',
      category: 'Optimierung',
      readTime: '6 Min. Lesezeit',
      directAnswer:
        'Starten Sie bei 78 %–85 % Qualität für JPG oder WebP, skalieren Sie riesige 4000-px-Fotos vorab herunter und prüfen Sie Details im Vorher/Nachher-Vergleich.',
      sections: [
        {
          heading: 'Warum Dimensionen wichtiger sind als Extremkomprimierung',
          paragraphs: [
            'Ein 4000×3000-px-Foto auf 50 KB zu zwingen erzeugt Artefakte. Bei ~800×600 px bleibt die Datei bei ~75 % Qualität gestochen scharf.',
            'Die Option zur schrittweisen Skalierung greift erst dann, wenn das Qualitätsminimum allein das KB-Limit nicht erreicht.',
          ],
        },
        {
          heading: 'Mehrfache verlustbehaftete Speicherung vermeiden',
          paragraphs: [
            'Komprimieren Sie immer direkt aus dem hochauflösenden Original, da jedes erneute JPG-Speichern leichte Blockartefakte addiert.',
          ],
          bullets: [
            'Prüfen Sie feine Texte und Hauttöne im Vorher/Nachher-Schieberegler.',
            'Nutzen Sie WebP für 25 %–35 % kleinere Dateien bei Web-Projekten.',
            'Behalten Sie ein Original-Backup vor dem Überschreiben.',
          ],
        },
      ],
      table: {
        caption: 'Empfohlene Qualitätsstufen nach Einsatzzweck',
        headers: ['Qualität', 'Visueller Eindruck', 'Ersparnis', 'Einsatzbereich'],
        rows: [
          ['88 % – 92 %', 'Nahezu identisch zum Original', '30 % – 45 %', 'Fotoportfolios und Druckvorschau'],
          ['78 % – 85 %', 'Optimaler Schärfe-Kompromiss', '55 % – 75 %', 'Websites, Shops und E-Mail'],
          ['68 % – 76 %', 'Schlank für strenge Portale', '75 % – 85 %', '50–100 KB Upload-Formulare'],
        ],
      },
      faqsHeading: 'Häufige Fragen zur Bildqualität',
      faqs: [
        {
          q: 'Welche JPG-Qualität bietet die beste Balance?',
          a: 'Zwischen 78 % und 84 % wirken Fotos bei normalem Bildschirmabstand praktisch identisch zu 95 %, sparen aber über die Hälfte an Bytes.',
        },
        {
          q: 'Bringt das Hochsetzen auf 100 % verlorene Details zurück?',
          a: 'Nein, verworfene Daten kehren nicht zurück. Starten Sie stets vom Originalbild.',
        },
        {
          q: 'Wann sollte ich automatische Skalierung deaktivieren?',
          a: 'Wenn ein Portal exakte Pixelmaße (z. B. 1200×630 px) zwingend vorschreibt.',
        },
      ],
      relatedLabels: ['Auf 50 KB komprimieren', 'Auf 100 KB komprimieren', 'Bildgröße ändern', 'Verhältnis-Rechner'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Bilder auf Windows, Mac, iPhone und Android komprimieren',
      metaDescription:
        'So verkleinern Sie Bilder auf Desktop und Smartphone – und wann ein Browser-Tool mit exaktem KB-Ziel schneller ist.',
      category: 'Geräte',
      readTime: '6 Min. Lesezeit',
      directAnswer:
        'System-Apps bieten selten exakte KB-Limits wie 50 KB oder 100 KB. Im Browser arbeitet ImageCompressPlus auf jedem Betriebssystem ohne Installation.',
      sections: [
        {
          heading: 'Desktop und Smartphone ohne Upload',
          paragraphs: [
            'Wählen Sie Fotos direkt in Chrome, Edge oder Safari aus oder ziehen Sie ganze Ordner ins Fenster; die gesamte Berechnung bleibt lokal auf Ihrem Gerät.',
            'Auf dem iPhone wandelt Safari HEIC-Auswahlen aus der Mediathek automatisch in browserfertige Bilddaten um.',
          ],
          bullets: [
            'Keine App-Installation auf Windows, macOS, Linux, iOS oder Android nötig.',
            'Sensible Ausweise und Signaturen verlassen nie das eigene Gerät.',
            'Individuelle KB-Limits pro Datei möglich.',
          ],
        },
      ],
      table: {
        caption: 'System-Tools vs. Browser-Kompressor',
        headers: ['Funktion', 'Fotos / Vorschau', 'ImageCompressPlus'],
        rows: [
          ['Exaktes KB-Limit', 'Manuelles Schätzen', 'Automatische Zielsuche'],
          ['Ordner & ZIP-Export', 'Manuell je Datei', 'Lokales ZIP mit einem Klick'],
          ['WebP & AVIF', 'Eingeschränkt', 'Direkt im Browser'],
        ],
      },
      faqsHeading: 'Fragen zur Nutzung auf Geräten',
      faqs: [
        {
          q: 'Kann ich iPhone-HEIC-Fotos direkt in Safari komprimieren?',
          a: 'Ja, bei Auswahl über die Fotos-Mediathek liefert Safari die Bilddaten direkt zur KB-Komprimierung.',
        },
        {
          q: 'Funktioniert das Tool auf Chromebook und Linux?',
          a: 'Ja, jeder aktuelle Browser mit Canvas- und Web-Worker-Unterstützung läuft lokal.',
        },
        {
          q: 'Wo landen die fertigen Dateien?',
          a: 'Direkt als lokaler Blob-Download in Ihrem Downloads-Ordner.',
        },
      ],
      relatedLabels: ['iPhone & Android Anleitung', 'Windows & Mac Anleitung', 'Lokaler Datenschutz'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'Mehrere Bilder gleichzeitig komprimieren (Stapelverarbeitung)',
      metaDescription:
        'Dutzende JPG-, PNG- und WebP-Dateien lokal mit individuellen KB-Zielen komprimieren und als ZIP laden.',
      category: 'Workflows',
      readTime: '5 Min. Lesezeit',
      directAnswer:
        'Ziehen Sie mehrere Dateien oder einen ganzen Ordner in die Warteschlange, legen Sie ein globales oder individuelles KB-Limit fest und laden Sie alles gesammelt als lokales ZIP herunter.',
      sections: [
        {
          heading: 'Web Worker für flüssige Stapelverarbeitung',
          paragraphs: [
            'Zwei Dateien laufen parallel im Hintergrund-Worker; temporärer Speicher wird nach jedem Bild sofort freigegeben, sodass auch große Produktserien stabil bleiben.',
          ],
          bullets: [
            'Einzelnes KB-Ziel pro Zeile für gemischte Bewerbungsunterlagen.',
            'Gesamtübersicht aller gesparten Megabyte und Prozentwerte.',
            'ZIP-Archiv lokal ohne Serverübertragung erzeugt.',
          ],
        },
      ],
      table: {
        caption: 'Stapel-Workflows im Überblick',
        headers: ['Szenario', 'Modus', 'Ziel', 'Format'],
        rows: [
          ['Online-Shop-Produktbilder', 'Für Web optimieren', '100–150 KB einheitlich', 'WebP oder JPG'],
          ['Bewerbung & Behörden', 'Zielgröße (≤)', 'Individuell je Datei', 'JPG / JPEG'],
          ['Fotoarchiv verkleinern', 'Qualitätssteuerung (82 %)', 'Ohne festes KB-Limit', 'Original'],
        ],
      },
      faqsHeading: 'Fragen zur Stapelkomprimierung',
      faqs: [
        {
          q: 'Wie viele Bilder kann ich gleichzeitig verarbeiten?',
          a: 'Ohne Server-Limit laufen Dutzende Dateien bis je 50 MB flüssig über Hintergrund-Worker.',
        },
        {
          q: 'Sind unterschiedliche KB-Grenzen in einer Warteschlange möglich?',
          a: 'Ja, über Einzelziel setzen an jeder Dateizeile.',
        },
        {
          q: 'Werden Bilder für das ZIP hochgeladen?',
          a: 'Nein, das ZIP wird komplett im Browser-Arbeitsspeicher erstellt.',
        },
      ],
      relatedLabels: ['Stapel-Kompressor öffnen', 'Produktbilder optimieren', 'Portal-Dokumente'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'PNG- und WebP-Dateigrößen effektiv reduzieren',
      metaDescription:
        'Warum PNG-Dateien oft groß sind und wie Sie transparente PNG- und WebP-Assets für Websites schlank halten.',
      category: 'Technik',
      readTime: '6 Min. Lesezeit',
      directAnswer:
        'Reduzieren Sie PNGs über Palettenoptimierung und maßvolle Abmessungen; bei Fotos mit Transparenz spart ein Wechsel zu WebP meist 60 %–85 %.',
      sections: [
        {
          heading: 'Wann PNG behalten, wann WebP wählen?',
          paragraphs: [
            'Palettenquantisierung senkt die DEFLATE-Datenmenge bei Icons und Screenshots ohne Schärfeverlust. Behalten Sie PNG für ältere Upload-Portale; setzen Sie für moderne Websites konsequent auf WebP.',
          ],
          bullets: [
            'Skalieren Sie riesige PNG-Screenshots vor der Veröffentlichung herunter.',
            'Verwenden Sie SVG für Vektor-Logos.',
            'Kontrollieren Sie weiche Schatten im Vorher/Nachher-Vergleich.',
          ],
        },
      ],
      table: {
        caption: 'PNG- und WebP-Optimierung im Vergleich',
        headers: ['Methode', 'Format', 'Typische Ersparnis', 'Transparenz'],
        rows: [
          ['PNG-Farbpalette optimieren', '.png', '35 % – 65 %', 'Ja'],
          ['PNG-Abmessungen skalieren', '.png', '40 % – 85 %', 'Ja'],
          ['PNG → WebP (80 %–84 %)', '.webp', '60 % – 85 %', 'Ja'],
        ],
      },
      faqsHeading: 'Fragen zu PNG und WebP',
      faqs: [
        {
          q: 'Warum ändert sich die PNG-Größe ohne Palettenoption kaum?',
          a: 'Standard-PNG arbeitet verlustfrei. Aktivieren Sie die Palettenoptimierung, skalieren Sie Pixel oder wählen Sie WebP.',
        },
        {
          q: 'Bleibt die Transparenz beim Wechsel zu WebP erhalten?',
          a: 'Ja, WebP unterstützt den vollständigen Alphakanal.',
        },
        {
          q: 'Unterstützen alle modernen Browser WebP?',
          a: 'Ja, Chrome, Safari, Firefox, Edge, iOS und Android unterstützen WebP nativ.',
        },
      ],
      relatedLabels: ['PNG-Kompressor öffnen', 'WebP-Kompressor öffnen', 'SVG-Optimierer'],
    },
  },
  ja: {
    'what-is-image-compression': {
      title: '画像圧縮とは？仕組みと画質・容量のバランスを解説',
      metaDescription:
        '画像圧縮の基本原理、非可逆圧縮と可逆圧縮の違い、リサイズや形式変換との使い分けをわかりやすく解説します。',
      category: '基礎知識',
      readTime: '約5分',
      directAnswer:
        '画像圧縮とは、重複したピクセル表現の整理（可逆）や視覚的に気づきにくい高周波成分の削減（非可逆）によってバイト数を減らし、Web表示や送信を高速化する技術です。',
      sections: [
        {
          heading: '画像圧縮がファイルサイズを小さくする仕組み',
          paragraphs: [
            '1200万画素の未圧縮ビットマップは約36MBに達します。エンコーダーは隣接ピクセルの規則性をまとめ、明るさ情報と色差情報を分離し、GPS等の重いEXIFメタデータを省いて大幅に軽量化します。',
          ],
        },
        {
          heading: '非可逆圧縮（Lossy）と可逆圧縮（Lossless）の違い',
          paragraphs: ['用途に応じて2つの方式を使い分けます。'],
          bullets: [
            '可逆圧縮（PNG / 可逆WebP / SVG XML最適化）：ピクセルやベクター情報を100%復元可能。ロゴや文字入りスクリーンショットに最適。',
            '非可逆圧縮（JPG / 非可逆WebP / AVIF）：写真データを60%〜90%削減でき、Webや書類提出で広く使われます。',
          ],
        },
        {
          heading: '圧縮・リサイズ・形式変換の使い分け',
          paragraphs: [
            '圧縮は縦横ピクセル数を変えずに保存効率を高めます。リサイズはピクセル寸法そのもの（例：4000×3000px→1200×900px）を縮小します。形式変換はPNGからWebPやAVIFなど別コーデックへ切り替えます。',
            '50KBや100KBなどの厳しい上限では、適度なリサイズと画質調整を組み合わせる方が鮮明さを保てます。',
          ],
        },
      ],
      table: {
        caption: '非可逆圧縮と可逆圧縮の比較',
        headers: ['項目', '非可逆（JPG / WebP / AVIF）', '可逆（PNG / SVG / 可逆WebP）'],
        rows: [
          ['一般的な削減率', '写真で 60% – 92%', '10% – 55%（減色でさらに削減）'],
          ['画素の再現性', '視覚的近似', '100%完全一致（画素/ベクター）'],
          ['適した画像', '風景・人物写真・グラデーション', 'ロゴ・UI画面・図表'],
          ['透過対応', 'WebP/AVIFは可 · JPGは不可', '対応（アルファチャンネル / SVG）'],
        ],
      },
      relatedLabels: ['画像圧縮ツールを試す', 'JPG・PNG・WebP比較を読む', '高画質のまま圧縮'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG・PNG・WebPの違いと最適な画像形式の選び方',
      metaDescription:
        'JPG、PNG、WebP、AVIF、SVGのファイルサイズ・透過対応・画質特性を比較し、サイト制作や提出書類での最適な使い分けを解説します。',
      category: 'フォーマット',
      readTime: '約6分',
      directAnswer:
        'Web表示の高速化と軽量透過にはWebP（またはAVIF）、写真や各種申請フォーム提出にはJPG、文字くっきり画面にはPNG、拡大しても滲まないロゴにはSVGを選ぶのが最適です。',
      sections: [
        {
          heading: 'なぜPNGはJPGより大きくなりやすいのか',
          paragraphs: [
            '写真には細かな階調やセンサーノイズが含まれるため、完全一致を保つPNGではJPGの4〜10倍のサイズになることが一般的です。',
            '逆に色数の少ないロゴやイラストはPNGで効率よく圧縮でき、文字周りのブロックノイズも発生しません。',
          ],
        },
        {
          heading: '最もファイルが小さくなる形式はどれか',
          paragraphs: [
            '広く普及したWeb形式ではWebPがJPGより約25%〜35%小さく、写真PNGと比べても60%〜80%軽量で透過も維持できます。さらにAVIFは対応環境においてWeb写真をおよそ20%〜30%追加で削減できます。',
          ],
        },
        {
          heading: 'その他の形式（SVG・AVIF・BMP・GIF・HEIC・TIFF）',
          paragraphs: [
            'ImageCompressPlusはSVGベクターをラスタライズせずローカル最適化し、非圧縮BMPや静止1フレームGIFをWebP/PNG/JPGへ変換、さらにモダンブラウザのAVIFエンコード（透過WebPフォールバック付き）にも対応しています。アニメーションGIF・Windows環境のHEIC・複数ページTIFFは曖昧に劣化させず明確に案内します。',
          ],
        },
      ],
      table: {
        caption: '形式選定マトリクス',
        headers: ['形式', '圧縮方式', '透過', '主な推奨用途'],
        rows: [
          ['JPG / JPEG', '非可逆', '非対応', '写真、オンライン申請、メール添付'],
          ['PNG', '可逆', '対応', 'ロゴ、細かな文字入りスクショ、切り抜き'],
          ['WebP', '非可逆・可逆', '対応', 'Webサイト、Core Web Vitals、EC'],
          ['AVIF', '非可逆・可逆', '対応', '次世代Web写真・超軽量ヒーロー画像'],
          ['SVG', 'ベクターXML', '対応', '企業ロゴ、UIアイコン、拡大可能な図解'],
        ],
      },
      relatedLabels: ['JPG圧縮ツール', 'PNG圧縮ツール', 'WebP圧縮ツール', 'SVG最適化ツール'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: '画質を損なわない圧縮品質（%）の決め方',
      metaDescription:
        'JPG・WebPの品質スライダー目安と、ブロックノイズや再保存による劣化を避けて目標KBへ収める実践テクニックを解説します。',
      category: '最適化',
      readTime: '約6分',
      directAnswer:
        'JPGやWebPはまず品質78%〜85%を目安にし、4000px超の写真は表示サイズへ縮小したうえで比較スライダーで細部を確認するのが効果的です。',
      sections: [
        {
          heading: '95%〜100%の過剰品質を避ける理由',
          paragraphs: [
            '品質95%〜100%で書き出すと82%に比べて容量が2〜3倍になりますが、通常の画面表示では視覚差がほとんどありません。',
          ],
        },
        {
          heading: '極端な品質低下より解像度調整が有効な理由',
          paragraphs: [
            '4000×3000pxのまま品質10%で50KBにすると粗が目立ちますが、~800×600pxへ縮小すれば品質75%前後できれいに収まります。',
            '段階的な解像度縮小をオンにすれば、画質下限に達した場合のみ自然なバランスで縦横ピクセルが調整されます。',
          ],
          bullets: [
            '圧縮済みの低画質JPGを何度も再圧縮せず、必ず元の高解像度データから処理してください。',
            '文字や肌の質感は圧縮前後比較スライダーで確認できます。',
            'Web公開用にはJPGより25%〜35%軽いWebP形式がおすすめです。',
          ],
        },
      ],
      table: {
        caption: '用途別の推奨品質設定',
        headers: ['品質設定', '見た目の印象', '容量削減の目安', '適した用途'],
        rows: [
          ['88% – 92%', '元画像とほぼ見分けがつかない', '30% – 45%', '写真ポートフォリオ・印刷確認用'],
          ['78% – 85%', '鮮明さと軽量化の最適バランス', '55% – 75%', 'Webバナー・EC商品・ブログ記事'],
          ['68% – 76%', '厳しいKB制限向けの軽量設定', '75% – 85%', '50〜100KB制限の各種申請・メール'],
        ],
      },
      faqsHeading: '圧縮品質に関するよくある質問',
      faqs: [
        {
          q: '画質劣化が目立たない最適なJPG品質は何%ですか？',
          a: '一般的な写真では78%〜84%が通常表示で95%とほぼ変わらない見た目になり、容量を半分以下に抑えられます。',
        },
        {
          q: '荒くなったJPGを品質100%で再保存すれば元に戻りますか？',
          a: 'いいえ。失われた情報は復元されずファイルサイズだけが増えます。必ず元のマスター画像からやり直してください。',
        },
        {
          q: '自動リサイズをオフにするべき場面は？',
          a: '提出先が1200×630pxなどピクセル寸法を厳密に指定している場合はオフにしてください。',
        },
      ],
      relatedLabels: ['50KBに圧縮', '100KBに圧縮', '画像リサイズツール', '圧縮率計算ツール'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Windows・Mac・iPhone・Androidで画像を圧縮する方法',
      metaDescription:
        'PCやスマホ標準機能での縮小方法と、正確なKB指定ができるブラウザ圧縮ツールの活用法をまとめました。',
      category: 'デバイス別',
      readTime: '約6分',
      directAnswer:
        'OS標準のプレビュー等では50KBや100KBなどの正確な上限指定が困難です。ブラウザ完結のImageCompressPlusなら全OSで同じ操作・ローカル処理が可能です。',
      sections: [
        {
          heading: 'インストール不要で端末内処理',
          paragraphs: [
            'Windows、Mac、iPhone（Safari）、Android（Chrome）からそのまま開いてKB値を指定できます。フォルダ丸ごとのドロップにも対応しています。',
            'iPhoneのSafariで写真ライブラリから選択した場合も、自動的に互換形式として読み込まれ端末内のみで軽量化されます。',
          ],
          bullets: [
            'アプリのインストールやアカウント登録は一切不要です。',
            '本人確認書類や署名画像も外部サーバーへ送信されません。',
            'Windows / Mac / Linux / iOS / Androidで同じ使い勝手。',
          ],
        },
      ],
      table: {
        caption: 'OS標準アプリとブラウザ圧縮ツールの比較',
        headers: ['機能', 'Windowsフォト / Macプレビュー', 'ImageCompressPlus'],
        rows: [
          ['正確なKB目標 (50KB / 100KB)', '手動調整で目安確認のみ', '自動反復検索で高精度に一致'],
          ['フォルダ一括＆ZIP保存', '個別保存が必要', 'ワンクリックでローカルZIP出力'],
          ['WebP・AVIF書き出し', '環境により制限あり', 'ブラウザ標準で対応'],
        ],
      },
      faqsHeading: 'デバイス利用のよくある質問',
      faqs: [
        {
          q: 'iPhoneのHEIC写真をSafariからそのまま圧縮できますか？',
          a: 'はい。iOS版Safariの写真選択画面から選ぶと自動的に読み込み可能な画像データとして渡され、JPGやWebPへKB指定圧縮できます。',
        },
        {
          q: 'ChromebookやLinuxでも使えますか？',
          a: 'はい。CanvasとWeb Workersに対応したモダンブラウザであればすべての機能がローカルで動作します。',
        },
        {
          q: '圧縮後の画像はどこに保存されますか？',
          a: 'サーバーを経由せず、お使いの端末のダウンロードフォルダへ直接保存されます。',
        },
      ],
      relatedLabels: ['iPhone・Androidガイド', 'Windows・Macガイド', 'アップロード不要のプライバシー'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: '複数画像を一括圧縮してZIP保存する効率的ワークフロー',
      metaDescription:
        'JPG・PNG・WebPをまとめてブラウザ上で軽量化し、画像ごとのKB上限指定やZIP一括保存を行う手順。',
      category: 'ワークフロー',
      readTime: '約5分',
      directAnswer:
        '複数ファイルまたはフォルダをドロップし、共通目標または個別KBを設定してWeb Workerで並列圧縮し、1つのZIPでローカル保存できます。',
      sections: [
        {
          heading: '共通目標と個別ファイル設定の使い分け',
          paragraphs: [
            'ECサイトの商品画像には共通120KBを設定し、申請書類で署名20KB・顔写真50KB・書類200KBと条件が異なる場合は、各行の個別サイズ設定が便利です。',
            'バックグラウンドWeb Workerで2枚ずつ安全に処理し、完了ごとに一時メモリを解放するため大量ファイルでも軽快です。',
          ],
          bullets: [
            'ファイルごとの進捗表示と処理中のキャンセルに対応。',
            '元の合計サイズ・圧縮後サイズ・削減率を一覧表示。',
            'フォルダ階層を保ったままローカルでZIP生成。',
          ],
        },
      ],
      table: {
        caption: '一括処理のおすすめ設定パターン',
        headers: ['用途', '推奨モード', 'サイズ目標', '出力形式'],
        rows: [
          ['EC・ブログ画像まとめ', 'Web最適化 / 目標サイズ', '共通100〜150KB', 'WebP または JPG'],
          ['就職・ビザ申請書類', '目標サイズ (以下 ≤)', 'ファイルごとに個別設定', 'JPG / JPEG'],
          ['カメラ写真の容量整理', '画質指定 (82%)', 'KB上限なし', '元の形式を維持'],
        ],
      },
      faqsHeading: '一括圧縮のよくある質問',
      faqs: [
        {
          q: '一度に何枚まで圧縮できますか？',
          a: 'サーバー送信制限がないため回数無制限です。1枚最大50MBまで数十枚を安定して処理できます。',
        },
        {
          q: '同じバッチ内で画像ごとに違うKB上限を指定できますか？',
          a: 'はい。キュー内の各行にある「個別サイズ設定」からファイル単位で変更可能です。',
        },
        {
          q: 'ZIP作成時に画像はアップロードされますか？',
          a: 'いいえ。ZIPアーカイブもお使いのブラウザのメモリ内で生成されます。',
        },
      ],
      relatedLabels: ['一括圧縮ツールを開く', '商品画像の最適化', 'オンライン申請向けガイド'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'PNG・WebPのファイルサイズを効果的に減らすコツ',
      metaDescription:
        'PNGが重くなる原因と、パレット最適化やWebP変換による大幅削減の判断基準を解説します。',
      category: '技術解説',
      readTime: '約6分',
      directAnswer:
        '透過PNGのまま削減するにはパレット減色とサイズ調整が有効です。透過付き写真の場合はWebP変換で60%〜85%軽量化できます。',
      sections: [
        {
          heading: 'PNG維持とWebP変換の使い分け',
          paragraphs: [
            'パレット減色を有効にすると、透明背景を保ったままDEFLATE圧縮効率を高められます。PNG必須の提出先ではPNGを維持し、自社Webサイトやブログでは品質78%〜84%のWebPを積極採用してください。',
          ],
          bullets: [
            '横幅3000px超のスクリーンショットは表示サイズへ縮小する。',
            'シンプルなロゴアイコンにはSVG最適化が最も軽量。',
            '減色後は比較スライダーで半透明の影を確認する。',
          ],
        },
      ],
      table: {
        caption: 'PNG・WebP軽量化手法の比較',
        headers: ['手法', '出力形式', '削減目安', '透過維持'],
        rows: [
          ['PNGカラーパレット最適化', '.png', '35% – 65%', 'あり'],
          ['PNGリサイズ縮小', '.png', '40% – 85%', 'あり'],
          ['PNG → WebP変換 (80%–84%)', '.webp', '60% – 85%', 'あり'],
        ],
      },
      faqsHeading: 'PNG・WebP圧縮のよくある質問',
      faqs: [
        {
          q: 'PNGを圧縮しても容量があまり減らないのはなぜですか？',
          a: '通常のPNGは完全可逆形式のため画素を間引けないためです。パレット最適化、リサイズ、またはWebP変換をお試しください。',
        },
        {
          q: 'PNGからWebPに変換すると透過背景は消えますか？',
          a: 'いいえ。WebPも透過アルファチャンネルに標準対応しています。',
        },
        {
          q: 'WebPは主要なブラウザすべてで表示できますか？',
          a: 'はい。Chrome、Safari、Firefox、Edge、iOS、Androidすべてでネイティブ対応しています。',
        },
      ],
      relatedLabels: ['PNG圧縮を開く', 'WebP圧縮を開く', 'SVG最適化ツール'],
    },
  },
  'zh-cn': {
    'what-is-image-compression': {
      title: '什么是图片压缩？原理与常见压缩方式详解',
      metaDescription:
        '了解无损压缩与有损压缩如何减小图片体积，以及压缩、调整尺寸和格式转换的区别。',
      category: '基础知识',
      readTime: '约 5 分钟',
      directAnswer:
        '图片压缩通过消除冗余像素规律（无损）或舍弃人眼不易察觉的高频色彩细节（有损），用更少字节编码图像，从而节省空间并加快网页加载。',
      sections: [
        {
          heading: '为什么压缩能大幅减小体积',
          paragraphs: [
            '一张 1200 万像素未压缩位图约占 36 MB。编码器会合并连续色块、分离亮度与色度变化，并移除 GPS 坐标和内嵌缩略图等冗余 EXIF 元数据。',
          ],
        },
        {
          heading: '有损压缩与无损压缩的区别',
          paragraphs: ['常见流程在两种方案中权衡：'],
          bullets: [
            '无损压缩（PNG、无损 WebP、SVG XML 优化）：像素或矢量节点 100% 精确还原，适合 Logo、界面截图和文字图表。',
            '有损压缩（JPG/JPEG、有损 WebP、AVIF）：照片通常可缩减 60%–90%，清晰度依然出色。',
          ],
        },
        {
          heading: '压缩、调整尺寸与格式转换的区别',
          paragraphs: [
            '压缩在保持像素宽高不变的前提下提升编码效率；调整尺寸会减少总像素数（例如从 4000×3000px 缩至 1200×900px）；格式转换则是切换到更高效的编码器（例如 PNG 转 WebP 或 AVIF）。',
            '面对 50KB 或 100KB 等严格体积限制时，适度缩尺配合智能画质搜寻比单纯极限降画质清晰得多。',
          ],
        },
      ],
      table: {
        caption: '有损与无损图片压缩对比',
        headers: ['特性', '有损（JPG / WebP / AVIF）', '无损（PNG / SVG / 无损 WebP）'],
        rows: [
          ['常见体积缩减', '照片约 60% – 92%', '10% – 55%（配合调色板更高）'],
          ['像素保真度', '视觉感知接近', '100% 像素/矢量一致'],
          ['适用场景', '摄影照片、人像、渐变背景', 'Logo、清晰文字截图、线条图'],
          ['透明背景', 'WebP/AVIF 支持 · JPG 不支持', '支持完整透明通道 / SVG'],
        ],
      },
      relatedLabels: ['使用图片压缩器', '阅读：JPG vs PNG vs WebP', '无损画质技巧'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG、PNG 与 WebP 格式对比：应该如何选择？',
      metaDescription:
        '全面对比 JPG、PNG、WebP、AVIF 与 SVG 的文件体积、透明通道、压缩表现与适用场景。',
      category: '格式对比',
      readTime: '约 6 分钟',
      directAnswer:
        '现代网站速度与轻量透明图优先选 WebP（或 AVIF）；照片及严格报名上传表单首选 JPG；无损截图用 PNG；无限清晰图标与 Logo 选用 SVG。',
      sections: [
        {
          heading: '为什么同一张照片 PNG 比 JPG 大得多？',
          paragraphs: [
            '相机照片带有连续光影变化和微噪点，无损 PNG 必须完整记录每个变化，体积常达同图 JPG 的 4–10 倍。',
            '相反，色彩简单的平面 Logo 用 PNG 压缩率极高，且文字边缘不会出现 JPG 常见的涂抹伪影。',
          ],
        },
        {
          heading: '哪种格式生成的图片最小？',
          paragraphs: [
            '在主流兼容格式中，WebP 相比同画质 JPG 可再减重 25%–35%，比照片级 PNG 小 60%–80% 且保留透明通道；而新一代 AVIF 在支持环境中还能让摄影图再小 20%–30%。',
          ],
        },
        {
          heading: '其他格式支持说明（SVG、AVIF、BMP、GIF、HEIC、TIFF）',
          paragraphs: [
            'ImageCompressPlus 可在本地直接精简 SVG 矢量代码而不做栅格化，将未压缩 BMP 和静态单帧 GIF 转为 WebP/PNG/JPG，并在现代浏览器中原生编码 AVIF（自动兼容透明 WebP 回退）。多帧动态 GIF、桌面端 HEIC 与多页 TIFF 均会被识别并如实提示。',
          ],
        },
      ],
      table: {
        caption: '图片格式选择参考表',
        headers: ['格式', '压缩类型', '透明支持', '最佳用途'],
        rows: [
          ['JPG / JPEG', '有损', '不支持', '日常摄影、考试报名上传、邮件附件'],
          ['PNG', '无损', '支持', 'Logo、小字截图、透明抠图'],
          ['WebP', '有损与无损', '支持', '网站加速、Core Web Vitals、电商商品图'],
          ['AVIF', '有损与无损', '支持', '新一代网页摄影与超轻首屏大图'],
          ['SVG', '矢量 XML', '支持', '品牌 Logo、UI 图标、无限缩放图表'],
        ],
      },
      relatedLabels: ['JPG 压缩器', 'PNG 压缩器', 'WebP 压缩器', 'SVG 压缩优化器'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: '如何在不破坏清晰度的前提下设置压缩画质',
      metaDescription:
        '掌握 JPG 与 WebP 最佳画质区间，避免重复压缩失真，并结合适度尺寸缩放达成 50KB/100KB 目标。',
      category: '画质优化',
      readTime: '约 6 分钟',
      directAnswer:
        '建议 JPG/WebP 优先从 78%–85% 起步，将超过 4000px 的大图按展示宽度缩放，并使用前后对比滑块检查细节。',
      sections: [
        {
          heading: '适度缩尺比极端降画质更清晰',
          paragraphs: [
            '把 4000×3000px 照片直接降到 10% 画质换取 50KB 会严重马赛克；先缩至 ~800×600px 可保留 ~75% 画质，文字和人物轮廓依然清晰。',
            '开启“逐步缩小像素尺寸”后，引擎仅在画质底线仍无法达标时才温和缩尺。',
          ],
          bullets: [
            '避免将已压缩的低画质 JPG 反复覆盖保存，始终从原图开始压缩。',
            '用前后对比滑块检查文字边缘、发丝与天空渐变。',
            '网站用途优先输出 WebP，比 JPG 再小约 25%–35%。',
          ],
        },
      ],
      table: {
        caption: '不同场景推荐画质区间',
        headers: ['画质范围', '视觉效果', '预计节省', '适用场景'],
        rows: [
          ['88% – 92%', '肉眼几乎无法与原图区分', '30% – 45%', '摄影作品集与高精预览'],
          ['78% – 85%', '清晰度与体积黄金平衡点', '55% – 75%', '网站首图、商品详情与日常分享'],
          ['68% – 76%', '严苛大小限制下的清晰方案', '75% – 85%', '50–100KB 报名表与邮件附件'],
        ],
      },
      faqsHeading: '压缩画质常见问题',
      faqs: [
        {
          q: 'JPG 设置多少画质最不易察觉失真？',
          a: '多数照片在 78%–84% 区间下正常浏览几乎等同于 95%，同时体积减少一半以上。',
        },
        {
          q: '把已经模糊的 JPG 再按 100% 导出能恢复清晰度吗？',
          a: '不能。有损丢弃的信息无法逆转，只会白白增大体积，务必使用原始未压缩照片重新处理。',
        },
        {
          q: '什么时候应该关闭自动缩放尺寸？',
          a: '若报名门户严格规定像素宽高（如 1200×630px），可取消勾选尺寸缩放。',
        },
      ],
      relatedLabels: ['压缩到 50KB', '压缩到 100KB', '图片尺寸调整器', '压缩率计算器'],
    },
    'how-to-compress-images-on-devices': {
      title: '如何在 Windows、Mac、iPhone 与 Android 上压缩图片',
      metaDescription:
        '对比各系统自带方法与浏览器目标 KB 压缩器，无需安装软件即可跨平台本地达标。',
      category: '设备指南',
      readTime: '约 6 分钟',
      directAnswer:
        '系统自带工具通常无法精确控制 50KB 或 100KB 上限；通过浏览器打开 ImageCompressPlus 即可在全平台实现精确本地压缩。',
      sections: [
        {
          heading: '跨平台本地处理与文件夹支持',
          paragraphs: [
            '无论是桌面端 Chrome/Edge/Safari 还是手机浏览器，直接输入目标 KB 或拖放整个文件夹即可在本机完成计算，身份证件与个人照片绝不上传云端。',
            '在 iPhone Safari 中从系统相册挑选 HEIC 照片时，系统会自动提供兼容图像流供即时压缩。',
          ],
          bullets: [
            '无需下载安装桌面软件或手机 App。',
            'Windows、macOS、Linux、iOS、Android 界面一致。',
            '隐私数据仅保留在本地浏览器内存中。',
          ],
        },
      ],
      table: {
        caption: '系统自带工具与浏览器精准压缩对比',
        headers: ['功能', 'Windows 照片 / Mac 预览', 'ImageCompressPlus'],
        rows: [
          ['精确目标 KB (50KB / 100KB)', '只能手动估算', '自动迭代精准逼近'],
          ['文件夹批量与 ZIP 导出', '需逐张保存', '本地一键生成 ZIP'],
          ['WebP / AVIF 输出', '受系统版本限制', '浏览器原生支持'],
        ],
      },
      faqsHeading: '多设备使用常见问题',
      faqs: [
        {
          q: 'iPhone 拍摄的 HEIC 照片能直接在 Safari 里压缩吗？',
          a: '可以。在 iOS Safari 选择照片时系统会自动解码传入，随后直接压缩为 JPG、PNG 或 WebP。',
        },
        {
          q: '支持 Chromebook 或 Linux 桌面吗？',
          a: '支持。所有具备现代 Canvas 与 Web Workers 的桌面或移动浏览器均可运行。',
        },
        {
          q: '压缩后的图片保存在哪里？',
          a: '通过浏览器本地下载直接保存到您设备的下载目录。',
        },
      ],
      relatedLabels: ['手机端压缩指南', '桌面与文件夹指南', '纯本地零上传隐私'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: '如何一次性批量压缩多张图片并打包 ZIP',
      metaDescription:
        '介绍在浏览器内使用 Web Worker 批量压缩 JPG、PNG 与 WebP 并单独设定目标 KB 的流程。',
      category: '批量工作流',
      readTime: '约 5 分钟',
      directAnswer:
        '将多张图片或整个文件夹拖入工作台，设定统一目标或每张单独目标 KB，后台 Web Worker 并发处理后一键下载保留目录结构的本地 ZIP。',
      sections: [
        {
          heading: '后台并发、单图目标与内存释放',
          paragraphs: [
            '同一队列内既可统一设为 120KB，也能为签名设 20KB、证件照设 50KB、扫描件设 200KB。每次并发处理 2 张并及时释放临时位图内存，确保几十张高像素照片也能流畅完成。',
          ],
          bullets: [
            '每张图片独立显示进度条，支持中途随时取消。',
            '汇总展示原始总大小、压缩后总大小与节省百分比。',
            '纯浏览器端生成 ZIP，不经过任何远程服务器。',
          ],
        },
      ],
      table: {
        caption: '常见批量场景建议设置',
        headers: ['使用场景', '推荐模式', '目标策略', '输出格式'],
        rows: [
          ['电商商品主图优化', '网站优化 / 目标大小', '统一 100–150KB', 'WebP 或 JPG'],
          ['考试签证报名资料', '目标大小 (≤ 上限)', '逐张自定义 KB', 'JPG / JPEG'],
          ['相机相册瘦身备份', '画质调节 (82%)', '不强制限死 KB', '保持原格式'],
        ],
      },
      faqsHeading: '批量压缩常见问题',
      faqs: [
        {
          q: '一次最多能压缩多少张图片？',
          a: '没有服务器次数限制，双线程 Web Worker 可稳定处理数十张单图不超过 50MB 的照片。',
        },
        {
          q: '同一批次里每张图可以设置不同 KB 目标吗？',
          a: '可以，点击队列中任意图片行的“单独设置大小”即可覆盖全局设置。',
        },
        {
          q: '打包 ZIP 会上传图片吗？',
          a: '不会，ZIP 文件完全在您本地浏览器内存中生成。',
        },
      ],
      relatedLabels: ['打开批量压缩器', '优化商品图片', '在线报名证件指南'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: '如何高效减小 PNG 与 WebP 图片体积',
      metaDescription:
        '解析 PNG 文件体积偏大的原因，以及调色板量化和 WebP 转换的最佳实践。',
      category: '技术进阶',
      readTime: '约 6 分钟',
      directAnswer:
        '需保留 PNG 透明背景时可启用受控调色板量化并缩小多余分辨率；若无格式限制，转成 WebP 可额外缩减 60%–85%。',
      sections: [
        {
          heading: '保留 PNG 还是切换 WebP？',
          paragraphs: [
            '启用 PNG 调色板优化可在保留透明通道的同时大幅降低 DEFLATE 体积。仅在老旧上传门户拒收 WebP 时保留 PNG；网站发布统一推荐使用 78%–84% 画质的 WebP 以提升 Core Web Vitals。',
          ],
          bullets: [
            '网页展示前先将 3000px 以上截图缩小到实际尺寸。',
            '简单矢量徽标优先采用 SVG 压缩。',
            '压缩后使用对比滑块检查半透明阴影是否平滑。',
          ],
        },
      ],
      table: {
        caption: 'PNG 与 WebP 减重方案对比',
        headers: ['优化方案', '输出格式', '典型缩减', '保留透明背景'],
        rows: [
          ['PNG 调色板量化', '.png', '35% – 65%', '是'],
          ['PNG 缩减分辨率', '.png', '40% – 85%', '是'],
          ['PNG 转 WebP (80%–84%)', '.webp', '60% – 85%', '是'],
        ],
      },
      faqsHeading: 'PNG 与 WebP 常见问题',
      faqs: [
        {
          q: '为什么标准 PNG 压缩后体积几乎不变？',
          a: '因为标准 PNG 属于无损存储，不会丢弃相机噪点或渐变细节。建议勾选调色板优化、缩小尺寸或转为 WebP。',
        },
        {
          q: 'PNG 转为 WebP 会丢失透明背景吗？',
          a: '不会，WebP 同样原生支持完整的 Alpha 透明通道。',
        },
        {
          q: '所有主流浏览器都支持 WebP 吗？',
          a: '是的，Chrome、Safari、Firefox、Edge 及手机系统均原生支持 WebP。',
        },
      ],
      relatedLabels: ['打开 PNG 压缩器', '打开 WebP 压缩器', 'SVG 压缩优化器'],
    },
  },
  hi: {
    'what-is-image-compression': {
      title: 'इमेज कम्प्रेशन क्या है और यह कैसे काम करता है?',
      metaDescription:
        'जानें कि इमेज कम्प्रेशन कैसे फ़ाइल साइज कम करता है, लॉसी और लॉसलेस में क्या अंतर है और विज़ुअल स्पष्टता कैसे बनी रहती है।',
      category: 'बुनियादी बातें',
      readTime: '5 मिनट पठन',
      directAnswer:
        'इमेज कम्प्रेशन अतिरिक्त पिक्सल पैटर्न (लॉसलैस) या आँखों को कम दिखने वाले सूक्ष्म रंग विवरण (लॉसी) हटाकर कम बाइट्स में इमेज सेव करने की प्रक्रिया है।',
      sections: [
        {
          heading: 'कम्प्रेशन से फ़ाइल साइज कैसे घटता है',
          paragraphs: [
            'एक बिना कम्प्रेस की गई 12MP फोटो लगभग 36MB कच्चा डेटा लेती है। एनकोडर मिलते-जुलते रंगों को समेटता है, चमक और रंग की बारीकियों को अलग करता है तथा GPS जैसे भारी EXIF मेटाडेटा को हटा देता है।',
          ],
        },
        {
          heading: 'लॉसी बनाम लॉसलेस कम्प्रेशन',
          paragraphs: ['हर वर्कफ़्लो इन दो तरीकों में से चुनता है:'],
          bullets: [
            'लॉसलैस (PNG, Lossless WebP, SVG XML ऑप्टिमाइज़ेशन): हर पिक्सल या वेक्टर 100% सटीक रहता है—लोगो और टेक्स्ट स्क्रीनशॉट के लिए उत्तम।',
            'लॉसी (JPG/JPEG, Lossy WebP, AVIF): फ़ोटो का साइज 60%–90% तक कम कर देता है और देखने में साफ रहता है।',
          ],
        },
        {
          heading: 'कम्प्रेशन बनाम रीसाइज़िंग बनाम फ़ॉर्मेट बदलना',
          paragraphs: [
            'कम्प्रेशन पिक्सल चौड़ाई-ऊंचाई बदले बिना एन्कोडिंग क्षमता बढ़ाता है। रीसाइज़िंग कुल पिक्सल बदलता है (जैसे 4000×3000px से 1200×900px)। फ़ॉर्मेट कन्वर्ज़न कोडेक बदलता है (जैसे PNG से WebP या AVIF)।',
            '50KB या 100KB जैसी सख्त सीमा के लिए हल्का रीसाइज़ और स्मार्ट क्वालिटी ट्यूनिंग एक साथ इस्तेमाल करने से फोटो कहीं ज़्यादा साफ़ दिखती है।',
          ],
        },
      ],
      table: {
        caption: 'लॉसी और लॉसलैस कम्प्रेशन की तुलना',
        headers: ['विशेषता', 'लॉसी (JPG, WebP, AVIF)', 'लॉसलैस (PNG, SVG, Lossless WebP)'],
        rows: [
          ['सामान्य बचत', 'फ़ोटो पर 60% – 92%', '10% – 55% (पैलेट से अधिक)'],
          ['पिक्सल सटीकता', 'दृश्य के करीब', '100% सटीक (पिक्सल/वेक्टर)'],
          ['उत्तम उपयोग', 'फ़ोटो, पोर्ट्रेट, ग्रेडिएंट', 'लोगो, स्पष्ट टेक्स्ट, आइकन'],
          ['पारदर्शिता', 'WebP/AVIF हाँ · JPG नहीं', 'हाँ (पूर्ण अल्फा / SVG)'],
        ],
      },
      relatedLabels: ['इमेज कम्प्रेसर खोलें', 'JPG vs PNG vs WebP पढ़ें', 'क्वालिटी बनाए रखें'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG बनाम PNG बनाम WebP: कौन-सा फ़ॉर्मेट चुनें?',
      metaDescription:
        'वेबसाइट, सरकारी पोर्टल और लोगो के लिए JPG, PNG, WebP, AVIF और SVG के आकार, पारदर्शिता और क्वालिटी की तुलना करें।',
      category: 'फ़ॉर्मेट गाइड',
      readTime: '6 मिनट पठन',
      directAnswer:
        'तेज़ वेबसाइट और हल्के पारदर्शी ग्राफिक्स के लिए WebP (या AVIF), फ़ोटो और आवेदन पोर्टल के लिए JPG, स्पष्ट स्क्रीनशॉट के लिए PNG, तथा शार्प लोगो के लिए SVG चुनें।',
      sections: [
        {
          heading: 'PNG फ़ाइल JPG से बड़ी क्यों होती है?',
          paragraphs: [
            'फ़ोटो में सूक्ष्म ग्रेडिएंट और सेंसर नॉइज़ होता है जिसे लॉसलैस PNG को पूरा सहेजना पड़ता है—इसलिए आकार JPG की तुलना में 4× से 10× बड़ा हो जाता है।',
            'इसके उलट कम रंगों वाले लोगो और आइकन PNG में बेहद छोटे बनते हैं और टेक्स्ट के किनारे धुंधले नहीं होते।',
          ],
        },
        {
          heading: 'कौन-सा फ़ॉर्मेट सबसे छोटी फ़ाइल बनाता है?',
          paragraphs: [
            'वेब के लोकप्रिय फ़ॉर्मेट में WebP समान क्वालिटी पर JPG से 25%–35% छोटा और फ़ोटो PNG से 60%–80% हल्का होता है। आधुनिक ब्राउज़रों में AVIF फ़ोटो का आकार 20%–30% और घटा सकता है।',
          ],
        },
        {
          heading: 'अन्य फ़ॉर्मेट (SVG, AVIF, BMP, GIF, HEIC, TIFF)',
          paragraphs: [
            'ImageCompressPlus वेक्टर SVG को बिना रास्टराइज़ किए ब्राउज़र में ही छोटा करता है, BMP और स्टैटिक सिंगल-फ़्रेम GIF को WebP/PNG/JPG में बदलता है तथा आधुनिक ब्राउज़र में AVIF एन्कोडिंग सपोर्ट करता है। एनिमेटेड GIF, डेस्कटॉप HEIC और मल्टी-पेज TIFF के बारे में साफ़ जानकारी दिखाई जाती है।',
          ],
        },
      ],
      table: {
        caption: 'फ़ॉर्मेट चयन तालिका',
        headers: ['फ़ॉर्मेट', 'कम्प्रेशन', 'पारदर्शिता', 'सर्वोत्तम उपयोग'],
        rows: [
          ['JPG / JPEG', 'लॉसी', 'नहीं', 'फ़ोटो, आवेदन फॉर्म, ईमेल'],
          ['PNG', 'लॉसलैस', 'हाँ', 'लोगो, टेक्स्ट स्क्रीनशॉट, कटआउट'],
          ['WebP', 'दोनों', 'हाँ', 'वेबसाइट, Core Web Vitals, ई-कॉमर्स'],
          ['AVIF', 'दोनों', 'हाँ', 'नेक्स्ट-जेन वेब फ़ोटो व हल्के हीरो बैनर'],
          ['SVG', 'वेक्टर XML', 'हाँ', 'कंपनी लोगो, UI आइकन, स्केलेबल आरेख'],
        ],
      },
      relatedLabels: ['JPG कम्प्रेसर', 'PNG कम्प्रेसर', 'WebP कम्प्रेसर', 'SVG ऑप्टिमाइज़र'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'बिना क्वालिटी खराब किए सही इमेज क्वालिटी कैसे चुनें',
      metaDescription:
        'JPG और WebP क्वालिटी प्रतिशत चुनने, बार-बार सेव से बचने और 50KB/100KB लक्ष्य साफ-सुथरे ढंग से पाने की गाइड।',
      category: 'ऑप्टिमाइज़ेशन',
      readTime: '6 मिनट पठन',
      directAnswer:
        'JPG या WebP के लिए 78%–85% से शुरुआत करें, बड़ी 4000px फ़ोटो को ज़रूरत के अनुसार रीसाइज़ करें और Before/After स्लाइडर से जांचें।',
      sections: [
        {
          heading: 'बहुत कम क्वालिटी की बजाय डाइमेंशन स्केलिंग क्यों बेहतर है',
          paragraphs: [
            '4000×3000px को 10% पर 50KB करने से ब्लॉक दिखते हैं; ~800×600px पर 75% क्वालिटी साफ़ दिखती है।',
            'जब 95%–100% से घटकर 82% क्वालिटी चुनते हैं तो सामान्य स्क्रीन पर अंतर दिखे बिना फ़ाइल साइज आधा हो जाता है।',
          ],
          bullets: [
            'पहले से कम साइज वाले JPG को बार-बार री-कम्प्रेस न करें; हमेशा मूल फ़ोटो से शुरू करें।',
            'Before/After स्लाइडर में टेक्स्ट और चेहरे की स्पष्टता जांचें।',
            'वेबसाइट्स के लिए WebP फ़ॉर्मेट 25%–35% अतिरिक्त बचत देता है।',
          ],
        },
      ],
      table: {
        caption: 'उपयोग के अनुसार सही क्वालिटी स्तर',
        headers: ['क्वालिटी स्तर', 'दृश्य परिणाम', 'अनुमानित बचत', 'सर्वोत्तम उपयोग'],
        rows: [
          ['88% – 92%', 'मूल फ़ोटो जैसा साफ़', '30% – 45%', 'फ़ोटोग्राफी पोर्टफोलियो'],
          ['78% – 85%', 'संतुलित और स्पष्ट (सर्वोत्तम)', '55% – 75%', 'वेब बैनर, ब्लॉग और ई-कॉमर्स'],
          ['68% – 76%', 'सख्त KB सीमा के लिए हल्का', '75% – 85%', '50–100KB पोर्टल और ईमेल'],
        ],
      },
      faqsHeading: 'क्वालिटी सेटिंग्स से जुड़े प्रश्न',
      faqs: [
        {
          q: 'बिना क्वालिटी खोए सबसे सही JPG क्वालिटी प्रतिशत क्या है?',
          a: 'अधिकांश फ़ोटो के लिए 78% से 84% क्वालिटी स्क्रीन पर 95% जैसी ही दिखती है और आकार 50% से अधिक घटा देती है।',
        },
        {
          q: 'क्या धुंधले JPG को 100% पर फिर से सेव करने से स्पष्टता वापस आती है?',
          a: 'नहीं, लॉसी कम्प्रेशन में हटा डेटा वापस नहीं आता। हमेशा मूल फ़ोटो से दोबारा कम्प्रेस करें।',
        },
        {
          q: 'ऑटोमैटिक डाइमेंशन स्केलिंग कब बंद करनी चाहिए?',
          a: 'जब किसी फॉर्म को निश्चित पिक्सल चौड़ाई व ऊंचाई (जैसे 1200×630px) चाहिए हो।',
        },
      ],
      relatedLabels: ['50 KB में बदलें', '100 KB में बदलें', 'इमेज रीसाइज़र', 'रेशियो कैलकुलेटर'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Windows, Mac, iPhone और Android पर इमेज कैसे कम्प्रेस करें',
      metaDescription:
        'डेस्कटॉप और मोबाइल पर इमेज साइज कम करने के तरीके—और ब्राउज़र-आधारित सटीक KB टूल कब तेज़ है।',
      category: 'डिवाइस',
      readTime: '6 मिनट पठन',
      directAnswer:
        'इन-बिल्ट ऐप्स सटीक 50KB या 100KB सीमा सेट नहीं करने देते। ब्राउज़र में ImageCompressPlus बिना ऐप इंस्टॉल किए हर डिवाइस पर समान काम करता है।',
      sections: [
        {
          heading: 'सभी डिवाइस पर बिना अपलोड के',
          paragraphs: [
            'Windows, Mac, iPhone (Safari) या Android Chrome में फाइल या पूरा फ़ोल्डर चुनें—सारी प्रोसेसिंग आपके डिवाइस के अंदर ही होती है।',
            'iPhone Safari में फोटो लाइब्रेरी से चुनने पर HEIC इमेज भी अपने-आप JPG/WebP कम्प्रेशन के लिए तैयार हो जाती हैं।',
          ],
          bullets: [
            'किसी अलग ऐप या सॉफ्टवेयर इंस्टॉलेशन की आवश्यकता नहीं।',
            'आईडी, पासपोर्ट और हस्ताक्षर डिवाइस से बाहर नहीं जाते।',
            'हर ऑपरेटिंग सिस्टम पर एक जैसा आसान इंटरफ़ेस।',
          ],
        },
      ],
      table: {
        caption: 'सिस्टम ऐप्स बनाम ब्राउज़र कम्प्रेसर',
        headers: ['सुविधा', 'Windows Photos / Mac Preview', 'ImageCompressPlus'],
        rows: [
          ['सटीक KB लक्ष्य (50KB / 100KB)', 'मैनुअल अनुमान', 'ऑटोमैटिक सटीक खोज'],
          ['फ़ोल्डर और ZIP डाउनलोड', 'सीमित', 'एक क्लिक में लोकल ZIP'],
          ['WebP / AVIF सपोर्ट', 'सीमित', 'ब्राउज़र में इनबिल्ट'],
        ],
      },
      faqsHeading: 'डिवाइस से जुड़े सामान्य प्रश्न',
      faqs: [
        {
          q: 'क्या मैं iPhone की HEIC फ़ोटो Safari में सीधे कम्प्रेस कर सकता हूँ?',
          a: 'हाँ, iOS Safari में गैलरी से चुनने पर इमेज डेटा सीधे JPG या WebP में कम्प्रेस होने के लिए उपलब्ध हो जाता है।',
        },
        {
          q: 'क्या यह Chromebook और Linux पर चलता है?',
          a: 'हाँ, आधुनिक Canvas और Web Workers सपोर्ट वाले हर ब्राउज़र पर यह लोकल चलता है।',
        },
        {
          q: 'कम्प्रेस्ड फ़ाइलें कहाँ सेव होती हैं?',
          a: 'सीधे आपके डिवाइस के Downloads फ़ोल्डर में।',
        },
      ],
      relatedLabels: ['मोबाइल कम्प्रेशन गाइड', 'डेस्कटॉप व फ़ोल्डर गाइड', 'ब्राउज़र प्राइवेसी आर्किटेक्चर'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'एक साथ कई इमेज कैसे कम्प्रेस करें (बैच वर्कफ़्लो)',
      metaDescription:
        'एक ही समय में कई JPG, PNG और WebP फ़ाइलें स्थानीय रूप से कम्प्रेस कर एक ZIP में डाउनलोड करें।',
      category: 'वर्कफ़्लो',
      readTime: '5 मिनट पठन',
      directAnswer:
        'एक साथ कई फ़ाइलें या पूरा फ़ोल्डर ड्रॉप करें, एक साझा या अलग-अलग KB लक्ष्य चुनें और बैकग्राउंड Web Workers से प्रोसेस कर लोकल ZIP डाउनलोड करें।',
      sections: [
        {
          heading: 'मिश्रित दस्तावेज़ों के लिए अलग KB लक्ष्य और Web Workers',
          paragraphs: [
            'एक ही बैच में हस्ताक्षर के लिए 20KB, पासपोर्ट फ़ोटो के लिए 50KB और दस्तावेज़ के लिए 200KB तय करके समय बचाएँ। बैकग्राउंड Web Workers एक बार में दो इमेज प्रोसेस कर तुरंत मेमोरी मुक्त करते हैं।',
          ],
          bullets: [
            'प्रत्येक फ़ाइल की लाइव प्रगति और बीच में रद्द करने की सुविधा।',
            'कुल मूल साइज और बचत का स्पष्ट सारांश।',
            'फ़ोल्डर संरचना सुरक्षित रखते हुए लोकल ZIP निर्माण।',
          ],
        },
      ],
      table: {
        caption: 'बैच कम्प्रेशन के प्रमुख विकल्प',
        headers: ['उपयोग स्थिति', 'सुझाया गया मोड', 'टारगेट नीति', 'फ़ॉर्मेट'],
        rows: [
          ['ऑनलाइन स्टोर उत्पाद फ़ोटो', 'वेब ऑप्टिमाइज़ेशन', 'साझा 100–150 KB', 'WebP या JPG'],
          ['नौकरी या वीज़ा आवेदन', 'टारगेट साइज (≤)', 'प्रत्येक फ़ाइल हेतु अलग KB', 'JPG / JPEG'],
          ['कैमरा फ़ोटो बैकअप', 'क्वालिटी कंट्रोल (82%)', 'बिना कठोर KB सीमा', 'मूल फ़ॉर्मेट'],
        ],
      },
      faqsHeading: 'बैच कम्प्रेशन के प्रश्न',
      faqs: [
        {
          q: 'मैं एक साथ कितनी इमेज कम्प्रेस कर सकता हूँ?',
          a: 'कोई सर्वर अपलोड सीमा नहीं है; 50 MB तक की दर्जनों फ़ाइलें आसानी से प्रोसेस होती हैं।',
        },
        {
          q: 'क्या हर इमेज का अलग KB टारगेट रखा जा सकता है?',
          a: 'हाँ, कतार में किसी भी फ़ाइल के आगे अलग टारगेट सेट करें चुनें।',
        },
        {
          q: 'क्या ZIP बनाने के लिए फ़ोटो अपलोड होती हैं?',
          a: 'नहीं, ZIP फ़ाइल पूरी तरह आपके ब्राउज़र की मेमोरी में तैयार होती है।',
        },
      ],
      relatedLabels: ['बल्क कम्प्रेसर खोलें', 'प्रोडक्ट फ़ोटो ऑप्टिमाइज़ करें', 'ऑनलाइन आवेदन गाइड'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'PNG और WebP फ़ाइल साइज को प्रभावी ढंग से कैसे कम करें',
      metaDescription:
        'PNG फ़ाइलें बड़ी क्यों रहती हैं और वेब के लिए पारदर्शी PNG व WebP को हल्का करने के व्यावहारिक तरीके।',
      category: 'तकनीकी',
      readTime: '6 मिनट पठन',
      directAnswer:
        'पारदर्शी PNG को हल्का करने के लिए पैलेट ऑप्टिमाइज़ेशन और डाइमेंशन नियंत्रण उपयोग करें; फ़ोटो ग्राफिक्स के लिए WebP 60%–85% जगह बचाता है।',
      sections: [
        {
          heading: 'PNG रखें या WebP अपनाएं?',
          paragraphs: [
            'पैलेट ऑप्टिमाइज़ेशन पारदर्शी किनारों को सुरक्षित रखते हुए DEFLATE आकार घटाता है। यदि कोई पोर्टल केवल PNG स्वीकार करता है तो PNG रखें; आधुनिक वेबसाइट्स व Core Web Vitals के लिए 78%–84% WebP चुनें।',
          ],
          bullets: [
            'वेब पेज के लिए 3000px के बड़े स्क्रीनशॉट पहले रीसाइज़ करें।',
            'साधारण वेक्टर लोगो के लिए SVG सबसे हल्का रहता है।',
            'Before/After व्यूअर में पारदर्शी परछाइयों की जांच करें।',
          ],
        },
      ],
      table: {
        caption: 'PNG व WebP ऑप्टिमाइज़ेशन तुलना',
        headers: ['तरीका', 'आउटपुट', 'औसत बचत', 'पारदर्शिता'],
        rows: [
          ['PNG कलर पैलेट ऑप्टिमाइज़', '.png', '35% – 65%', 'हाँ'],
          ['PNG डाइमेंशन रीसाइज़', '.png', '40% – 85%', 'हाँ'],
          ['PNG → WebP (80%–84%)', '.webp', '60% – 85%', 'हाँ'],
        ],
      },
      faqsHeading: 'PNG और WebP से जुड़े प्रश्न',
      faqs: [
        {
          q: 'बिना पैलेट विकल्प के PNG का साइज कम क्यों नहीं होता?',
          a: 'स्टैंडर्ड PNG लॉसलैस होने से हर पिक्सल बचाता है। पैलेट ऑप्टिमाइज़ेशन ऑन करें, आकार घटाएं या WebP चुनें।',
        },
        {
          q: 'क्या PNG से WebP बदलने पर ट्रांसपेरेंसी हट जाती है?',
          a: 'नहीं, WebP पूर्ण अल्फा पारदर्शिता को सपोर्ट करता है।',
        },
        {
          q: 'क्या सभी आधुनिक ब्राउज़र WebP चलाते हैं?',
          a: 'हाँ, Chrome, Safari, Firefox, Edge, iOS और Android में WebP पूरी तरह समर्थित है।',
        },
      ],
      relatedLabels: ['PNG कम्प्रेसर खोलें', 'WebP कम्प्रेसर खोलें', 'SVG ऑप्टिमाइज़र'],
    },
  },
  ar: {
    'what-is-image-compression': {
      title: 'ما هو ضغط الصور وكيف يعمل؟',
      metaDescription:
        'افهم آلية ضغط الصور، والفرق بين الضغط بفقدان وبدون فقدان، وكيفية الموازنة بين صغر الحجم ووضوح التفاصيل.',
      category: 'أساسيات',
      readTime: '5 دقائق للقراءة',
      directAnswer:
        'ضغط الصور هو ترميز البيانات البصرية بعدد أقل من البايتات عبر إزالة أنماط البكسل المكررة (بدون فقدان) أو التفاصيل الدقيقة التي لا تلاحظها العين (بفقدان)، مما يسرّع تحميل الصفحات.',
      sections: [
        {
          heading: 'كيف يقلل الضغط حجم الملف؟',
          paragraphs: [
            'تخزن الصورة غير المضغوطة بدقة 12 ميجابكسل نحو 36 ميجابايت من البيانات الخام. تقوم أدوات الترميز بتجميع الألوان المتقاربة وفصل الإضاءة عن تدرجات اللون وحذف بيانات EXIF الثقيلة مثل إحداثيات GPS.',
          ],
        },
        {
          heading: 'الضغط بفقدان مقابل الضغط بدون فقدان',
          paragraphs: ['تختار كل عملية بين منهجين أساسيين:'],
          bullets: [
            'بدون فقدان (PNG وWebP بدون فقدان وتحسين XML لملفات SVG): يستعيد كل بكسل أو مسار متجه بدقة 100%؛ مثالي للشعارات ولقطات النصوص.',
            'بفقدان (JPG/JPEG وWebP وAVIF): يقلص الصور الفوتوغرافية بنسبة 60%–90% مع مظهر شديد الوضوح.',
          ],
        },
        {
          heading: 'الضغط مقابل تغيير الأبعاد مقابل تحويل الصيغة',
          paragraphs: [
            'الضغط يحسّن كفاءة الترميز مع بقاء الطول والعرض بالبكسل كما هما، بينما تغيير الأبعاد يقلل عدد البكسلات (مثلاً من 4000×3000 إلى 1200×900)، وتحويل الصيغة يبدّل نوع الملف (مثل PNG إلى WebP أو AVIF).',
            'عند الالتزام بحدود صارمة مثل 50 أو 100 كيلوبايت، يمنح الجمع بين التصغير المعتدل وضبط الجودة نتائج أوضح بكثير من الضغط المفرط وحده.',
          ],
        },
      ],
      table: {
        caption: 'مقارنة بين الضغط بفقدان والضغط بدون فقدان',
        headers: ['المعيار', 'بفقدان (JPG، WebP، AVIF)', 'بدون فقدان (PNG، SVG، WebP)'],
        rows: [
          ['التقليص المعتاد', '60% – 92% للصور', '10% – 55% (أكثر مع تقليل الألوان)'],
          ['دقة البكسل', 'تطابق بصري تقريبي', 'مطابقة 100% للبكسل أو المتجه'],
          ['أفضل استخدام', 'الصور الشخصية والمشاهد الطبيعية', 'الشعارات ولقطات الشاشة والنصوص'],
          ['الشفافية', 'نعم في WebP وAVIF · لا في JPG', 'نعم (قناة ألفا كاملة / SVG)'],
        ],
      },
      relatedLabels: ['جرّب ضاغط الصور', 'اقرأ: JPG مقابل PNG وWebP', 'الحفاظ على الجودة'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'مقارنة JPG وPNG وWebP: أي صيغة صور يجب أن تختار؟',
      metaDescription:
        'قارن بين JPG وPNG وWebP وAVIF وSVG من حيث الحجم ودعم الشفافية وسلوك الجودة وأفضل الاستخدامات للويب والنماذج.',
      category: 'الصيغ',
      readTime: '6 دقائق للقراءة',
      directAnswer:
        'استخدم WebP (أو AVIF) لسرعة المواقع والشفافية الخفيفة، وJPG للصور الفوتوغرافية وبوابات التقديم الصارمة، وPNG للقطات النصوص الدقيقة، وSVG للشعارات المتجهة الواضحة في أي حجم.',
      sections: [
        {
          heading: 'لماذا يكون ملف PNG أكبر من JPG؟',
          paragraphs: [
            'تحتوي الصور الفوتوغرافية على تدرجات مستمرة يضطر PNG لحفظها بدون فقدان، مما يجعل حجمه أكبر بـ 4 إلى 10 مرات مقارنة بـ JPG.',
            'في المقابل، ينضغط الشعار قليل الألوان بكفاءة عالية في PNG مع بقاء الحواف والنصوص حادة تمامًا.',
          ],
        },
        {
          heading: 'أي صيغة تنتج أصغر حجم ملف؟',
          paragraphs: [
            'يوفر WebP ملفات أصغر بنسبة 25%–35% من JPG وبنسبة 60%–80% من صور PNG مع دعم كامل للشفافية، كما تقلص صيغة AVIF الحديثة حجم الصور الفوتوغرافية بنحو 20%–30% إضافية.',
          ],
        },
        {
          heading: 'صيغ أخرى (SVG وAVIF وBMP وGIF وHEIC وTIFF)',
          paragraphs: [
            'يحسّن ImageCompressPlus ملفات SVG المتجهة محلياً دون تحويلها إلى بكسلات، ويحوّل صور BMP وGIF الثابتة أحادية الإطار إلى WebP/PNG/JPG، ويدعم ترميز AVIF في المتصفحات الحديثة مع بديل WebP شفاف.',
          ],
        },
      ],
      table: {
        caption: 'جدول اختيار الصيغة الأنسب',
        headers: ['الصيغة', 'نوع الضغط', 'الشفافية', 'أفضل استخدام'],
        rows: [
          ['JPG / JPEG', 'بفقدان', 'لا', 'الصور، بوابات التقديم، مرفقات البريد'],
          ['PNG', 'بدون فقدان', 'نعم', 'الشعارات، اللقطات النصية، الخلفيات الشفافة'],
          ['WebP', 'بفقدان وبدون فقدان', 'نعم', 'المواقع، Core Web Vitals، المتاجر'],
          ['AVIF', 'بفقدان وبدون فقدان', 'نعم', 'صور الويب عالية الكفاءة واللافتات الخفيفة'],
          ['SVG', 'متجهات XML', 'نعم', 'الشعارات وأيقونات الواجهات والرسوم القابلة للتكبير'],
        ],
      },
      relatedLabels: ['ضاغط JPG', 'ضاغط PNG', 'ضاغط WebP', 'محسّن SVG'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'كيف تختار نسبة الجودة دون تشويه تفاصيل الصورة',
      metaDescription:
        'دليل عملي لاختيار نسب جودة JPG وWebP وتجنب إعادة الحفظ المتكرر والوصول إلى أحجام محددة بالكيلوبايت بوضوح ممتاز.',
      category: 'التحسين',
      readTime: '6 دقائق للقراءة',
      directAnswer:
        'ابدأ بجودة 78% إلى 85% لملفات JPG أو WebP، وقلّص الصور الكبيرة فوق 4000 بكسل إلى عرض التصميم الفعلي ثم تحقق عبر شريط المقارنة.',
      sections: [
        {
          heading: 'لماذا يتفوق تقليص الأبعاد على خفض الجودة المفرط',
          paragraphs: [
            'ضغط صورة 4000×3000 بكسل إلى 50 كيلوبايت عند جودة 10% يسبب مربعات واضحة؛ بينما تصغيرها إلى ~800×600 يحافظ على جودة 75% بنقاء ممتاز.',
            'تفعيل تقليص الأبعاد التدريجي يحمي الوضوح عند التقديم للبوابات ذات الحدود الضيقة.',
          ],
          bullets: [
            'ابدأ دائمًا من النسخة الأصلية عالية الدقة وتجنب إعادة ضغط صورة مضغوطة مسبقًا.',
            'تحقق من النصوص والخطوط الدقيقة عبر شريط المقارنة قبل وبعد.',
            'اختر صيغة WebP لمواقع الويب لتوفير 25%–35% إضافية مقارنة بـ JPG.',
          ],
        },
      ],
      table: {
        caption: 'مستويات الجودة الموصى بها حسب الاستخدام',
        headers: ['نسبة الجودة', 'النتيجة البصرية', 'التوفير المتوقع', 'أفضل استخدام'],
        rows: [
          ['88% – 92%', 'مطابقة تقريبًا للأصل', '30% – 45%', 'معارض التصوير والمعاينة الدقيقة'],
          ['78% – 85%', 'توازن مثالي للوضوح والحجم', '55% – 75%', 'المواقع والمتاجر والمدونات'],
          ['68% – 76%', 'مثالي للحدود الصارمة بالكيلوبايت', '75% – 85%', 'بوابات 50–100 كيلوبايت والبريد'],
        ],
      },
      faqsHeading: 'أسئلة شائعة حول جودة الضغط',
      faqs: [
        {
          q: 'ما هي أفضل نسبة جودة JPG دون فقدان ملحوظ؟',
          a: 'النسبة بين 78% و84% تبدو مطابقة تقريبًا لجودة 95% عند العرض الطبيعي مع تقليص الحجم لأكثر من النصف.',
        },
        {
          q: 'هل إعادة حفظ صورة مشوشة بجودة 100% يستعيد التفاصيل؟',
          a: 'لا، البيانات المفقودة في الضغط بفقدان لا تعود؛ ابدأ دائمًا من الصورة الأصلية.',
        },
        {
          q: 'متى أوقف تقليص الأبعاد التلقائي؟',
          a: 'أوقفه إذا اشترطت البوابة أبعادًا محددة بالبكسل مثل 1200×630.',
        },
      ],
      relatedLabels: ['ضغط إلى 50 كيلوبايت', 'ضغط إلى 100 كيلوبايت', 'أداة تغيير الأبعاد', 'حاسبة نسبة الضغط'],
    },
    'how-to-compress-images-on-devices': {
      title: 'كيفية ضغط الصور على Windows وMac وiPhone وAndroid',
      metaDescription:
        'خطوات تقليص الصور عبر أنظمة التشغيل المختلفة ولماذا أداة المتصفح المستهدفة بالحجم أسرع وأدق.',
      category: 'الأجهزة',
      readTime: '6 دقائق للقراءة',
      directAnswer:
        'تطبيقات النظام المدمجة لا تتيح استهداف حد دقيق مثل 50 أو 100 كيلوبايت؛ بينما يعمل ImageCompressPlus محلياً في متصفح أي جهاز دون تثبيت.',
      sections: [
        {
          heading: 'عمل موحد دون رفع ملفات',
          paragraphs: [
            'افتح الأداة في Chrome أو Edge أو Safari وأدخل الحجم المطلوب بالكيلوبايت مباشرة أو أسقط مجلدًا كاملاً.',
            'على iPhone عبر Safari، تمرر الصور المختارة (بما فيها HEIC) تلقائيًا للضغط المحلي فورًا.',
          ],
          bullets: [
            'دون تثبيت تطبيقات أو تسجيل حساب.',
            'تبقى المستندات الرسمية والهويات داخل ذاكرة جهازك فقط.',
            'واجهة موحدة عبر Windows وMac وLinux وiOS وAndroid.',
          ],
        },
      ],
      table: {
        caption: 'تطبيقات النظام مقابل ضاغط المتصفح',
        headers: ['الميزة', 'أدوات النظام المدمجة', 'ImageCompressPlus'],
        rows: [
          ['استهداف كيلوبايت دقيق', 'تقدير يدوي تقريبي', 'بحث تلقائي دقيق'],
          ['ضغط المجلدات وتصدير ZIP', 'محدود', 'ملف ZIP محلي بنقرة واحدة'],
          ['دعم WebP وAVIF', 'متفاوت', 'مدمج بالمتصفح'],
        ],
      },
      faqsHeading: 'أسئلة الأجهزة والأنظمة',
      faqs: [
        {
          q: 'هل يمكنني ضغط صور HEIC على iPhone من Safari؟',
          a: 'نعم، عند اختيار الصور من مكتبة الصور في Safari يوفر النظام البيانات جاهزة للضغط إلى JPG أو WebP.',
        },
        {
          q: 'هل تعمل الأداة على Chromebook وLinux؟',
          a: 'نعم، تعمل على أي متصفح حديث يدعم Canvas وWeb Workers.',
        },
        {
          q: 'أين تُحفظ الملفات المضغوطة؟',
          a: 'مباشرة في مجلد التنزيلات على جهازك دون مرور بأي خادم.',
        },
      ],
      relatedLabels: ['دليل الجوال iPhone وAndroid', 'دليل سطح المكتب', 'خصوصية المعالجة المحلية'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'كيفية ضغط عدة صور دفعة واحدة وتنزيلها في ملف ZIP',
      metaDescription:
        'تعلّم ضغط عشرات صور JPG وPNG وWebP محلياً في المتصفح مع أهداف مستقلة لكل ملف.',
      category: 'سير العمل',
      readTime: '5 دقائق للقراءة',
      directAnswer:
        'أسقط عدة صور أو مجلدًا كاملاً في قائمة الانتظار، وحدد هدفاً موحداً أو مخصصاً لكل ملف، ثم نزّل جميع النتائج في أرشيف ZIP محلي.',
      sections: [
        {
          heading: 'استقرار الذاكرة والأهداف الفردية مع Web Workers',
          paragraphs: [
            'يمكنك تعيين 20 كيلوبايت للتوقيع و50 كيلوبايت للصورة الشخصية ضمن نفس الدفعة. تعالج الأداة صورتين بالتوازي في الخلفية وتُفرغ الذاكرة المؤقتة فور انتهاء كل ملف.',
          ],
          bullets: [
            'شريط تقدم لكل صورة مع إمكانية الإلغاء في أي لحظة.',
            'ملخص شامل للحجم الأصلي والنهائي ونسبة التوفير.',
            'بناء أرشيف ZIP محلي يحافظ على أسماء المجلدات الفرعية.',
          ],
        },
      ],
      table: {
        caption: 'خيارات سير العمل الجماعي',
        headers: ['السيناريو', 'الوضع الأنسب', 'سياسة الحجم', 'الصيغة'],
        rows: [
          ['متجر إلكتروني', 'تحسين للويب', '100–150 كيلوبايت موحد', 'WebP أو JPG'],
          ['بوابات التوظيف والتأشيرات', 'الحجم المستهدف (≤)', 'هدف مخصص لكل ملف', 'JPG / JPEG'],
          ['تنظيم أرشيف الكاميرا', 'التحكم بالجودة (82%)', 'دون حد كيلوبايت صارم', 'الأصلية'],
        ],
      },
      faqsHeading: 'أسئلة الضغط الجماعي',
      faqs: [
        {
          q: 'كم صورة يمكنني ضغطها معًا؟',
          a: 'لا توجد قيود رفع يومية؛ يعالج المتصفح عشرات الصور حتى 50 ميجابايت لكل صورة بسلاسة.',
        },
        {
          q: 'هل يمكن تحديد حجم مختلف لكل صورة؟',
          a: 'نعم، اضغط على تحديد هدف فردي بجانب أي صورة في القائمة.',
        },
        {
          q: 'هل يتطلب إنشاء ZIP رفع الصور؟',
          a: 'لا، يتم تجميع ملف ZIP بالكامل داخل ذاكرة متصفحك.',
        },
      ],
      relatedLabels: ['فتح الضغط الجماعي', 'تحسين صور المنتجات', 'دليل بوابات التقديم'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'كيفية تقليل حجم ملفات PNG وWebP بفعالية',
      metaDescription:
        'لماذا تبقى ملفات PNG كبيرة وكيف تقلص ملفات PNG الشفافة وWebP للمواقع والتطبيقات.',
      category: 'تقني',
      readTime: '6 دقائق للقراءة',
      directAnswer:
        'لتقليص PNG مع إبقاء الشفافية، فعّل تحسين لوحة الألوان وقلص الأبعاد الزائدة. أما للصور الفوتوغرافية الشفافة، فيوفر التحويل إلى WebP نحو 60%–85%.',
      sections: [
        {
          heading: 'متى تبقي PNG ومتى تختار WebP',
          paragraphs: [
            'يقلل تحسين لوحة الألوان عدد الألوان المكررة دون الإضرار بوضوح الحواف الشفافة. أبقِ PNG للبوابات القديمة التي ترفض WebP، واستخدم WebP بجودة 78%–84% في جميع المواقع الحديثة لتسريع التحميل.',
          ],
          bullets: [
            'قلّص لقطات الشاشة الكبيرة فوق 2000 بكسل قبل النشر.',
            'استخدم SVG للشعارات المتجهة البسيطة.',
            'راجع الظلال الشفافة في نافذة المقارنة.',
          ],
        },
      ],
      table: {
        caption: 'طرق تقليل حجم PNG وWebP',
        headers: ['الطريقة', 'الصيغة', 'التوفير المعتاد', 'الشفافية'],
        rows: [
          ['تحسين لوحة ألوان PNG', '.png', '35% – 65%', 'نعم'],
          ['تقليص أبعاد PNG', '.png', '40% – 85%', 'نعم'],
          ['تحويل PNG إلى WebP', '.webp', '60% – 85%', 'نعم'],
        ],
      },
      faqsHeading: 'أسئلة حول PNG وWebP',
      faqs: [
        {
          q: 'لماذا لا ينخفض حجم PNG كثيرًا دون تحسين اللوحة؟',
          a: 'لأن PNG القياسي يحفظ كل بكسل دون فقدان. فعّل تحسين لوحة الألوان أو قلّص الأبعاد أو حوّل إلى WebP.',
        },
        {
          q: 'هل يحافظ التحويل من PNG إلى WebP على الخلفية الشفافة؟',
          a: 'نعم، يدعم WebP قناة الشفافية الكاملة مثل PNG تمامًا.',
        },
        {
          q: 'هل تدعم المتصفحات الحديثة صيغة WebP؟',
          a: 'نعم، تدعمه Chrome وSafari وFirefox وEdge وiOS وAndroid بشكل أصلي.',
        },
      ],
      relatedLabels: ['فتح ضاغط PNG', 'فتح ضاغط WebP', 'محسّن SVG'],
    },
  },
  id: {
    'what-is-image-compression': {
      title: 'Apa Itu Kompresi Gambar dan Bagaimana Cara Kerjanya?',
      metaDescription:
        'Pahami cara kerja kompresi lossy dan lossless, pengurangan ukuran file KB/MB, serta keseimbangan antara ukuran dan ketajaman.',
      category: 'Dasar',
      readTime: '5 menit baca',
      directAnswer:
        'Kompresi gambar menyandikan data visual memakai byte lebih sedikit dengan menghapus pola piksel berulang (lossless) atau detail warna halus yang sulit terlihat mata (lossy) sehingga pemuatan web lebih cepat.',
      sections: [
        {
          heading: 'Bagaimana Kompresi Mengecilkan Ukuran File',
          paragraphs: [
            'Foto 12 MP mentah memakan sekitar 36 MB data piksel. Encoder mengelompokkan warna serupa, memisahkan kecerahan dari pergeseran warna halus, dan menghapus metadata EXIF berat seperti GPS serta pratinjau kamera.',
          ],
        },
        {
          heading: 'Kompresi Lossy vs Lossless',
          paragraphs: ['Setiap alur memilih antara dua metode utama:'],
          bullets: [
            'Lossless (PNG, Lossless WebP, optimasi XML SVG): memulihkan setiap piksel atau vektor secara identik—cocok untuk logo, tangkapan layar UI, dan diagram.',
            'Lossy (JPG/JPEG, Lossy WebP, AVIF): memangkas ukuran foto hingga 60%–90% sambil menjaga tampilan visual tetap jernih.',
          ],
        },
        {
          heading: 'Kompresi vs. Mengubah Ukuran vs. Konversi Format',
          paragraphs: [
            'Kompresi mengefisienkan penyandian tanpa mengubah lebar dan tinggi piksel. Mengubah ukuran memangkas dimensi total (misalnya dari 4000×3000px menjadi 1200×900px). Konversi mengganti codec gambar (misalnya PNG ke WebP atau AVIF).',
            'Untuk target ketat seperti 50 KB atau 100 KB, memadukan penurunan dimensi wajar dengan penyetelan kualitas menjaga ketajaman jauh lebih baik.',
          ],
        },
      ],
      table: {
        caption: 'Perbandingan Kompresi Lossy vs Lossless',
        headers: ['Atribut', 'Lossy (JPG, WebP, AVIF)', 'Lossless (PNG, SVG, Lossless WebP)'],
        rows: [
          ['Pengurangan Umum', '60% – 92% pada foto', '10% – 55% (lebih besar dengan palet)'],
          ['Presisi Piksel', 'Pendekatan perseptual', '100% identik (piksel/vektor)'],
          ['Cocok Untuk', 'Foto, potret, gradien', 'Logo, teks tajam, ilustrasi'],
          ['Transparansi', 'WebP & AVIF ya · JPG tidak', 'Ya (alpha channel penuh / SVG)'],
        ],
      },
      relatedLabels: ['Coba Kompresor Gambar', 'Baca: JPG vs PNG vs WebP', 'Jaga Kualitas Visual'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG vs PNG vs WebP: Format Gambar Mana yang Sebaiknya Dipilih?',
      metaDescription:
        'Bandingkan ukuran file, transparansi, kualitas, dan skenario terbaik antara JPG, PNG, WebP, AVIF, dan SVG.',
      category: 'Format',
      readTime: '6 menit baca',
      directAnswer:
        'Pilih WebP (atau AVIF) untuk kecepatan website dan transparansi ringan, JPG untuk foto dan formulir portal ketat, PNG untuk screenshot berteks tajam, serta SVG untuk logo vektor yang selalu tajam di ukuran apa pun.',
      sections: [
        {
          heading: 'Mengapa File PNG Lebih Besar dari JPG?',
          paragraphs: [
            'Foto kamera memiliki gradasi dan noise kontinu yang harus disimpan utuh oleh PNG lossless, sehingga ukurannya sering 4× hingga 10× lebih besar dari JPG.',
            'Sebaliknya, logo dengan sedikit warna datar terkompresi sangat rapat di PNG tanpa bercak artefak di sekitar garis teks.',
          ],
        },
        {
          heading: 'Format Mana yang Menghasilkan File Terkecil?',
          paragraphs: [
            'Di antara format web populer, WebP menghemat 25%–35% dibanding JPG dan 60%–80% dibanding PNG fotografis sambil mempertahankan transparansi. Format generasi baru AVIF mampu menghemat 20%–30% lebih jauh pada foto web jika didukung.',
          ],
        },
        {
          heading: 'Format Lainnya (SVG, AVIF, BMP, GIF, HEIC, TIFF)',
          paragraphs: [
            'ImageCompressPlus mengoptimalkan markup vektor SVG secara lokal tanpa rasterisasi, mengonversi BMP tak terkompresi maupun GIF statis satu frame menjadi WebP/PNG/JPG, dan mendukung encoding AVIF asli di browser modern dengan cadangan WebP transparan.',
          ],
        },
      ],
      table: {
        caption: 'Matriks Pemilihan Format',
        headers: ['Format', 'Kompresi', 'Transparansi', 'Kegunaan Terbaik'],
        rows: [
          ['JPG / JPEG', 'Lossy', 'Tidak', 'Foto, portal pendaftaran, lampiran email'],
          ['PNG', 'Lossless', 'Ya', 'Logo, tangkapan layar teks kecil, stiker transparan'],
          ['WebP', 'Lossy & Lossless', 'Ya', 'Website, Core Web Vitals, toko online'],
          ['AVIF', 'Lossy & Lossless', 'Ya', 'Fotografi web generasi baru & banner super ringan'],
          ['SVG', 'Vektor XML', 'Ya', 'Logo perusahaan, ikon UI, diagram skalabel'],
        ],
      },
      relatedLabels: ['Kompresor JPG', 'Kompresor PNG', 'Kompresor WebP', 'Pengoptimal SVG'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'Cara Memilih Pengaturan Kualitas Tanpa Merusak Ketajaman Visual',
      metaDescription:
        'Panduan praktis memilih persentase kualitas JPG dan WebP, menghindari penyimpanan ulang berulang, agar target KB tercapai jernih.',
      category: 'Optimasi',
      readTime: '6 menit baca',
      directAnswer:
        'Mulailah di kisaran kualitas 78%–85% untuk JPG atau WebP, perkecil foto 4000px+ ke lebar tampilan nyata, lalu cek detail memakai slider Sebelum/Sesudah.',
      sections: [
        {
          heading: 'Penyesuaian Dimensi Lebih Baik daripada Kualitas Ekstrem',
          paragraphs: [
            'Memaksa foto 4000×3000px ke 50KB pada kualitas 10% menimbulkan kotak pecah; menurunkan ke ~800×600px menjaga kualitas ~75% tetap bersih.',
            'Menurunkan dari 95%–100% ke 82% biasanya memotong ukuran file hingga separuhnya tanpa perbedaan berarti di layar.',
          ],
          bullets: [
            'Selalu mulai kompresi dari foto asli beresolusi tinggi, bukan thumbnail yang sudah terkompresi.',
            'Periksa teks dan gradasi langit lewat slider Sebelum/Sesudah.',
            'Gunakan WebP untuk website agar lebih hemat 25%–35% dibanding JPG.',
          ],
        },
      ],
      table: {
        caption: 'Tingkat Kualitas yang Disarankan',
        headers: ['Kualitas', 'Tampilan Visual', 'Perkiraan Hemat', 'Penggunaan Terbaik'],
        rows: [
          ['88% – 92%', 'Hampir identik dengan asli', '30% – 45%', 'Portofolio foto dan pratinjau cetak'],
          ['78% – 85%', 'Ketajaman harian optimal', '55% – 75%', 'Banner website, toko online, blog'],
          ['68% – 76%', 'Efisien untuk batas KB ketat', '75% – 85%', 'Portal 50–100 KB dan lampiran email'],
        ],
      },
      faqsHeading: 'Pertanyaan Seputar Kualitas Kompresi',
      faqs: [
        {
          q: 'Berapa persentase kualitas JPG terbaik tanpa penurunan terlihat?',
          a: 'Antara 78% dan 84%, sebagian besar foto tampak sama tajamnya dengan 95% di layar normal dengan ukuran file setengah lebih kecil.',
        },
        {
          q: 'Bisakah JPG buram dikembalikan tajam dengan menyimpan ulang di 100%?',
          a: 'Tidak. Artefak kompresi lossy tidak dapat dipulihkan; selalu kompres ulang dari file master asli.',
        },
        {
          q: 'Kapan penyesuaian dimensi otomatis sebaiknya dimatikan?',
          a: 'Matikan jika portal unggahan mewajibkan dimensi piksel tepat (misalnya 1200×630px).',
        },
      ],
      relatedLabels: ['Kompres ke 50 KB', 'Kompres ke 100 KB', 'Pengubah Ukuran Gambar', 'Kalkulator Rasio'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Cara Kompres Gambar di Windows, Mac, iPhone, dan Android',
      metaDescription:
        'Langkah cepat mengecilkan ukuran gambar ke batas KB tepat di berbagai perangkat tanpa menginstal aplikasi tambahan.',
      category: 'Perangkat',
      readTime: '6 menit baca',
      directAnswer:
        'Aplikasi bawaan perangkat jarang bisa menetapkan batas tepat seperti 50KB atau 100KB. Kompresor browser kami bekerja seragam di semua perangkat.',
      sections: [
        {
          heading: 'Langsung di Browser Mana Saja',
          paragraphs: [
            'Buka lewat Chrome, Edge, atau Safari di laptop maupun HP—masukkan target KB atau seret seluruh folder, lalu proses berlangsung lokal tanpa mengunggah foto.',
            'Di iPhone Safari, foto HEIC yang dipilih dari galeri otomatis siap dikompres ke JPG, PNG, atau WebP.',
          ],
          bullets: [
            'Tidak perlu menginstal aplikasi desktop maupun mobile.',
            'KTP, paspor, dan tanda tangan tetap berada di RAM perangkat.',
            'Antarmuka seragam di Windows, macOS, Linux, iOS, dan Android.',
          ],
        },
      ],
      table: {
        caption: 'Aplikasi Bawaan vs Kompresor Browser',
        headers: ['Fitur', 'Photos / Preview', 'ImageCompressPlus'],
        rows: [
          ['Target KB Tepat (50KB / 100KB)', 'Perkiraan manual', 'Pencarian otomatis presisi'],
          ['Folder & Unduh ZIP', 'Simpan satu per satu', 'ZIP lokal satu klik'],
          ['Output WebP & AVIF', 'Terbatas', 'Bawaan di browser'],
        ],
      },
      faqsHeading: 'Pertanyaan Lintas Perangkat',
      faqs: [
        {
          q: 'Bisakah mengompres foto HEIC iPhone langsung di Safari?',
          a: 'Ya, saat memilih foto lewat Safari di iOS, sistem menyediakan data gambar siap kompres ke JPG atau WebP.',
        },
        {
          q: 'Apakah berjalan di Chromebook dan Linux?',
          a: 'Ya, semua browser modern yang mendukung Canvas dan Web Workers dapat menjalankannya secara lokal.',
        },
        {
          q: 'Di mana file hasil kompresi disimpan?',
          a: 'Langsung di folder Unduhan perangkat Anda melalui download Blob lokal.',
        },
      ],
      relatedLabels: ['Panduan iPhone & Android', 'Panduan Windows & Mac', 'Privasi Tanpa Unggah'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'Cara Mengompres Banyak Gambar Sekaligus (Alur Batch)',
      metaDescription:
        'Pelajari cara mengompres puluhan gambar JPG, PNG, dan WebP secara lokal dengan target KB masing-masing dan unduhan ZIP.',
      category: 'Alur Kerja',
      readTime: '5 menit baca',
      directAnswer:
        'Tarik banyak gambar atau satu folder sekaligus, pilih target global atau target berbeda per gambar, jalankan kompresi Web Worker, lalu unduh satu file ZIP lokal.',
      sections: [
        {
          heading: 'Target Seragam vs Target per Berkas',
          paragraphs: [
            'Atur 20KB untuk tanda tangan dan 200KB untuk dokumen dalam satu antrean yang sama, atau pakai satu target 120KB untuk galeri toko online. Worker memproses dua file sekaligus dan segera membebaskan memori sementara.',
          ],
          bullets: [
            'Indikator progres tiap file dan tombol batal kapan saja.',
            'Ringkasan total ukuran awal, hasil akhir, dan penghematan.',
            'ZIP dirakit lokal menjaga struktur subfolder.',
          ],
        },
      ],
      table: {
        caption: 'Pilihan Alur Kompresi Batch',
        headers: ['Skenario', 'Mode Disarankan', 'Target', 'Format'],
        rows: [
          ['Katalog toko online', 'Optimasi Web', '100–150 KB seragam', 'WebP atau JPG'],
          ['Berkas lamaran & visa', 'Ukuran Target (≤)', 'Kustom tiap baris', 'JPG / JPEG'],
          ['Cadangan foto kamera', 'Kontrol Kualitas (82%)', 'Tanpa batas KB ketat', 'Asli'],
        ],
      },
      faqsHeading: 'Pertanyaan Kompresi Batch',
      faqs: [
        {
          q: 'Berapa banyak gambar yang bisa dikompres sekaligus?',
          a: 'Tidak ada batas unggahan server; browser modern menangani puluhan file hingga 50 MB per gambar dengan stabil.',
        },
        {
          q: 'Bisakah mengatur batas KB berbeda di satu antrean?',
          a: 'Ya, klik Atur target per gambar pada baris mana pun di antrean.',
        },
        {
          q: 'Apakah membuat file ZIP mengunggah gambar?',
          a: 'Tidak, arsip ZIP dibuat sepenuhnya di memori browser Anda.',
        },
      ],
      relatedLabels: ['Buka Kompresor Massal', 'Optimalkan Foto Produk', 'Panduan Portal Pendaftaran'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'Cara Efektif Mengecilkan Ukuran File PNG dan WebP',
      metaDescription:
        'Mengapa file PNG berukuran besar dan metode praktis memperkecil aset PNG transparan serta WebP untuk web.',
      category: 'Teknis',
      readTime: '6 menit baca',
      directAnswer:
        'Untuk mengecilkan PNG transparan tanpa mengubah format, aktifkan optimasi palet warna dan perkecil dimensi berlebih. Untuk gambar web, beralih ke WebP menghemat 60%–85%.',
      sections: [
        {
          heading: 'Kapan Tetap PNG dan Kapan Beralih ke WebP',
          paragraphs: [
            'Optimasi palet warna menekan entropi DEFLATE sambil mempertahankan tepi transparan tetap tajam. Pertahankan PNG untuk portal lama yang menolak WebP; gunakan WebP berkualitas 78%–84% untuk semua website modern.',
          ],
          bullets: [
            'Perkecil tangkapan layar beresolusi 3000px sebelum diunggah ke web.',
            'Gunakan SVG untuk logo vektor sederhana.',
            'Periksa bayangan semi-transparan di pratinjau Sebelum/Sesudah.',
          ],
        },
      ],
      table: {
        caption: 'Perbandingan Metode Optimasi PNG & WebP',
        headers: ['Metode', 'Format', 'Perkiraan Hemat', 'Transparansi'],
        rows: [
          ['Optimasi palet PNG', '.png', '35% – 65%', 'Ya'],
          ['Ubah ukuran PNG', '.png', '40% – 85%', 'Ya'],
          ['PNG → WebP (80%–84%)', '.webp', '60% – 85%', 'Ya'],
        ],
      },
      faqsHeading: 'Pertanyaan PNG & WebP',
      faqs: [
        {
          q: 'Mengapa file PNG hampir tidak mengecil tanpa optimasi palet?',
          a: 'Karena PNG standar bersifat lossless. Aktifkan optimasi palet, perkecil dimensi, atau konversi ke WebP.',
        },
        {
          q: 'Apakah mengubah PNG ke WebP menghapus latar transparan?',
          a: 'Tidak, WebP mendukung kanal alfa transparansi penuh.',
        },
        {
          q: 'Apakah semua browser modern mendukung WebP?',
          a: 'Ya, Chrome, Safari, Firefox, Edge, iOS, dan Android mendukung WebP secara native.',
        },
      ],
      relatedLabels: ['Buka Kompresor PNG', 'Buka Kompresor WebP', 'Pengoptimal SVG'],
    },
  },
};

export function getLocalizedGuideArticles(locale: LocaleCode = 'en'): GuideArticle[] {
  if (locale === 'en') {
    return GUIDE_ARTICLES;
  }

  const localePatches = GUIDE_TRANSLATIONS[locale];
  return GUIDE_ARTICLES.map((base) => {
    const patch =
      localePatches?.[base.slug] ??
      (base.slug === 'image-compression-faq-and-ratio-guide'
        ? FAQ_GUIDE_TRANSLATIONS[locale]
        : base.slug === 'image-compression-benchmarks'
          ? BENCHMARK_GUIDE_TRANSLATIONS[locale]
          : undefined);
    if (!patch) {
      return {
        ...base,
        relatedLinks: base.relatedLinks.map((l) => ({
          href: localizePath(l.href, locale),
          label: l.label,
        })),
      };
    }

    return {
      ...base,
      title: patch.title,
      metaDescription: patch.metaDescription,
      category: patch.category,
      readTime: patch.readTime,
      directAnswer: patch.directAnswer,
      sections: patch.sections,
      table: patch.table,
      faqsHeading: patch.faqsHeading ?? base.faqsHeading,
      faqs: patch.faqs ?? base.faqs,
      relatedLinks: base.relatedLinks.map((link, idx) => ({
        href: localizePath(link.href, locale),
        label: patch.relatedLabels[idx] || link.label,
      })),
    };
  });
}

export function getLocalizedGuideBySlug(
  slug: string,
  locale: LocaleCode = 'en',
): GuideArticle | undefined {
  return getLocalizedGuideArticles(locale).find((a) => a.slug === slug);
}
