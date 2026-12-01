import type { LocaleCode } from './locales';
import type { FormatPageProfile } from '../data/formatPages';
import type { UseCaseProfile } from '../data/useCasePages';

type NonEnglishLocale = Exclude<LocaleCode, 'en'>;

export type ExtraFormatPatch = Omit<FormatPageProfile, 'slug' | 'formatName' | 'outputFormat'>;
export type ExtraUseCasePatch = Omit<
  UseCaseProfile,
  'slug' | 'presetMode' | 'presetTargetKb' | 'presetFormat' | 'presetQuality'
>;

export const EXTRA_FORMAT_TRANSLATIONS: Record<NonEnglishLocale, Record<string, ExtraFormatPatch>> = {
  es: {
    'compress-svg': {
      title: 'Optimizador SVG Online — Reducir Tamaño SVG Vectorial Sin Pixelar',
      metaDescription:
        'Reduce el tamaño de archivos SVG localmente en tu navegador sin rasterizar. Elimina comentarios XML, metadatos y decimales sobrantes.',
      h1: 'Optimizador Vectorial SVG y Reductor de Peso',
      directAnswer:
        'SVG es código XML vectorial en lugar de píxeles. Limpiar comentarios, metadatos de editores (Illustrator/Inkscape), grupos vacíos y decimales extra reduce su tamaño entre 15% y 55% manteniendo nitidez infinita.',
      howItWorks:
        'Deja el formato de salida en "Mantener formato original" al soltar archivos .svg. ImageCompressPlus limpia el XML localmente sin rasterizar, o bien permite convertir a PNG, WebP o JPG si lo necesitas.',
      limitations: [
        'Ilustraciones muy complejas con miles de nodos no bajan a pocos KB solo con limpieza XML sin simplificar trazados.',
        'El límite en KB aplica a formatos raster (JPG, PNG, WebP, AVIF); el peso de SVG depende de sus nodos XML.',
      ],
      bestUseCases: [
        'Logotipos, iconos de interfaz e ilustraciones vectoriales web',
        'Aligerar gráficos SVG insertados directamente en HTML',
        'Exportar iconos SVG a PNG o WebP limpios cuando un portal lo exige',
      ],
      faqs: [
        {
          q: '¿Optimizar un SVG reduce su calidad o nitidez?',
          a: 'No. Al seguir siendo matemáticas vectoriales en lugar de píxeles, el SVG optimizado mantiene nitidez perfecta en cualquier zoom o pantalla Retina.',
        },
        {
          q: '¿Puedo convertir un icono SVG a PNG o WebP aquí?',
          a: 'Sí. Carga tu archivo .svg y selecciona PNG o WebP en el menú de Formato de Salida para renderizarlo localmente.',
        },
      ],
    },
    'compress-avif': {
      title: 'Compresor AVIF Online — Reducir Imágenes AVIF para Web Rápida',
      metaDescription:
        'Comprime imágenes AVIF o convierte JPG/PNG/WebP a AVIF ligero directamente en tu navegador. Hasta 50% más ligero que JPG.',
      h1: 'Compresor y Optimizador de Imágenes AVIF',
      directAnswer:
        'AVIF ofrece archivos notablemente más pequeños que JPG y hasta un 20%–30% menores que WebP con idéntica calidad visual, incluyendo transparencia alfa.',
      howItWorks:
        'ImageCompressPlus decodifica AVIF de forma nativa y utiliza codificación AVIF del navegador cuando está disponible (Chrome/Firefox). Si tu navegador no codifica AVIF (como versiones antiguas de Safari), usa WebP con aviso transparente.',
      limitations: [
        'No todos los navegadores exponen codificación nativa AVIF en Canvas; nuestro motor lo detecta automáticamente y usa WebP como respaldo si falta.',
        'Portales oficiales, formularios y clientes de correo aún suelen exigir JPG o PNG.',
      ],
      bestUseCases: [
        'Imágenes hero de carga ultrarrápida y portafolios fotográficos',
        'Sitios modernos enfocados en mínimo ancho de banda y Core Web Vitals',
        'Ajustar archivos .avif existentes a un límite exacto en KB',
      ],
      faqs: [
        {
          q: '¿AVIF pesa menos que WebP y JPG?',
          a: 'En la mayoría de fotografías, sí: AVIF logra entre 20%–30% menos peso que WebP y 40%–50% menos que JPG con claridad equivalente.',
        },
        {
          q: '¿Qué pasa si mi navegador no soporta codificar AVIF?',
          a: 'El motor comprueba el soporte real y guarda automáticamente en WebP ligero informándote de forma transparente.',
        },
      ],
    },
    'compress-bmp': {
      title: 'Compresor BMP Online — Reducir Bitmaps .BMP Sin Subir Archivos',
      metaDescription:
        'Comprime pesados mapas de bits .bmp en tu navegador convirtiéndolos a WebP, JPG o PNG ligero, ahorrando más del 85% de espacio.',
      h1: 'Compresor BMP y Conversor Web Rápido',
      directAnswer:
        'Los archivos BMP guardan píxeles sin comprimir y ocupan varios megabytes. Decodificar BMP localmente y guardarlo como WebP, JPG o PNG reduce su peso entre un 75% y un 95%.',
      howItWorks:
        'Suelta cualquier archivo .bmp. El navegador lo lee localmente vía Canvas y lo exporta como WebP ligero (por defecto), JPG o PNG según tu meta en KB.',
      limitations: [
        'Los navegadores no escriben archivos .bmp sin comprimir de salida; la exportación se guarda en WebP, JPG o PNG compacto.',
      ],
      bestUseCases: [
        'Reducir capturas pesadas de Windows o escaneos antiguos en .bmp',
        'Preparar bitmaps heredados para web o envío por correo',
      ],
      faqs: [
        {
          q: '¿Por qué los archivos BMP pesan tanto frente a JPG o PNG?',
          a: 'BMP guarda cada píxel RGB fila por fila sin compresión matemática, mientras JPG, PNG y WebP empaquetan los datos eficientemente.',
        },
      ],
    },
    'compress-gif': {
      title: 'Reductor GIF Online — Comprimir GIF Estáticos a WebP o PNG',
      metaDescription:
        'Reduce el tamaño de archivos GIF estáticos en tu navegador convirtiendo a WebP o PNG optimizado. Aviso honesto sobre GIFs animados.',
      h1: 'Reductor de Peso GIF y Guía de Fotogramas',
      directAnswer:
        'Los GIF estáticos de un solo fotograma se comprimen entre un 50% y un 85% al guardarse localmente como WebP moderno o PNG con paleta optimizada.',
      howItWorks:
        'ImageCompressPlus inspecciona la cabecera del GIF localmente. Los GIF estáticos se comprimen a WebP, PNG o JPG; los GIF animados multifotograma se detectan y se avisan sin destruir su animación.',
      limitations: [
        'Los GIF animados multifotograma no se aplastan silenciosamente en Canvas; mostramos una advertencia clara para evitar pérdida de animación.',
        'GIF se limita a 256 colores; las fotografías se ven más nítidas en WebP o JPG.',
      ],
      bestUseCases: [
        'Modernizar iconos y diagramas antiguos .gif de un fotograma hacia WebP/PNG',
        'Comprobar localmente si un GIF es estático o animado',
      ],
      faqs: [
        {
          q: '¿Por qué se advierte sobre GIFs animados?',
          a: 'Canvas estándar solo captura el primer fotograma de un GIF animado. Para no borrar fotogramas en silencio, te avisamos de forma explícita.',
        },
      ],
    },
    'compress-heic': {
      title: 'Cómo Comprimir Fotos HEIC de iPhone y Mac (Guía Honesta)',
      metaDescription:
        '¿Necesitas comprimir imágenes HEIC de iPhone? Conoce los límites reales del navegador y el método sin subidas para reducir fotos iOS a KB exactos.',
      h1: 'Comprimir Imágenes HEIC de iPhone a KB Exactos',
      directAnswer:
        'Safari en iOS y macOS abre fotos del carrete como flujo compatible, pero Chrome, Firefox y Edge en escritorio no decodifican cabeceras .heic crudas por restricciones de códec HEVC.',
      howItWorks:
        'En iPhone/iPad, elige la foto desde Safari en la Fototeca y iOS entrega automáticamente una copia JPG/PNG lista para comprimir a 20 KB, 50 KB o 100 KB. En Windows o Chrome de escritorio, expórtala primero a JPG y cómpremela aquí localmente.',
      limitations: [
        'Chrome, Firefox y Edge en escritorio rechazan archivos .heic directos porque JavaScript Canvas no expone decodificadores HEVC por hardware.',
      ],
      bestUseCases: [
        'Reducir fotos de iPhone de 48 MP a 100 KB–500 KB para trámites y visados',
        'Configurar Cámara → Formatos → Más compatible en iPhone para flujos JPG universales',
      ],
      faqs: [
        {
          q: '¿Por qué muchas webs rechazan archivos HEIC?',
          a: 'HEIC utiliza compresión HEVC con licencias que la mayoría de navegadores de escritorio no decodifican nativamente.',
        },
      ],
    },
    'compress-tiff': {
      title: 'Guía de Compresión TIFF — Preparar Escaneos Pesados para Web y Trámites',
      metaDescription:
        'Descubre por qué los navegadores no abren TIFF crudos y cómo exportar y comprimir escaneos TIFF pesados a límites exactos en KB.',
      h1: 'Comprimir Archivos TIFF Pesados para Web y Portales',
      directAnswer:
        'TIFF es un formato de impresión y escáner que suele pesar de 10 MB a 100 MB+. Dado que los navegadores web no decodifican TIFF multipágina, expórtalo una vez a PNG o JPG y luego ajústalo aquí al tamaño en KB exacto.',
      howItWorks:
        'En Vista Previa de Mac (Archivo → Exportar) o Fotos en Windows (Guardar como JPG/PNG), guarda una copia sin recortar en exceso y arrástrala al compresor para bajar a 100 KB o 200 KB.',
      limitations: [
        'Los motores de imagen nativos de Chrome, Edge y Firefox no soportan variantes TIFF (LZW, PackBits, CMYK).',
      ],
      bestUseCases: [
        'Preparar diplomas y certificados escaneados a 600 PPP para solicitudes online',
        'Aligerar pruebas de imprenta para revisar por correo',
      ],
      faqs: [
        {
          q: '¿Por qué TIFF no es apto para subir directamente a formularios web?',
          a: 'Los archivos TIFF no están optimizados para transferencia web y no son compatibles con los navegadores estándar.',
        },
      ],
    },
  },
  pt: {
    'compress-svg': {
      title: 'Otimizador SVG Online — Reduzir Tamanho de SVG Vetorial Sem Pixelar',
      metaDescription:
        'Reduza o tamanho de arquivos SVG localmente no navegador sem rasterizar. Remova comentários XML, metadados e decimais extras.',
      h1: 'Otimizador Vetorial SVG e Redutor de Arquivo',
      directAnswer:
        'SVG é código vetorial XML em vez de pixels. Remover comentários XML, metadados de editores e casas decimais excessivas corta de 15% a 55% do arquivo mantendo nitidez infinita.',
      howItWorks:
        'Mantenha o formato de saída em "Manter formato original" ao soltar arquivos .svg. O ImageCompressPlus limpa o XML localmente, ou converte para PNG/WebP/JPG se você escolher outro formato.',
      limitations: [
        'Ilustrações muito complexas com milhares de nós exigem simplificação manual de caminhos no editor vetorial.',
        'O limite em KB aplica-se a saídas raster (JPG, PNG, WebP, AVIF); o tamanho SVG depende da estrutura XML.',
      ],
      bestUseCases: [
        'Logotipos, ícones de UI e ilustrações vetoriais para web',
        'Reduzir peso de SVGs embutidos em páginas HTML',
        'Converter vetores SVG para PNG ou WebP para portais',
      ],
      faqs: [
        {
          q: 'Otimizar um SVG reduz a qualidade visual?',
          a: 'Não. Como permanece código vetorial matemático, o SVG limpo mantém nitidez perfeita em qualquer zoom ou tela Retina.',
        },
      ],
    },
    'compress-avif': {
      title: 'Compressor AVIF Online — Reduzir Imagens AVIF para Sites Rápidos',
      metaDescription:
        'Comprima imagens AVIF ou converta JPG/PNG/WebP para AVIF compacto no navegador. Até 50% menor que JPG.',
      h1: 'Compressor e Otimizador de Imagens AVIF',
      directAnswer:
        'O formato AVIF gera arquivos bem menores que JPG e frequentemente 20%–30% menores que WebP na mesma nitidez visual, com suporte a transparência alfa.',
      howItWorks:
        'Decodificamos AVIF nativamente e usamos o codificador AVIF do navegador quando disponível (Chrome/Firefox). Em navegadores sem suporte a escrita AVIF, aplicamos fallback transparente para WebP.',
      limitations: [
        'Nem todos os navegadores possuem codificador Canvas AVIF nativo; nesse caso salvamos em WebP com aviso transparente.',
        'Portais oficiais e sistemas de e-mail ainda exigem JPG ou PNG.',
      ],
      bestUseCases: [
        'Banners hero ultrarrápidos e portfólios fotográficos',
        'Sites focados em mínimo consumo de dados e Core Web Vitals',
      ],
      faqs: [
        {
          q: 'AVIF é menor que WebP e JPG?',
          a: 'Na maioria das fotos, sim: 20%–30% menor que WebP e até 50% menor que JPEG na mesma qualidade perceptual.',
        },
      ],
    },
    'compress-bmp': {
      title: 'Compressor BMP Online — Reduzir Bitmaps .BMP no Navegador',
      metaDescription:
        'Comprima arquivos .bmp pesados localmente convertendo para WebP, JPG ou PNG compacto, economizando mais de 85% de espaço.',
      h1: 'Compressor BMP e Conversor Web',
      directAnswer:
        'Arquivos BMP armazenam pixels brutos sem compressão. Converter BMP localmente para WebP, JPG ou PNG reduz imediatamente 75%–95% do peso.',
      howItWorks:
        'Solte qualquer .bmp. O navegador decodifica via HTML5 Canvas e exporta em WebP (padrão), JPG ou PNG no tamanho desejado.',
      limitations: [
        'Navegadores não gravam arquivos .bmp sem compressão na saída; a descarga é salva em WebP, JPG ou PNG.',
      ],
      bestUseCases: ['Reduzir capturas de tela e scans antigos em .bmp para web ou e-mail'],
      faqs: [
        {
          q: 'Por que arquivos BMP são tão grandes?',
          a: 'O BMP armazena valores RGB linha por linha sem compactação matemática.',
        },
      ],
    },
    'compress-gif': {
      title: 'Redutor GIF Online — Comprimir GIFs Estáticos para WebP ou PNG',
      metaDescription:
        'Reduza o tamanho de GIFs estáticos no navegador convertendo para WebP ou PNG otimizado com transparência técnica sobre animação.',
      h1: 'Redutor de Tamanho GIF e Guia de Quadros',
      directAnswer:
        'GIFs estáticos de quadro único diminuem de 50% a 85% quando salvos localmente como WebP ou PNG otimizado.',
      howItWorks:
        'Inspecionamos os blocos do cabeçalho GIF no navegador. GIFs estáticos são convertidos com segurança; GIFs animados com vários quadros recebem aviso claro sem perder os quadros.',
      limitations: [
        'GIFs animados multi-quadro não são achatados silenciosamente em Canvas; avisamos quando um GIF possui animação.',
      ],
      bestUseCases: ['Modernizar ícones e gráficos estáticos .gif antigos para PNG ou WebP'],
      faqs: [
        {
          q: 'Por que o sistema avisa sobre GIFs animados?',
          a: 'O Canvas padrão lê apenas o primeiro quadro; preferimos alertar honestamente em vez de destruir a animação.',
        },
      ],
    },
    'compress-heic': {
      title: 'Como Comprimir Fotos HEIC do iPhone e Mac (Guia Realista)',
      metaDescription:
        'Precisa comprimir fotos HEIC do iPhone? Entenda os limites do navegador e como converter e comprimir para KB exatos sem servidor.',
      h1: 'Comprimir Imagens HEIC do iPhone para KB Exatos',
      directAnswer:
        'O Safari no iOS e macOS fornece cópia compatível direto da Fototeca, mas Chrome, Firefox e Edge no desktop não decodificam cabeçalhos .heic brutos nativamente.',
      howItWorks:
        'No iPhone, abra no Safari e escolha da Fototeca para comprimir direto para 50 KB ou 100 KB. No Windows, salve como JPG no aplicativo Fotos primeiro e comprima aqui.',
      limitations: [
        'Navegadores desktop como Chrome e Edge rejeitam bytes .heic puros por falta de decodificador HEVC exposto ao Canvas.',
      ],
      bestUseCases: ['Reduzir fotos 48 MP do iPhone para editais, passaportes e vagas online'],
      faqs: [
        {
          q: 'Posso comprimir fotos direto do iPhone sem app?',
          a: 'Sim, pelo Safari no iPhone ao selecionar na Fototeca, o iOS converte o fluxo automaticamente para o compressor.',
        },
      ],
    },
    'compress-tiff': {
      title: 'Guia de Compressão TIFF — Preparar Digitalizações Pesadas para Web',
      metaDescription:
        'Saiba por que navegadores não abrem TIFF nativamente e como exportar e comprimir arquivos TIFF pesados para limites exatos em KB.',
      h1: 'Comprimir Arquivos TIFF para Web e Portais',
      directAnswer:
        'TIFF é um formato pesado de gráfica e scanner (10–100 MB+). Exporte uma vez para PNG ou JPG no computador e depois use o ImageCompressPlus para acertar o limite exato em KB.',
      howItWorks:
        'Exporte do Preview (Mac) ou Fotos (Windows) para JPG ou PNG preservando resolução, e comprima aqui para 100 KB ou 200 KB.',
      limitations: ['Navegadores padrão não decodificam contêineres TIFF CMYK/LZW diretamente no navegador.'],
      bestUseCases: ['Preparar diplomas e documentos digitalizados para upload em portais'],
      faqs: [
        {
          q: 'Por que portais rejeitam arquivos TIFF?',
          a: 'Arquivos TIFF não são comprimidos para entrega web nem exibidos nativamente pelos navegadores comuns.',
        },
      ],
    },
  },
  fr: {
    'compress-svg': {
      title: 'Optimiseur SVG en Ligne — Réduire le Poids d’un SVG Vectoriel',
      metaDescription:
        'Allégez vos fichiers SVG localement dans votre navigateur sans pixellisation : suppression des commentaires XML, métadonnées et décimales superflues.',
      h1: 'Optimiseur Vectoriel SVG & Réducteur de Taille',
      directAnswer:
        'Le format SVG repose sur du code XML vectoriel. Nettoyer commentaires, métadonnées d’éditeur, groupes vides et décimales excessives réduit le poids de 15% à 55% tout en gardant une netteté infinie.',
      howItWorks:
        'Laissez le format de sortie sur "Conserver le format d’origine" avec vos fichiers .svg : le minificateur XML local nettoie le code sans pixellisation, sauf si vous choisissez PNG, WebP ou JPG.',
      limitations: [
        'Les illustrations contenant des milliers de tracés nécessitent une simplification géométrique dans un éditeur vectoriel.',
        'La cible en Ko concerne les formats matriciels (JPG, PNG, WebP, AVIF) ; un SVG dépend uniquement de son balisage XML.',
      ],
      bestUseCases: [
        'Logos, icônes d’interface et illustrations vectorielles',
        'Alléger le code SVG intégré directement dans les pages HTML',
        'Convertir proprement un SVG en PNG ou WebP pour les portails',
      ],
      faqs: [
        {
          q: 'L’optimisation SVG dégrade-t-elle la netteté ?',
          a: 'Non. Comme le fichier reste mathématiquement vectoriel, il reste parfaitement net quel que soit le niveau de zoom ou l’écran.',
        },
      ],
    },
    'compress-avif': {
      title: 'Compresseur AVIF en Ligne — Images AVIF Ultra-Légères',
      metaDescription:
        'Compressez des images AVIF ou convertissez JPG/PNG/WebP vers AVIF directement dans votre navigateur (jusqu’à 50% plus léger que JPG).',
      h1: 'Compresseur & Optimiseur d’Images AVIF',
      directAnswer:
        'AVIF produit des images nettement plus légères que JPG et souvent 20% à 30% plus compactes que WebP à qualité égale, tout en gérant la transparence.',
      howItWorks:
        'Nous décodons AVIF nativement et encodons en AVIF si votre navigateur le permet (Chrome/Firefox). Sinon, un repli automatique vers WebP s’active avec explication claire.',
      limitations: [
        'Tous les navigateurs ne prennent pas encore en charge l’encodage Canvas AVIF ; un repli WebP est alors utilisé.',
        'Les portails administratifs et e-mails demandent généralement du JPG ou PNG.',
      ],
      bestUseCases: [
        'Bannières d’accueil ultra-rapides et galeries haute définition',
        'Sites modernes visant d’excellents Core Web Vitals',
      ],
      faqs: [
        {
          q: 'AVIF est-il plus petit que WebP et JPG ?',
          a: 'Sur la plupart des photographies, oui : souvent 20%–30% plus petit que WebP et jusqu’à 50% plus léger que JPEG.',
        },
      ],
    },
    'compress-bmp': {
      title: 'Compresseur BMP en Ligne — Alléger les Bitmaps .BMP Rapidement',
      metaDescription:
        'Compressez de lourds fichiers .bmp localement en les convertissant vers WebP, JPG ou PNG compact avec plus de 85% de gain.',
      h1: 'Compresseur BMP & Convertisseur Web',
      directAnswer:
        'Les bitmaps BMP stockent chaque pixel sans compression. Les décoder localement et les enregistrer en WebP, JPG ou PNG réduit leur poids de 75% à 95%.',
      howItWorks:
        'Déposez un fichier .bmp : votre navigateur le convertit localement en WebP (par défaut), JPG ou PNG selon votre objectif en Ko.',
      limitations: [
        'Les navigateurs ne génèrent pas de fichiers .bmp non compressés en sortie ; l’export se fait en WebP, JPG ou PNG léger.',
      ],
      bestUseCases: ['Alléger des captures Windows ou numérisations lourdes en .bmp'],
      faqs: [
        {
          q: 'Pourquoi les fichiers BMP sont-ils si volumineux ?',
          a: 'Le format BMP enregistre les pixels RVB bruts ligne par ligne sans aucune compression.',
        },
      ],
    },
    'compress-gif': {
      title: 'Réducteur GIF en Ligne — Convertir des GIF Statiques en WebP/PNG',
      metaDescription:
        'Réduisez la taille des fichiers GIF fixes dans votre navigateur en WebP ou PNG optimisé, avec avertissement honnête pour les GIF animés.',
      h1: 'Réducteur de Taille GIF & Guide d’Animation',
      directAnswer:
        'Un GIF fixe à une seule image perd de 50% à 85% de son poids lorsqu’il est enregistré en WebP ou en PNG optimisé.',
      howItWorks:
        'L’outil inspecte les blocs d’en-tête GIF localement : les GIF fixes sont allégés proprement tandis que les GIF animés déclenchent un avertissement pour préserver vos images.',
      limitations: [
        'Les GIF animés multi-images ne sont pas écrasés en une image fixe silencieusement.',
      ],
      bestUseCases: ['Convertir d’anciennes icônes GIF statiques vers PNG ou WebP léger'],
      faqs: [
        {
          q: 'Pourquoi signaler les GIF animés ?',
          a: 'Le Canvas standard ne capture que la première image ; nous vous prévenons plutôt que de supprimer l’animation.',
        },
      ],
    },
    'compress-heic': {
      title: 'Comment Compresser les Photos HEIC iPhone & Mac (Guide Honnête)',
      metaDescription:
        'Besoin de compresser des photos HEIC iPhone ? Comprenez les limites des navigateurs et la méthode locale pour atteindre une taille exacte en Ko.',
      h1: 'Compresser les Photos HEIC iPhone vers une Taille Exacte',
      directAnswer:
        'Safari sur iPhone fournit une copie JPEG/PNG compatible depuis votre photothèque, alors que Chrome, Firefox et Edge sur ordinateur ne décodent pas directement les fichiers .heic bruts.',
      howItWorks:
        'Sur iPhone, utilisez Safari et choisissez votre photo dans la Photothèque : iOS la transmet prête à compresser à 50 Ko ou 100 Ko. Sur PC Windows, exportez d’abord en JPG.',
      limitations: [
        'Les navigateurs desktop rejettent les octets .heic bruts faute de décodeur HEVC natif accessible à Canvas.',
      ],
      bestUseCases: ['Alléger des photos iPhone 48 MP pour dossiers administratifs ou CV'],
      faqs: [
        {
          q: 'Puis-je compresser une photo iPhone sans installer d’application ?',
          a: 'Oui, via Safari sur iPhone depuis la Photothèque : iOS convertit automatiquement le flux localement.',
        },
      ],
    },
    'compress-tiff': {
      title: 'Guide Compression TIFF — Préparer de Lourds Scans pour le Web',
      metaDescription:
        'Pourquoi les navigateurs n’ouvrent pas le TIFF nativement et comment exporter puis compresser un scan TIFF vers des Ko précis.',
      h1: 'Compresser de Lourds Fichiers TIFF pour Portails & Web',
      directAnswer:
        'Le format TIFF d’imprimerie pèse souvent de 10 à 100 Mo+. Exportez-le une fois en PNG ou JPG via Aperçu ou Photos puis réglez le poids exact ici.',
      howItWorks:
        'Convertissez d’abord votre master TIFF en JPG/PNG sans trop réduire, puis compressez-le dans ImageCompressPlus sous 100 Ko ou 200 Ko.',
      limitations: ['Les navigateurs web standard ne décodent pas nativement le format TIFF LZW/CMYK.'],
      bestUseCases: ['Alléger des diplômes ou actes numérisés à 600 DPI pour candidatures en ligne'],
      faqs: [
        {
          q: 'Pourquoi le TIFF est-il refusé par les sites web ?',
          a: 'TIFF n’est pas conçu pour la diffusion web et n’est pas pris en charge par Chrome, Edge ou Firefox.',
        },
      ],
    },
  },
  de: {
    'compress-svg': {
      title: 'SVG-Optimierer Online — Vektor-SVGs Ohne Qualitätsverlust verkleinern',
      metaDescription:
        'SVG-Dateigröße lokal im Browser ohne Rasterisierung reduzieren. XML-Kommentare, Editor-Metadaten und überflüssige Dezimalstellen entfernen.',
      h1: 'SVG-Vektor-Optimierer & Dateigrößen-Reduzierer',
      directAnswer:
        'SVG besteht aus XML-Vektorcode statt Pixeln. Das Entfernen von Kommentaren, Editor-Metadaten, leeren Gruppen und überlangen Dezimalstellen spart 15%–55% bei unendlicher Schärfe.',
      howItWorks:
        'Belassen Sie das Ausgabeformat bei „Originalformat beibehalten“, wenn Sie .svg-Dateien ablegen. Oder wählen Sie PNG, WebP oder JPG zum lokalen Raster-Export.',
      limitations: [
        'Sehr komplexe Illustrationen mit Tausenden Pfaden erfordern vorab eine Pfad-Vereinfachung im Vektorprogramm.',
        'KB-Zielgrößen gelten für Rasterformate; bei SVG bestimmt die XML-Komplexität die Größe.',
      ],
      bestUseCases: [
        'Firmenlogos, UI-Icons und Vektorgrafiken',
        'Verschlanken von Inline-SVG-Code in HTML-Seiten',
        'Sauberer Export von SVG zu PNG oder WebP für Upload-Portale',
      ],
      faqs: [
        {
          q: 'Verringert SVG-Optimierung die Bildschärfe?',
          a: 'Nein. Da das Ergebnis reiner Vektor bleibt, bleibt die Grafik bei jedem Zoomfaktor gestochen scharf.',
        },
      ],
    },
    'compress-avif': {
      title: 'AVIF-Kompressor Online — Moderne Web-Bilder stark komprimieren',
      metaDescription:
        'AVIF-Dateien komprimieren oder JPG/PNG/WebP direkt im Browser in schlankes AVIF umwandeln – bis zu 50% kleiner als JPG.',
      h1: 'AVIF-Bildkompressor & Optimierer',
      directAnswer:
        'AVIF liefert deutlich kleinere Dateien als JPG und oft 20%–30% kleinere Ergebnisse als WebP bei gleicher Schärfe – inklusive Transparenz.',
      howItWorks:
        'Unser Tool dekodiert AVIF nativ und nutzt natives Browser-AVIF-Encoding (Chrome/Firefox). Fehlt dieses im Browser, greift automatisch ein transparenter WebP-Fallback.',
      limitations: [
        'Nicht jeder Browser unterstützt AVIF-Canvas-Export; wir wechseln dann transparent auf WebP.',
        'Behördenportale und klassische E-Mail-Programme verlangen meist weiterhin JPG oder PNG.',
      ],
      bestUseCases: ['Ultraschnelle Hero-Bilder, Fotoportfolios und maximale Core Web Vitals'],
      faqs: [
        {
          q: 'Ist AVIF kleiner als WebP und JPG?',
          a: 'In den meisten Foto-Benchmarks ist AVIF 20%–30% kleiner als WebP und bis zu 50% kleiner als JPEG.',
        },
      ],
    },
    'compress-bmp': {
      title: 'BMP-Kompressor Online — Große .BMP-Bitmaps lokal verkleinern',
      metaDescription:
        'Verkleinern Sie unkomprimierte .bmp-Dateien direkt im Browser durch Umwandlung in WebP, JPG oder PNG – über 85% Platzersparnis.',
      h1: 'BMP-Bildkompressor & Web-Konverter',
      directAnswer:
        'Windows-BMPs speichern Pixel unkomprimiert. Das lokale Umwandeln in WebP, JPG oder PNG verringert die Dateigröße sofort um 75%–95%.',
      howItWorks:
        'Legen Sie eine .bmp-Datei ab; Ihr Browser dekodiert sie lokal per Canvas und speichert sie kompakt als WebP (Standard), JPG oder PNG.',
      limitations: [
        'Browser schreiben keine unkomprimierten .bmp-Ausgaben; Sie erhalten direkt kompakte WebP-, JPG- oder PNG-Dateien.',
      ],
      bestUseCases: ['Speicherfressende Windows-Screenshots und alte Scanner-BMPs verkleinern'],
      faqs: [
        {
          q: 'Warum sind BMP-Dateien so riesig?',
          a: 'BMP legt jeden Pixel unkomprimiert zeilenweise ab statt Farbflächen mathematisch zu packen.',
        },
      ],
    },
    'compress-gif': {
      title: 'GIF-Größenreduzierer — Statische GIFs in WebP oder PNG wandeln',
      metaDescription:
        'Verkleinern Sie statische GIFs lokal im Browser über WebP oder PNG. Ehrlicher Hinweis zu animierten Multi-Frame-GIFs.',
      h1: 'GIF-Kompressor & ehrlicher Animations-Hinweis',
      directAnswer:
        'Statische Einzelbild-GIFs schrumpfen bei Konvertierung in modernes WebP oder optimiertes PNG um 50%–85%.',
      howItWorks:
        'Wir prüfen GIF-Headerblöcke lokal: Statische GIFs werden komprimiert, während animierte Multi-Frame-GIFs klar gemeldet werden statt Frames zu verlieren.',
      limitations: [
        'Animierte GIFs mit mehreren Einzelbildern werden nicht stillschweigend auf Frame 1 reduziert.',
      ],
      bestUseCases: ['Alte statische Web-Icons auf leichtes WebP oder PNG umstellen'],
      faqs: [
        {
          q: 'Warum wird bei animierten GIFs gewarnt?',
          a: 'Ein Standard-Canvas zeichnet nur das erste Bild eines animierten GIFs – wir informieren Sie ehrlich, bevor Animation verloren geht.',
        },
      ],
    },
    'compress-heic': {
      title: 'HEIC-Fotos von iPhone & Mac komprimieren (Ehrlicher Guide)',
      metaDescription:
        'Apple iPhone HEIC-Fotos komprimieren? Verstehen Sie Browser-Grenzen und den schnellsten Weg ohne Upload auf exakte KB.',
      h1: 'iPhone HEIC-Fotos auf exakte KB komprimieren',
      directAnswer:
        'iOS Safari liefert beim Auswählen aus Fotos automatisch einen kompatiblen Stream, während Desktop-Chrome, Firefox und Edge rohe .heic-Header nicht nativ dekodieren.',
      howItWorks:
        'Wählen Sie auf dem iPhone in Safari Fotos direkt aus der Mediathek für 50 KB oder 100 KB aus. Am Windows-PC exportieren Sie HEIC vorab kurz als JPG.',
      limitations: [
        'Desktop-Chrome und Edge lehnen rohe .heic-Dateien ab, weil Canvas keinen direkten HEVC-Hardwaredecoder hat.',
      ],
      bestUseCases: ['48-MP-iPhone-Aufnahmen für Bewerbungsportale auf unter 200 KB bringen'],
      faqs: [
        {
          q: 'Kann ich iPhone-Fotos ohne App komprimieren?',
          a: 'Ja: Öffnen Sie die Seite in iOS Safari und wählen Sie Fotos aus der Mediathek.',
        },
      ],
    },
    'compress-tiff': {
      title: 'TIFF-Komprimierungs-Guide — Große Scans für Web & Portale',
      metaDescription:
        'Warum Browser TIFF nicht direkt öffnen und wie Sie große Scanner-TIFFs exportieren und auf exakte KB-Limits komprimieren.',
      h1: 'Große TIFF-Dateien für Web & Portale komprimieren',
      directAnswer:
        'TIFF-Scans belegen oft 10–100 MB+. Exportieren Sie das Dokument einmalig in Vorschau oder Fotos als PNG/JPG und bringen Sie es hier exakt auf 100 KB oder 200 KB.',
      howItWorks:
        'Öffnen Sie die TIFF-Datei in macOS Vorschau oder Windows Fotos, speichern Sie als JPG/PNG und komprimieren Sie im Tool aufs Portal-Limit.',
      limitations: ['Browser-Engines dekodieren keine CMYK- oder LZW-TIFF-Container clientseitig.'],
      bestUseCases: ['600-DPI-Zeugnisscans für Online-Bewerbungen vorbereiten'],
      faqs: [
        {
          q: 'Warum lehnen Websites TIFF-Uploads ab?',
          a: 'TIFF ist ein verlustfreies Druckformat ohne Webkompression und wird von keinem Standardbrowser direkt dargestellt.',
        },
      ],
    },
  },
  ja: {
    'compress-svg': {
      title: 'SVG最適化ツール — ベクターXMLをブラウザ内で軽量化',
      metaDescription:
        'SVGファイルをラスター化せずにブラウザで軽量化。XMLコメント・エディタ情報・不要な小数点桁数を削除し、無限の拡大鮮明度を維持します。',
      h1: 'SVGベクター最適化・容量削減ツール',
      directAnswer:
        'SVGはピクセルではなくXMLベクターコードです。XMLコメント、Illustrator等のメタデータ、空グループ、過剰な小数桁を整理するだけで画質劣化ゼロで15%〜55%削減できます。',
      howItWorks:
        '.svgファイルをドロップし出力形式を「元の形式を維持」にするとベクターのままXML軽量化を実行します。PNG/WebP/JPG変換も可能です。',
      limitations: [
        '数千パスを含むイラストはXML整理だけでは極小化できない場合があります。',
        '目標KB指定はラスター形式向けであり、SVGサイズはパス数・XML記述量に依存します。',
      ],
      bestUseCases: ['Webサイトのロゴ・UIアイコン・ベクター図解の軽量化', 'SVGからPNG/WebPへの書き出し'],
      faqs: [
        {
          q: 'SVGを最適化すると画質が荒くなりますか？',
          a: 'いいえ。ベクター数値データとして保持されるため、どれだけ拡大しても完全に滑らかです。',
        },
      ],
    },
    'compress-avif': {
      title: 'AVIF画像圧縮ツール — 次世代高圧縮フォーマットをブラウザで',
      metaDescription:
        'AVIF画像の圧縮やJPG/PNG/WebPからのAVIF変換をブラウザで実行。JPG比最大50%の軽量化と透過対応を実現します。',
      h1: 'AVIF画像圧縮・変換ツール',
      directAnswer:
        'AVIFはJPGより大幅に小さく、WebPと比べても同画質で20%〜30%軽量な次世代画像形式で、アルファ透過にも対応しています。',
      howItWorks:
        'モダンブラウザでAVIFを直接デコードし、ブラウザがAVIF書き出しに対応している場合（Chrome/Firefox等）はAVIFで、未対応時は透明にWebPへフォールバックします。',
      limitations: [
        '一部ブラウザではCanvasによるAVIF書き出しが未実装のため自動でWebP保存に切り替わります。',
        '公的申請フォームやメール添付ではJPG/PNGが引き続き推奨されます。',
      ],
      bestUseCases: ['超高速ロードのファーストビュー画像やCore Web Vitals対策'],
      faqs: [
        {
          q: 'AVIFはWebPやJPGより小さいですか？',
          a: '多くの写真でWebPより20%〜30%、JPGより40%〜50%小さいサイズを達成できます。',
        },
      ],
    },
    'compress-bmp': {
      title: 'BMP画像圧縮ツール — 大容量ビットマップを高速軽量化',
      metaDescription:
        '巨大な.bmp画像をブラウザ内でWebP・JPG・軽量PNGへ変換して85%以上容量削減します。',
      h1: 'BMP画像圧縮・Web変換ツール',
      directAnswer:
        'Windows BMPは非圧縮でピクセルを記録するため数MB〜数十MBに膨らみます。ローカルでWebP/JPG/PNGへ再エンコードするだけで75%〜95%削減できます。',
      howItWorks:
        '.bmpファイルをドロップするとブラウザ内で読み込み、軽量WebP（標準）・JPG・PNGとして指定KBで出力します。',
      limitations: ['ブラウザは非圧縮.bmp出力を持たないため、WebP・JPG・PNGとして保存されます。'],
      bestUseCases: ['Windowsスクリーンショットやスキャナ出力BMPのメール・Web用軽量化'],
      faqs: [
        {
          q: 'BMPファイルが極端に重い理由は？',
          a: '圧縮を行わず各ピクセルのRGB値をそのまま並べているためです。',
        },
      ],
    },
    'compress-gif': {
      title: 'GIFサイズ削減ツール — 静止GIFをWebP/PNGへ軽量化',
      metaDescription:
        '静止GIF画像をブラウザ内でWebPや最適化PNGに変換して容量削減。アニメーションGIFへの正直な仕様案内も掲載。',
      h1: 'GIFサイズ削減・アニメーション仕様ガイド',
      directAnswer:
        '1フレームの静止GIFは、ブラウザ内でWebPまたは最適化PNGに変換することで50%〜85%軽量化できます。',
      howItWorks:
        'GIFヘッダーをローカル検査し、静止GIFは安全に圧縮します。複数フレームのアニメGIFはコマ落ちを防ぐため明示的に通知します。',
      limitations: ['複数フレームのアニメGIFを無断で静止画に潰すことはいたしません。'],
      bestUseCases: ['古いWeb用静止GIFアイコンのWebP/PNG化'],
      faqs: [
        {
          q: 'なぜアニメGIFで警告が出るのですか？',
          a: 'Canvas標準処理では1コマ目のみ描画されるため、アニメーション消失を防ぐ目的で通知しています。',
        },
      ],
    },
    'compress-heic': {
      title: 'iPhone・MacのHEIC写真を圧縮する方法（ブラウザ仕様ガイド）',
      metaDescription:
        'iPhoneのHEIC画像を50KBや100KBに圧縮する方法と、デスクトップブラウザでHEICがそのまま開けない理由をわかりやすく解説します。',
      h1: 'iPhone HEIC写真のKB指定圧縮ガイド',
      directAnswer:
        'iOS版Safariから写真ライブラリを選べば互換JPEGとして即圧縮できますが、PC版Chrome/Edge/Firefoxは特許・デコーダ制約により生.heicファイルを直接読み込めません。',
      howItWorks:
        'iPhoneではSafariから直接写真を選ぶだけで50KBや100KBへ圧縮可能です。PCでは写真アプリ等で一度JPG保存してからご投入ください。',
      limitations: ['PCブラウザはCanvas APIで生HEVC(.heic)の直接デコードに対応していません。'],
      bestUseCases: ['iPhoneの48MP写真を各種Web応募・ビザ申請用に軽量化'],
      faqs: [
        {
          q: 'アプリを入れずにiPhoneだけで圧縮できますか？',
          a: 'はい、iPhoneのSafariで本サイトを開き「写真ライブラリ」から選ぶだけで完結します。',
        },
      ],
    },
    'compress-tiff': {
      title: 'TIFF圧縮ガイド — 高解像度スキャン画像をWeb・申請用に最適化',
      metaDescription:
        'ブラウザがTIFFを直接扱えない理由と、10MB超のTIFFスキャンデータをJPG/PNG書き出し後に目標KBへ合わせる手順。',
      h1: '大容量TIFF画像のWeb・申請フォーム向け圧縮ガイド',
      directAnswer:
        '印刷・スキャナ用のTIFFは1枚で10MB〜100MBに達します。MacプレビューやWindowsフォトで一度JPG/PNGに書き出してから、本ツールで正確なKBへ圧縮するのが最速です。',
      howItWorks:
        'PC標準アプリでJPG/PNGとして1回保存した後、目標サイズ指定で100KBや200KBへ自動調整します。',
      limitations: ['Chrome・Edge・Firefox等の標準CanvasエンジンはLZW/CMYK TIFFを直接デコードできません。'],
      bestUseCases: ['高精細スキャン証明書や印刷データのオンライン提出用軽量化'],
      faqs: [
        {
          q: 'なぜWebフォームはTIFFを拒否するのですか？',
          a: '主要ブラウザがTIFF表示に対応しておらず容量も過大なため、JPGまたはPNGが求められます。',
        },
      ],
    },
  },
  'zh-cn': {
    'compress-svg': {
      title: 'SVG 矢量优化工具 — 本地精简 SVG 代码且保持无限清晰',
      metaDescription:
        '在浏览器本地缩小 SVG 文件大小且不转位图：移除 XML 注释、编辑器冗余元数据、空分组与多余小数位。',
      h1: 'SVG 矢量代码优化与压缩工具',
      directAnswer:
        'SVG 是 XML 矢量标记而非像素图。清理 XML 注释、Illustrator/Inkscape 元数据、空标签及多余小数精度通常可减小 15%–55% 体积，同时保持任意放大绝不失真。',
      howItWorks:
        '拖入 .svg 文件并保持“保留原格式”，工具将本地运行纯 XML 矢量精简；如需位图提交，也可切换输出为 PNG、WebP 或 JPG。',
      limitations: [
        '包含数千条复杂贝塞尔路径的插画仅靠 XML 清理难以缩到极小 KB。',
        '目标 KB 限制适用于位图输出，纯矢量 SVG 大小取决于路径与节点复杂度。',
      ],
      bestUseCases: ['网站 Logo、UI 图标与矢量插画体积优化', '将 SVG 无损导出为干净的 PNG 或 WebP'],
      faqs: [
        {
          q: '精简 SVG 会降低图像清晰度吗？',
          a: '不会。输出仍是纯数学矢量路径，无论在 4K 还是 Retina 屏幕放大任意倍数都锐利无比。',
        },
      ],
    },
    'compress-avif': {
      title: 'AVIF 在线压缩工具 — 更小体积的新一代网页图像格式',
      metaDescription:
        '在浏览器本地压缩 AVIF 图片或将 JPG/PNG/WebP 转为高压缩比 AVIF，同等画质下通常比 JPG 小 50%。',
      h1: 'AVIF 图片压缩与格式转换器',
      directAnswer:
        'AVIF 在同画质下比 JPG 小 40%–50%，比 WebP 再小约 20%–30%，且完整支持 HDR 与透明通道。',
      howItWorks:
        '工具可在现代浏览器本地解码 AVIF，并在浏览器支持原生 AVIF 编码时（如 Chrome/Firefox）直接输出 AVIF；若当前浏览器不支持编码，将自动采用 WebP 并如实提示。',
      limitations: [
        '部分浏览器尚未开放 Canvas 原生 AVIF 写入，引擎会自动回退为高效 WebP。',
        '政务网申与传统邮件客户端通常仍只接受 JPG 或 PNG。',
      ],
      bestUseCases: ['极速加载的官网首屏大图与摄影作品集展示'],
      faqs: [
        {
          q: 'AVIF 真比 WebP 和 JPG 更小吗？',
          a: '在绝大多数照片对比中是的，通常比 WebP 小 20%–30%，比 JPEG 小近一半。',
        },
      ],
    },
    'compress-bmp': {
      title: 'BMP 图片在线压缩 — 将未压缩位图快速转为轻量 Web 格式',
      metaDescription:
        '在浏览器本地将几 MB 甚至几十 MB 的 .bmp 位图压缩并转为 WebP、JPG 或紧凑 PNG，轻松节省 85% 以上空间。',
      h1: 'BMP 位图压缩与网页格式转换器',
      directAnswer:
        'Windows BMP 以原始未压缩方式逐像素存储数据。在本地将其解码并保存为 WebP、JPG 或 PNG 可立即缩减 75%–95% 体积。',
      howItWorks:
        '拖入任意 .bmp 文件后，浏览器本地解码并按设定 KB 导出为轻量 WebP（默认）、JPG 或 PNG。',
      limitations: ['浏览器不直接生成未压缩的 .bmp 文件，输出将保存为高效率的 WebP、JPG 或 PNG。'],
      bestUseCases: ['缩小老旧截图、扫描仪导出的大体积 .bmp 文件'],
      faqs: [
        {
          q: '为什么 BMP 文件比 JPG/PNG 大很多？',
          a: '标准 BMP 不做任何像素数学压缩，而是原样记录每个像素的颜色数值。',
        },
      ],
    },
    'compress-gif': {
      title: 'GIF 体积压缩工具 — 将静态 GIF 转为 WebP 或 PNG',
      metaDescription:
        '在浏览器本地将单帧静态 GIF 转为 WebP 或调色板优化的 PNG 大幅减重，并如实检测和提示多帧动态 GIF。',
      h1: 'GIF 文件瘦身器与动态帧检测说明',
      directAnswer:
        '单帧静态 GIF 转为现代 WebP 或优化 PNG 后，文件大小通常可减少 50%–85%。',
      howItWorks:
        '工具会读取 GIF 头部区块：静态单帧 GIF 直接本地压缩；多帧动态 GIF 会给出明确提示，绝不悄悄丢弃动画帧。',
      limitations: ['多帧动画 GIF 在标准 Canvas 绘制会只剩第一帧，因此本站主动拦截并如实告知。'],
      bestUseCases: ['将旧版静态 .gif 网页图标转为更轻量的 WebP 或 PNG'],
      faqs: [
        {
          q: '为什么上传动态 GIF 会收到提示？',
          a: '浏览器 2D Canvas 仅能读取 GIF 第一帧；为防止无意破坏您的动画，我们明确提示而不静默压扁。',
        },
      ],
    },
    'compress-heic': {
      title: '如何压缩苹果 iPhone 与 Mac 的 HEIC 照片（实操指南）',
      metaDescription:
        '想压缩 iPhone 拍摄的 HEIC 照片？了解桌面浏览器的编码限制以及如何零上传精准压到目标 KB。',
      h1: '将 iPhone HEIC 照片压缩到指定 KB',
      directAnswer:
        'iPhone Safari 从相册选图时会自动转交兼容数据流直接压缩，但 Windows/Mac 上的 Chrome、Edge 与 Firefox 无法直接在网页中解码原始 .heic 文件。',
      howItWorks:
        '在 iPhone 上用 Safari 打开本页并从“照片图库”选图，即可直接压到 50 KB 或 100 KB；若在 Windows 电脑操作，请先用看图软件另存为 JPG 再拖入压缩。',
      limitations: ['桌面端 Chrome/Edge 因缺少网页级 HEVC 解码器会拒绝原始 .heic 文件。'],
      bestUseCases: ['将 iPhone 4800 万像素照片压至 100KB–500KB 用于各类报名与签证'],
      faqs: [
        {
          q: '不装 App 能在 iPhone 上直接压缩手机照片吗？',
          a: '可以。在 iOS Safari 中直接选择照片图库的图片，系统会自动提供兼容数据并在本地完成压缩。',
        },
      ],
    },
    'compress-tiff': {
      title: 'TIFF 大图压缩指南 — 准备高分辨率扫描件用于网页与网申',
      metaDescription:
        '了解浏览器无法直接处理 TIFF 的原因，以及将几十 MB 扫描 TIFF 导出并精准压至 100KB–200KB 的最快步骤。',
      h1: '压缩高体积 TIFF 文件用于网页与系统上传',
      directAnswer:
        '印刷与扫描仪生成的 TIFF 文件常达 10MB–100MB+。只需在电脑自带预览/照片软件先导出一次为 PNG 或 JPG，再投入本工具即可精确控重。',
      howItWorks:
        '用 macOS 预览或 Windows 照片将 TIFF 另存为 JPG/PNG 后，在此设定 100 KB 或 200 KB 目标即可快速完成。',
      limitations: ['Chrome、Edge 和 Firefox 的网页图像引擎均不支持直接解码 CMYK/LZW TIFF。'],
      bestUseCases: ['将 600 DPI 扫描证件、证书调整为符合网申大小的文件'],
      faqs: [
        {
          q: '为什么报名网站不接受 TIFF 上传？',
          a: 'TIFF 体积过大且主流网页浏览器均无法直接渲染显示。',
        },
      ],
    },
  },
  hi: {
    'compress-svg': {
      title: 'SVG ऑप्टिमाइज़र ऑनलाइन — बिना पिक्सलेट हुए वेक्टर SVG साइज घटाएं',
      metaDescription:
        'ब्राउज़र में लोकल तौर पर SVG फाइल साइज कम करें: XML कमेंट, एडिटर मेटाडेटा और अतिरिक्त दशमलव अंक हटाएं।',
      h1: 'SVG वेक्टर ऑप्टिमाइज़र और साइज रिड्यूसर',
      directAnswer:
        'SVG पिक्सल के बजाय XML वेक्टर कोड है। XML कमेंट, एडिटर टैग, खाली ग्रुप और अतिरिक्त दशमलव हटाने से साइज 15%–55% घटता है और शार्पनेस 100% बनी रहती है।',
      howItWorks:
        '.svg फाइल डालते समय "मूल फॉर्मेट रखें" चुनें ताकि वेक्टर SVG ही साफ हो, या रास्टर फोटो बनाने के लिए PNG/WebP/JPG चुनें।',
      limitations: [
        'हजारों जटिल पाथ वाले चित्र केवल XML क्लीनअप से बहुत छोटे KB में नहीं आते।',
        'टारगेट KB स्केलिंग रास्टर फॉर्मेट पर लागू होती है।',
      ],
      bestUseCases: ['वेबसाइट लोगो, UI आइकन और SVG को PNG/WebP में बदलना'],
      faqs: [
        {
          q: 'क्या SVG ऑप्टिमाइज़ करने से क्वालिटी कम होती है?',
          a: 'नहीं, वेक्टर गणित सुरक्षित रहने से किसी भी ज़ूम स्तर पर इमेज एकदम साफ रहती है।',
        },
      ],
    },
    'compress-avif': {
      title: 'AVIF कंप्रेसर ऑनलाइन — आधुनिक और अल्ट्रा-लाइट वेब इमेज',
      metaDescription:
        'ब्राउज़र में AVIF इमेज कंप्रेस करें या JPG/PNG/WebP को हल्के AVIF में बदलें—JPG से 50% तक छोटी फाइल।',
      h1: 'AVIF इमेज कंप्रेसर और ऑप्टिमाइज़र',
      directAnswer:
        'AVIF समान क्वालिटी पर JPG से 40%–50% और WebP से 20%–30% छोटी फाइल देता है और ट्रांसपेरेंसी भी सपोर्ट करता है।',
      howItWorks:
        'आधुनिक ब्राउज़र (Chrome/Firefox) में यह नेटिव AVIF एन्कोडिंग उपयोग करता है; जहां AVIF एन्कोडर उपलब्ध नहीं है वहां पारदर्शी तरीके से WebP का उपयोग होता है।',
      limitations: [
        'सभी ब्राउज़र अभी Canvas से AVIF सेव नहीं करते; ऐसे में स्वतः WebP फॉलबैक चलता है।',
        'सरकारी फॉर्म व ईमेल में अभी भी JPG/PNG ही मान्य होता है।',
      ],
      bestUseCases: ['तेज़ लोड होने वाले हीरो बैनर और आधुनिक वेबसाइट्स'],
      faqs: [
        {
          q: 'क्या AVIF, WebP और JPG से छोटा होता है?',
          a: 'हाँ, अधिकांश फोटोग्राफ में AVIF WebP से भी 20%–30% छोटा आउटपुट देता है।',
        },
      ],
    },
    'compress-bmp': {
      title: 'BMP कंप्रेसर ऑनलाइन — बड़े .BMP बिटमैप इमेज तुरंत छोटे करें',
      metaDescription:
        'ब्राउज़र में भारी .bmp फाइलों को WebP, JPG या PNG में बदलकर 85% से अधिक स्पेस बचाएं।',
      h1: 'BMP इमेज कंप्रेसर और वेब कन्वर्टर',
      directAnswer:
        'BMP फाइलें बिना किसी कम्प्रेशन के पिक्सल सहेजती हैं। इन्हें लोकल WebP, JPG या PNG में सेव करने पर साइज तुरंत 75%–95% घट जाता है।',
      howItWorks:
        'कोई भी .bmp फाइल डालें; ब्राउज़र उसे लोकल पढ़कर आपके टारगेट KB के अनुसार WebP, JPG या PNG में सेव कर देता है।',
      limitations: ['ब्राउज़र अनकम्प्रेस्ड .bmp आउटपुट नहीं लिखते, इसलिए आउटपुट WebP/JPG/PNG में मिलता है।'],
      bestUseCases: ['विंडोज़ स्क्रीनशॉट और पुराने स्कैन किए गए .bmp डॉक्यूमेंट्स छोटा करना'],
      faqs: [
        {
          q: 'BMP फाइलें इतनी बड़ी क्यों होती हैं?',
          a: 'BMP हर पिक्सल के RGB मान बिना गणितीय पैकिंग के सीधे सेव करता है।',
        },
      ],
    },
    'compress-gif': {
      title: 'GIF साइज रिड्यूसर — स्टैटिक GIF को WebP या PNG में कंप्रेस करें',
      metaDescription:
        'ब्राउज़र में सिंगल-फ्रेम स्टैटिक GIF को हल्के WebP या PNG में बदलें। एनिमेटेड GIF के लिए स्पष्ट मार्गदर्शन।',
      h1: 'GIF साइज रिड्यूसर और फ्रेम गाइड',
      directAnswer:
        'स्टैटिक सिंगल-फ्रेम GIF को WebP या ऑप्टिमाइज़्ड PNG में बदलने पर साइज 50%–85% कम हो जाता है।',
      howItWorks:
        'टूल GIF हेडर को लोकल जांचता है: स्टैटिक GIF साफ कंप्रेस होते हैं, जबकि मल्टी-फ्रेम एनिमेटेड GIF पर स्पष्ट चेतावनी दिखाई जाती है।',
      limitations: ['मल्टी-फ्रेम एनिमेटेड GIF को बिना बताए एक फ्रेम में नहीं बदला जाता।'],
      bestUseCases: ['पुराने स्टैटिक .gif वेब आइकन को WebP या PNG में बदलना'],
      faqs: [
        {
          q: 'एनिमेटेड GIF पर चेतावनी क्यों दिखती है?',
          a: 'स्टैंडर्ड ब्राउज़र Canvas केवल पहला फ्रेम पढ़ता है; आपका एनीमेशन खराब न हो इसलिए हम पहले ही सूचित करते हैं।',
        },
      ],
    },
    'compress-heic': {
      title: 'iPhone और Mac की HEIC फोटो कैसे कंप्रेस करें (सही तरीका)',
      metaDescription:
        'iPhone की HEIC फोटो को 50KB या 100KB करना चाहते हैं? ब्राउज़र की सीमा और बिना अपलोड के तेज़ तरीका जानें।',
      h1: 'iPhone HEIC इमेज को सटीक KB में कंप्रेस करें',
      directAnswer:
        'iOS Safari फोटो लाइब्रेरी से इमेज चुनते समय स्वतः JPG/PNG स्ट्रीम दे देता है, लेकिन डेस्कटॉप Chrome/Firefox/Edge सीधे .heic फाइलें नहीं पढ़ पाते।',
      howItWorks:
        'iPhone में Safari खोलकर Photo Library से सीधे चुनें और 50 KB या 100 KB में सेव करें। Windows PC पर पहले Photos से JPG में सेव कर लें।',
      limitations: ['डेस्कटॉप ब्राउज़रों में Canvas के लिए नेटिव HEVC डिकोडर उपलब्ध नहीं होता।'],
      bestUseCases: ['iPhone कैमरा की बड़ी फोटो को जॉब, वीज़ा और सरकारी फॉर्म हेतु छोटा करना'],
      faqs: [
        {
          q: 'क्या बिना किसी ऐप के iPhone पर फोटो छोटी हो सकती है?',
          a: 'हाँ, iPhone के Safari ब्राउज़र में फोटो चुनते ही वह स्वतः कंप्रेस होने के लिए तैयार हो जाती है।',
        },
      ],
    },
    'compress-tiff': {
      title: 'TIFF कम्प्रेशन गाइड — भारी स्कैन फाइलें वेब व फॉर्म के लिए तैयार करें',
      metaDescription:
        'जानें कि ब्राउज़र TIFF सीधे क्यों नहीं खोलते और बड़े स्कैनर TIFF को JPG/PNG के माध्यम से सटीक KB में कैसे लाएं।',
      h1: 'वेब और पोर्टल अपलोड के लिए बड़ी TIFF फाइलें कंप्रेस करें',
      directAnswer:
        'प्रिंट और स्कैनर वाली TIFF फाइलें 10–100 MB+ होती हैं। Preview या Windows Photos में इसे एक बार JPG/PNG में एक्सपोर्ट करके यहाँ सटीक 100KB/200KB करें।',
      howItWorks:
        'कंप्यूटर पर TIFF को JPG या PNG में सेव करें और फिर हमारे टारगेट-साइज टूल में डालें।',
      limitations: ['Chrome, Edge और Firefox वेब ब्राउज़र सीधे CMYK/LZW TIFF नहीं दिखाते।'],
      bestUseCases: ['स्कैन किए गए सर्टिफिकेट और दस्तावेज़ को ऑनलाइन फॉर्म साइज में लाना'],
      faqs: [
        {
          q: 'ऑनलाइन फॉर्म TIFF फाइल क्यों स्वीकार नहीं करते?',
          a: 'TIFF वेब के लिए ऑप्टिमाइज़ नहीं होती और सामान्य ब्राउज़रों में सीधे नहीं खुलती।',
        },
      ],
    },
  },
  ar: {
    'compress-svg': {
      title: 'محسّن ملفات SVG أونلاين — تقليص حجم SVG المتجه دون فقدان الدقة',
      metaDescription:
        'قلّص حجم ملفات SVG محليًا في متصفحك دون تحويلها إلى بكسل: إزالة تعليقات XML والبيانات الوصفية والكسور العشرية الزائدة.',
      h1: 'محسّن رسومات SVG المتجهة ومقلص الحجم',
      directAnswer:
        'ملف SVG عبارة عن شيفرة XML متجهة وليس بكسلات. إزالة التعليقات وبيانات برامج التصميم والكسور الزائدة تقلل الحجم بنسبة 15%–55% مع الحفاظ على حدة لا متناهية.',
      howItWorks:
        'أبقِ صيغة الإخراج على "الاحتفاظ بالصيغة الأصلية" لتنظيف ملفات .svg محليًا، أو اختر PNG أو WebP أو JPG إذا أردت تحويلها.',
      limitations: [
        'الرسوم بالغة التعقيد التي تحوي آلاف المسارات تحتاج تبسيطًا في برنامج التصميم.',
        'هدف الكيلوبايت يطبق على الصيغ النقطية، بينما يعتمد حجم SVG على تعقيد المسارات.',
      ],
      bestUseCases: ['الشعارات وأيقونات الواجهات وتقليل حجم SVG المضمن في HTML'],
      faqs: [
        {
          q: 'هل يقلل تحسين SVG من جودة الرسم؟',
          a: 'لا، تبقى الرسومات متجهة بالكامل وتظهر واضحة تمامًا عند أي مستوى تكبير.',
        },
      ],
    },
    'compress-avif': {
      title: 'ضاغط صور AVIF أونلاين — صور ويب فائقة الخفة',
      metaDescription:
        'اضغط صور AVIF أو حوّل JPG وPNG وWebP إلى AVIF داخل متصفحك بحجم أصغر حتى 50% مقارنة بـ JPG.',
      h1: 'ضاغط ومحسّن صور AVIF',
      directAnswer:
        'تنتج صيغة AVIF ملفات أصغر كثيرًا من JPG وأقل بنسبة 20%–30% من WebP بنفس الجودة البصرية مع دعم الشفافية.',
      howItWorks:
        'يفك المتصفح ترميز AVIF محليًا ويستخدم ترميز AVIF إن دعمه متصفحك (مثل Chrome/Firefox)، وإلا يتحول بشفافية إلى WebP.',
      limitations: [
        'لا تدعم جميع المتصفحات الكتابة المباشرة لـ AVIF عبر Canvas؛ عندها يُستخدم WebP تلقائيًا.',
        'البوابات الرسمية ورسائل البريد لا تزال تطلب JPG أو PNG غالبًا.',
      ],
      bestUseCases: ['بنرات المواقع السريعة ومعارض الصور عالية الدقة'],
      faqs: [
        {
          q: 'هل AVIF أصغر حجمًا من WebP وJPG؟',
          a: 'نعم، في أغلب الصور الفوتوغرافية يكون AVIF أصغر بنسبة 20%–30% من WebP وحتى 50% من JPEG.',
        },
      ],
    },
    'compress-bmp': {
      title: 'ضاغط صور BMP أونلاين — تقليص ملفات Bitmap الكبيرة بسرعة',
      metaDescription:
        'اضغط ملفات .bmp الضخمة محليًا بتحويلها إلى WebP أو JPG أو PNG خفيف وتوفير أكثر من 85% من المساحة.',
      h1: 'ضاغط صور BMP ومحوّل الويب',
      directAnswer:
        'تخزن ملفات BMP البكسلات خامًا بدون ضغط. تحويلها محليًا إلى WebP أو JPG أو PNG يخفض حجمها بنسبة 75%–95% فورًا.',
      howItWorks:
        'أسقط ملف .bmp ليقوم المتصفح بتحويله محليًا إلى WebP أو JPG أو PNG بالحجم المطلوب بالكيلوبايت.',
      limitations: ['لا تكتب المتصفحات ملفات .bmp غير مضغوطة؛ يتم التصدير بصيغة WebP أو JPG أو PNG.'],
      bestUseCases: ['تقليص لقطات شاشة ويندوز ومسوحات الماسح الضوئي بصيغة .bmp'],
      faqs: [
        {
          q: 'لماذا تكون ملفات BMP ضخمة الحجم؟',
          a: 'لأنها تخزن قيم الألوان لكل بكسل مباشرة دون ضغط رياضي.',
        },
      ],
    },
    'compress-gif': {
      title: 'مقلص حجم GIF أونلاين — تحويل GIF الثابتة إلى WebP أو PNG',
      metaDescription:
        'قلّل حجم ملفات GIF الثابتة في المتصفح عبر تحويلها إلى WebP أو PNG مع تنبيه صادق حول صور GIF المتحركة.',
      h1: 'مقلص حجم GIF ودليل الإطارات',
      directAnswer:
        'تنخفض مساحة صور GIF الثابتة ذات الإطار الواحد بنسبة 50%–85% عند حفظها بصيغة WebP أو PNG محسّنة.',
      howItWorks:
        'يفحص المحرك ترويسة GIF محليًا: تُضغط الصور الثابتة بفعالية، وتُعرض رسالة تنبيه للمتحركة حتى لا تُفقد إطاراتها.',
      limitations: ['لا يتم تسطيح صور GIF المتحركة متعددة الإطارات بصمت عبر Canvas.'],
      bestUseCases: ['تحديث أيقونات الويب القديمة بصيغة GIF الثابتة إلى WebP أو PNG'],
      faqs: [
        {
          q: 'لماذا تظهر ملاحظة عند رفع GIF متحرك؟',
          a: 'لأن Canvas القياسي يلتقط الإطار الأول فقط، فننبهك حفاظًا على الحركة.',
        },
      ],
    },
    'compress-heic': {
      title: 'كيفية ضغط صور HEIC من آيفون وماك (دليل تقني صادق)',
      metaDescription:
        'تحتاج لضغط صور HEIC من الآيفون؟ تعرّف على حدود المتصفح وأسرع طريقة محلية لضغطها إلى كيلوبايت محدد.',
      h1: 'ضغط صور آيفون HEIC إلى حجم دقيق بالكيلوبايت',
      directAnswer:
        'يوفر متصفح Safari على آيفون نسخة JPG/PNG متوافقة تلقائيًا عند الاختيار من مكتبة الصور، بينما لا تفك متصفحات سطح المكتب ملفات .heic الخام مباشرة.',
      howItWorks:
        'على آيفون افتح الأداة عبر Safari واختر الصورة من الألبوم لضغطها إلى 50 أو 100 كيلوبايت فورًا. على ويندوز صدّرها إلى JPG أولًا.',
      limitations: ['متصفحات سطح المكتب ترفض ملفات .heic الخام لعدم توفر مفكك HEVC في Canvas.'],
      bestUseCases: ['تصغير صور آيفون بدقة 48 ميجابكسل لطلبات التأشيرات والعمل'],
      faqs: [
        {
          q: 'هل يمكنني ضغط صور الآيفون بدون تثبيت تطبيق؟',
          a: 'نعم عبر متصفح Safari في الآيفون باختيار الصورة من مكتبة الصور مباشرة.',
        },
      ],
    },
    'compress-tiff': {
      title: 'دليل ضغط ملفات TIFF الكبيرة للويب وبوابات التقديم',
      metaDescription:
        'تعرّف على سبب عدم دعم المتصفحات لصيغة TIFF مباشرة وكيفية تصديرها وضغطها بدقة إلى الكيلوبايت المطلوب.',
      h1: 'تجهيز وضغط ملفات TIFF الثقيلة للويب والبوابات',
      directAnswer:
        'ملفات TIFF الخاصة بالطباعة والماسحات تصل إلى عشرات الميجابايت. صدّرها مرة واحدة إلى JPG أو PNG ثم استخدم أداتنا للوصول إلى 100 أو 200 كيلوبايت بدقة.',
      howItWorks:
        'حوّل TIFF عبر تطبيق الصور أو المعاينة إلى JPG/PNG ثم أضفه هنا لتحديد الحجم بالكيلوبايت.',
      limitations: ['لا تفك متصفحات Chrome وEdge وFirefox ترميز TIFF LZW/CMYK محليًا.'],
      bestUseCases: ['تجهيز الشهادات الممسوحة ضوئيًا بدقة 600 DPI للاستمارات الإلكترونية'],
      faqs: [
        {
          q: 'لماذا ترفض المواقع رفع ملفات TIFF مباشرة؟',
          a: 'لأنها ضخمة الحجم ولا تدعمها المتصفحات للعرض عبر الإنترنت.',
        },
      ],
    },
  },
  id: {
    'compress-svg': {
      title: 'Pengoptimal SVG Online — Perkecil Ukuran File Vektor SVG',
      metaDescription:
        'Kurangi ukuran file SVG secara lokal di browser tanpa rasterisasi. Hapus komentar XML, metadata editor, dan desimal berlebih.',
      h1: 'Pengoptimal Vektor SVG & Pengurang Ukuran File',
      directAnswer:
        'SVG adalah kode vektor XML alih-alih piksel. Menghapus komentar XML, metadata editor, grup kosong, dan angka desimal berlebih memangkas ukuran 15%–55% dengan ketajaman tak terbatas.',
      howItWorks:
        'Biarkan Format Output pada "Pertahankan format asli" saat memasukkan .svg untuk minifikasi XML murni, atau pilih PNG/WebP/JPG jika ingin mengekspor gambar raster.',
      limitations: [
        'Ilustrasi dengan ribuan jalur rumit membutuhkan penyederhanaan di editor vektor.',
        'Target KB berlaku untuk output raster; ukuran SVG murni bergantung pada kompleksitas XML.',
      ],
      bestUseCases: ['Logo, ikon antarmuka, dan ilustrasi web vektor', 'Ekspor SVG ke PNG atau WebP'],
      faqs: [
        {
          q: 'Apakah optimasi SVG menurunkan ketajaman gambar?',
          a: 'Tidak. File tetap berbentuk vektor matematika sehingga tetap tajam pada pembesaran berapa pun.',
        },
      ],
    },
    'compress-avif': {
      title: 'Kompresor AVIF Online — Gambar Web Generasi Baru Super Ringan',
      metaDescription:
        'Kompres gambar AVIF atau ubah JPG/PNG/WebP ke AVIF ringan di browser Anda—hingga 50% lebih kecil daripada JPG.',
      h1: 'Kompresor & Pengoptimal Gambar AVIF',
      directAnswer:
        'AVIF menghasilkan ukuran file jauh lebih kecil daripada JPG dan seringkali 20%–30% lebih ringan dari WebP pada kejernihan setara, dengan dukungan transparansi.',
      howItWorks:
        'Browser modern mendekode AVIF secara lokal dan menulis ulang ke AVIF bila didukung (Chrome/Firefox). Jika belum didukung browser, sistem otomatis memakai WebP secara transparan.',
      limitations: [
        'Tidak semua browser mendukung enkoding Canvas AVIF secara asli; cadangan WebP akan digunakan bila perlu.',
        'Portal lamaran dan klien email lama masih lebih menyarankan JPG atau PNG.',
      ],
      bestUseCases: ['Banner hero super cepat dan portofolio fotografi modern'],
      faqs: [
        {
          q: 'Apakah AVIF lebih kecil dari WebP dan JPG?',
          a: 'Pada sebagian besar foto, ya—AVIF 20%–30% lebih ringan dari WebP dan hingga 50% lebih ringan dari JPEG.',
        },
      ],
    },
    'compress-bmp': {
      title: 'Kompresor BMP Online — Perkecil File Bitmap .BMP dengan Cepat',
      metaDescription:
        'Kompres file bitmap .bmp berukuran besar secara lokal dengan mengonversi ke WebP, JPG, atau PNG ringkas—hemat lebih dari 85% ruang.',
      h1: 'Kompresor Gambar BMP & Konverter Web',
      directAnswer:
        'Bitmap BMP menyimpan piksel mentah tanpa kompresi. Mengonversi BMP secara lokal ke WebP, JPG, atau PNG langsung memangkas ukuran 75%–95%.',
      howItWorks:
        'Seret file .bmp ke alat ini; browser membacanya secara lokal lalu mengekspornya sebagai WebP (default), JPG, atau PNG pada target KB Anda.',
      limitations: ['Browser tidak menulis output .bmp mentah; hasil disimpan dalam format WebP, JPG, atau PNG ringkas.'],
      bestUseCases: ['Mengecilkan tangkapan layar Windows atau hasil pemindai lama berformat .bmp'],
      faqs: [
        {
          q: 'Mengapa file BMP berukuran sangat besar?',
          a: 'BMP menyimpan nilai warna RGB setiap piksel baris demi baris tanpa kompresi matematis.',
        },
      ],
    },
    'compress-gif': {
      title: 'Pengurang Ukuran GIF — Kompres GIF Statis ke WebP atau PNG',
      metaDescription:
        'Perkecil ukuran file GIF statis di browser via konversi ke WebP atau PNG teroptimasi, dengan catatan jujur untuk GIF animasi.',
      h1: 'Pengurang Ukuran GIF & Panduan Frame',
      directAnswer:
        'GIF statis satu frame menyusut 50%–85% ketika dikonversi di browser menjadi WebP modern atau PNG teroptimasi.',
      howItWorks:
        'Alat memeriksa blok header GIF secara lokal: GIF statis langsung dikompres, sedangkan GIF animasi multi-frame diberi peringatan jelas agar animasi Anda tidak hilang.',
      limitations: ['GIF animasi multi-frame tidak diratakan menjadi satu gambar secara diam-diam.'],
      bestUseCases: ['Memperbarui ikon web lama .gif statis ke WebP atau PNG'],
      faqs: [
        {
          q: 'Mengapa GIF animasi menampilkan peringatan?',
          a: 'Canvas browser standar hanya membaca frame pertama; kami memberi tahu agar animasi tidak terhapus tanpa sengaja.',
        },
      ],
    },
    'compress-heic': {
      title: 'Cara Kompres Foto HEIC dari iPhone & Mac (Panduan Jujur)',
      metaDescription:
        'Ingin mengompres foto HEIC iPhone ke ukuran KB tepat? Pahami batasan browser desktop dan cara tercepat tanpa unggah server.',
      h1: 'Kompres Gambar HEIC iPhone ke Ukuran KB Tepat',
      directAnswer:
        'Safari di iOS/iPadOS otomatis menyuplai salinan JPG/PNG kompatibel dari Perpustakaan Foto, sedangkan Chrome, Edge, dan Firefox desktop belum bisa membuka header .heic mentah secara native.',
      howItWorks:
        'Di iPhone, buka situs ini di Safari lalu pilih foto dari Perpustakaan Foto untuk langsung kompres ke 50 KB atau 100 KB. Di Windows, simpan sebagai JPG lebih dulu.',
      limitations: ['Browser desktop menolak byte .heic mentah karena tidak tersedianya dekoder HEVC di Canvas.'],
      bestUseCases: ['Mengecilkan foto iPhone 48 MP untuk formulir visa, CPNS, dan lamaran kerja'],
      faqs: [
        {
          q: 'Bisakah kompres foto iPhone tanpa menginstal aplikasi?',
          a: 'Bisa. Buka di Safari iPhone dan pilih foto dari galeri—iOS otomatis menyalurkan data siap kompres.',
        },
      ],
    },
    'compress-tiff': {
      title: 'Panduan Kompresi TIFF — Siapkan Scan Besar untuk Web & Portal',
      metaDescription:
        'Pahami mengapa browser tidak membuka TIFF mentah serta cara ekspor dan kompres dokumen TIFF ke batas KB tepat.',
      h1: 'Kompres File TIFF Besar untuk Web & Formulir Online',
      directAnswer:
        'File TIFF hasil cetak dan scanner umumnya berukuran 10–100 MB+. Ekspor sekali ke JPG atau PNG melalui Photos/Preview, lalu gunakan ImageCompressPlus untuk mencapai batas tepat 100KB atau 200KB.',
      howItWorks:
        'Ubah TIFF sekali ke JPG/PNG di perangkat Anda lalu jatuhkan ke alat ini untuk kompresi presisi.',
      limitations: ['Mesin grafis browser standar tidak mendukung dekoding langsung container TIFF CMYK/LZW.'],
      bestUseCases: ['Menyiapkan hasil pindai ijazah 600 DPI untuk portal pendaftaran'],
      faqs: [
        {
          q: 'Mengapa situs web menolak unggahan TIFF?',
          a: 'TIFF tidak dirancang untuk pengiriman web dan tidak ditampilkan secara native oleh Chrome, Edge, atau Firefox.',
        },
      ],
    },
  },
};

export const EXTRA_USE_CASE_TRANSLATIONS: Record<
  NonEnglishLocale,
  Record<string, ExtraUseCasePatch>
> = {
  es: {
    'compress-images-for-online-application': {
      title: 'Comprimir Imágenes para Solicitudes Online, Empleo y Trámites',
      metaDescription:
        'Reduce fotos tipo carné, firmas, DNI y certificados a 20 KB, 50 KB o 100 KB para portales de empleo, becas y visados sin subir archivos.',
      h1: 'Comprimir Imágenes para Formularios y Solicitudes Online',
      directAnswer:
        'Los portales de empleo, becas y visados suelen rechazar archivos mayores de 20 KB–100 KB o en formato WebP. Usa modo Tamaño Objetivo en formato JPG con "Por debajo del límite (≤)" para cumplir la norma sin salir de tu dispositivo.',
      recommendedSpecs: [
        { label: 'Foto Tipo Carné / Pasaporte', value: '350×450 px · 20–50 KB (JPG)' },
        { label: 'Firma Escaneada', value: '300×120 px · 10–25 KB (JPG)' },
        { label: 'Certificados y Títulos', value: '1000–1400 px · 80–200 KB (JPG)' },
      ],
      workflowSteps: [
        'Carga tu foto, firma o documento escaneado—tus archivos nunca salen de tu navegador.',
        'Elige 20 KB, 50 KB o 90 KB y mantén el formato de salida en JPG.',
        'Pulsa Comprimir imagen, verifica la legibilidad de textos y descarga.',
      ],
      deepGuidance: [
        'Muchos formularios miden en múltiplos decimales (100 000 bytes). Usar 45 KB o 90 KB garantiza margen de seguridad al subir.',
      ],
      faqs: [
        {
          q: '¿Qué formato debo usar en portales de empleo y formularios oficiales?',
          a: 'Selecciona siempre JPG / JPEG salvo que pidan PNG explícitamente, ya que muchos validadores rechazan WebP y AVIF.',
        },
      ],
    },
    'compress-images-for-blog': {
      title: 'Comprimir Imágenes para Blogs, Artículos y Portafolios Creativos',
      metaDescription:
        'Optimiza capturas de artículos y fotografías de portafolio localmente para cargas ultrarrápidas y gran nitidez en pantallas HD.',
      h1: 'Comprimir Imágenes para Blogs y Portafolios',
      directAnswer:
        'Mantén capturas de blog entre 50 KB–120 KB y muestras de portafolio entre 150 KB–300 KB en WebP o JPG nítido para mejorar el SEO sin apagar tus visuales.',
      recommendedSpecs: [
        { label: 'Portada de Artículo', value: '1200×630 o 1600×900 px · 80–150 KB' },
        { label: 'Vitrina de Portafolio', value: '1600–2000 px ancho · 150–300 KB' },
        { label: 'Formato Recomendado', value: 'WebP o PNG para texto UI' },
      ],
      workflowSteps: [
        'Arrastra toda la carpeta de imágenes del artículo.',
        'Selecciona 100 KB para tarjetas o 200 KB para fotografía destacada.',
        'Verifica con el deslizador Antes/Después y descarga el ZIP.',
      ],
      deepGuidance: [
        'Mantener galerías bajo 2 MB totales evita que lectores móviles abandonen artículos lentos.',
      ],
      faqs: [
        {
          q: '¿Cuánto debe pesar la imagen destacada de un blog?',
          a: 'Ajustada a ~1200 px de ancho y comprimida a 75 KB–140 KB en WebP o JPG mantiene Core Web Vitals en verde.',
        },
      ],
    },
    'compress-camera-photos': {
      title: 'Comprimir Fotos de Cámara DSLR y Móvil de Alta Resolución',
      metaDescription:
        'Reduce fotos de cámara de 5 MB–25 MB entre un 80% y 92% en tu navegador sin sacrificar nitidez ni subir álbumes privados.',
      h1: 'Comprimir Fotos DSLR y de Smartphone Localmente',
      directAnswer:
        'Las cámaras actuales guardan JPEGs de 12–48 MP al 95%–100% de calidad. Comprimir a 250 KB–1 MB (o bajar a 1920–2500 px) ahorra hasta un 90% de espacio luciendo casi igual en pantalla.',
      recommendedSpecs: [
        { label: 'Archivo / Pruebas de Cliente', value: '2400–3200 px · 500 KB – 1 MB' },
        { label: 'Compartir en Web / Nube', value: '1600–1920 px · 150–300 KB' },
        { label: 'Privacidad Extra', value: 'Elimina coordenadas GPS EXIF automáticamente' },
      ],
      workflowSteps: [
        'Selecciona la carpeta de fotos de tu cámara o móvil.',
        'Elige 500 KB o 1 MB (o modo Calidad al 82%–86%).',
        'Comprueba detalles en el deslizador y descarga.',
      ],
      deepGuidance: [
        'Reducir 100 fotos de 8 MB a 500 KB libera más de 750 MB de almacenamiento al instante.',
      ],
      faqs: [
        {
          q: '¿Cuánto se puede comprimir una foto de 10 MB sin pérdida apreciable?',
          a: 'La mayoría de fotos DSLR de 10 MB bajan limpiamente a 400 KB–900 KB (ratio 11:1 a 25:1) sin pérdida perceptible en pantalla.',
        },
      ],
    },
    'lossless-image-compression': {
      title: 'Herramienta de Compresión Sin Pérdida — Optimizar PNG y SVG',
      metaDescription:
        'Comprime PNG y SVG sin artefactos borrosos JPEG. Limpia XML/metadatos y optimiza la entropía PNG localmente en tu navegador.',
      h1: 'Herramienta de Optimización de Imágenes Sin Pérdida',
      directAnswer:
        'La compresión sin pérdida empaqueta patrones de píxeles de forma más eficiente (PNG) o limpia código XML redundante (SVG) sin crear halos ni bloques borrosos alrededor de letras o logotipos.',
      recommendedSpecs: [
        { label: 'Formatos Sin Pérdida', value: 'PNG (raster) y SVG (vector)' },
        { label: 'Ideal Para', value: 'Logotipos, capturas UI, gráficos e iconos' },
        { label: 'Extra Opcional', value: 'Optimización de paleta manteniendo transparencia' },
      ],
      workflowSteps: [
        'Carga tus capturas PNG, logotipos o iconos SVG.',
        'Mantén el formato original (u Optimizar para Web en PNG).',
        'Descarga tus recursos limpios sin metadatos.',
      ],
      deepGuidance: [
        'Comprimir una foto de 8 MB a 50 KB "sin pérdida" es matemáticamente imposible; usa compresión sin pérdida real para PNG y SVG, y pérdida perceptual alta (80%+) para fotografías.',
      ],
      faqs: [
        {
          q: '¿Se puede comprimir cualquier imagen sin perder nada de calidad?',
          a: 'PNG y SVG permiten compresión sin pérdida real (ahorros típicos de 15%–55%), mientras JPG siempre es con pérdida.',
        },
      ],
    },
    'lossy-image-compression': {
      title: 'Herramienta de Compresión Con Pérdida — Máximo Ahorro en Fotos',
      metaDescription:
        'Reduce fotografías entre un 70% y 92% con compresión con pérdida perceptual controlada en JPG, WebP o AVIF dentro de tu navegador.',
      h1: 'Compresión Controlada Con Pérdida para Fotografías',
      directAnswer:
        'La compresión con pérdida descarta matices de color imperceptibles para el ojo humano, logrando reducciones del 60% al 92% en fotografías reales con alta nitidez visual.',
      recommendedSpecs: [
        { label: 'Formatos Recomendados', value: 'WebP, JPG / JPEG, AVIF' },
        { label: 'Rango Sin Artefactos', value: 'Control de Calidad 75% – 86%' },
        { label: 'Ratio Típico', value: 'De 5:1 a 14:1 en fotos de cámara' },
      ],
      workflowSteps: [
        'Arrastra tus fotos y selecciona Control de Calidad o Tamaño Objetivo.',
        'Empieza entre 78% y 84% (o usa WebP para mejor rendimiento).',
        'Compara píxeles en el deslizador Antes/Después antes de guardar.',
      ],
      deepGuidance: [
        'Podrás inspeccionar ratios de compresión exactos y vista comparativa en lugar de aplicar recortes ciegos.',
      ],
      faqs: [
        {
          q: '¿Cómo evitar bloques pixelados en compresión con pérdida?',
          a: 'Mantén la calidad igual o superior al 70% y deja activo el escalado gradual de dimensiones.',
        },
      ],
    },
    'compress-image-on-iphone-and-android': {
      title: 'Comprimir Imágenes en iPhone, iPad y Android Sin Instalar Apps',
      metaDescription:
        'Reduce el peso de fotos en iPhone, iPad y Android directamente desde Safari o Chrome—sin descargar apps ni subir tus fotos.',
      h1: 'Comprimir Fotos en iPhone, iPad y Android Sin Apps',
      directAnswer:
        'Abre ImageCompressPlus en Safari (iOS) o Chrome (Android), toca Examinar archivos para elegir de tu galería y reduce cualquier foto a 50 KB, 100 KB o 500 KB localmente.',
      recommendedSpecs: [
        { label: 'iPhone / iPad (iOS)', value: 'Funciona nativamente en Safari (convierte HEIC)' },
        { label: 'Móviles Android', value: 'Compatible con Chrome y Samsung Internet' },
        { label: 'Instalación Requerida', value: 'Ninguna — cero apps pesadas ni permisos' },
      ],
      workflowSteps: [
        'Toca Examinar archivos en tu móvil y elige una o varias fotos.',
        'Selecciona el tamaño objetivo (p. ej. 50 KB o 100 KB).',
        'Comprime localmente y guarda directo en Archivos o Descargas.',
      ],
      deepGuidance: [
        'Evitas apps llenas de anuncios que piden acceso total a tu galería o suben tus fotos a la nube.',
      ],
      faqs: [
        {
          q: '¿Funciona con fotos del carrete del iPhone en Safari?',
          a: 'Sí. Al elegir desde la Fototeca en iOS Safari, iOS entrega una imagen compatible lista para comprimir al peso exacto.',
        },
      ],
    },
    'compress-image-on-windows-and-mac': {
      title: 'Comprimir Imágenes y Carpetas en Windows, Mac y Portátil',
      metaDescription:
        'Comprime fotos sueltas o carpetas enteras de imágenes en Windows 10/11, macOS, MacBook y Chromebook sin instalar programas.',
      h1: 'Comprimir Imágenes y Carpetas en Windows y Mac',
      directAnswer:
        'Olvida programas pesados: arrastra fotos o una carpeta entera desde el Explorador de Windows o Finder de Mac directamente al navegador y comprime localmente a cualquier límite KB.',
      recommendedSpecs: [
        { label: 'Windows 10 / 11', value: 'Arrastra carpetas directo desde el Explorador' },
        { label: 'macOS / MacBook', value: 'Funciona en Safari, Chrome, Arc y Firefox' },
        { label: 'Salida en ZIP', value: 'Conserva la estructura de subcarpetas en el .zip' },
      ],
      workflowSteps: [
        'Pulsa Seleccionar carpeta o arrastra cualquier carpeta desde tu equipo.',
        'Elige un límite común en KB o modo Calidad / Web.',
        'Procesa localmente sin subir nada y descarga el ZIP organizado.',
      ],
      deepGuidance: [
        'Las utilidades integradas del sistema requieren exportaciones manuales una a una; aquí procesas lotes y subcarpetas en un solo paso.',
      ],
      faqs: [
        {
          q: '¿Puedo comprimir una carpeta completa de imágenes en Windows o Mac?',
          a: 'Sí, pulsa Seleccionar carpeta o arrastra la carpeta entera directamente al cuadro de carga.',
        },
      ],
    },
  },
  pt: {
    'compress-images-for-online-application': {
      title: 'Comprimir Imagens para Concursos, Editais, Vistos e Vagas Online',
      metaDescription:
        'Reduza fotos 3x4, assinaturas, documentos e diplomas para 20 KB, 50 KB ou 100 KB sem enviar arquivos pessoais a servidores.',
      h1: 'Comprimir Imagens para Inscrições e Portais Online',
      directAnswer:
        'Portais de concursos, universidades e vistos costumam exigir arquivos JPG abaixo de 20 KB–100 KB. Use o modo Tamanho Alvo em JPG com "Abaixo do limite (≤)" mantendo documentos sigilosos só no seu dispositivo.',
      recommendedSpecs: [
        { label: 'Foto 3x4 / Passaporte', value: '350×450 px · 20–50 KB (JPG)' },
        { label: 'Assinatura Digitalizada', value: '300×120 px · 10–25 KB (JPG)' },
        { label: 'Diplomas e Identidades', value: '1000–1400 px · 80–200 KB (JPG)' },
      ],
      workflowSteps: [
        'Adicione foto, assinatura ou documento — nada sai do navegador.',
        'Escolha 20 KB, 50 KB ou 90 KB e mantenha saída JPG.',
        'Confira legibilidade no comparador Antes/Depois e baixe.',
      ],
      deepGuidance: [
        'Usar 45 KB ou 90 KB oferece margem contra limites medidos em bytes decimais nos sistemas de inscrição.',
      ],
      faqs: [
        {
          q: 'Qual formato usar em formulários de concurso e vistos?',
          a: 'Escolha sempre JPG / JPEG salvo se o edital exigir PNG explicitamente.',
        },
      ],
    },
    'compress-images-for-blog': {
      title: 'Comprimir Imagens para Blogs, Artigos e Portfólios',
      metaDescription:
        'Otimize imagens de posts e galerias de portfólio localmente para páginas rápidas e nitidez em telas de alta resolução.',
      h1: 'Comprimir Imagens para Blogs e Portfólios',
      directAnswer:
        'Mantenha imagens de artigos entre 50 KB–120 KB e destaques de portfólio em 150 KB–300 KB usando WebP ou JPG para melhorar seu SEO sem perder brilho.',
      recommendedSpecs: [
        { label: 'Capa de Artigo', value: '1200×630 ou 1600×900 px · 80–150 KB' },
        { label: 'Galeria Portfólio', value: '1600–2000 px largura · 150–300 KB' },
        { label: 'Melhor Formato', value: 'WebP ou PNG para texto nítido' },
      ],
      workflowSteps: [
        'Arraste todas as imagens do artigo de uma vez.',
        'Selecione 100 KB para cards ou 200 KB para fotos de destaque.',
        'Valide a nitidez e baixe o ZIP.',
      ],
      deepGuidance: ['Artigos com imagens leves carregam muito mais rápido em conexões 4G móveis.'],
      faqs: [
        {
          q: 'Qual o tamanho ideal para capa de post em blog?',
          a: 'Largura de 1200 px comprimida para 75 KB–140 KB em WebP ou JPG.',
        },
      ],
    },
    'compress-camera-photos': {
      title: 'Comprimir Fotos Pesadas de Câmera DSLR e Celular',
      metaDescription:
        'Reduza fotos de 5 MB–25 MB em 80%–92% direto no navegador sem perder nitidez nem enviar álbuns privados.',
      h1: 'Comprimir Fotos de Câmera DSLR e Celular Localmente',
      directAnswer:
        'Câmeras geram JPEGs de 12–48 MP em 98% de qualidade. Comprimir para 250 KB–1 MB economiza até 90% de espaço preservando excelente definição em tela.',
      recommendedSpecs: [
        { label: 'Arquivo / Prova Cliente', value: '2400–3200 px · 500 KB – 1 MB' },
        { label: 'Envio Web / Nuvem', value: '1600–1920 px · 150–300 KB' },
        { label: 'Privacidade', value: 'Remove coordenadas GPS EXIF automaticamente' },
      ],
      workflowSteps: [
        'Selecione a pasta de fotos da câmera.',
        'Escolha 500 KB ou 1 MB (ou Qualidade 82%–86%).',
        'Confira detalhes no comparador e baixe.',
      ],
      deepGuidance: ['Encolher 100 fotos de 8 MB para 500 KB libera mais de 750 MB na hora.'],
      faqs: [
        {
          q: 'Quanto posso comprimir uma foto de 10 MB sem perda visível?',
          a: 'Em geral cai limpa para 400 KB–900 KB (taxa 11:1 a 25:1) com aparência quase idêntica.',
        },
      ],
    },
    'lossless-image-compression': {
      title: 'Compressão de Imagem Sem Perdas — Otimizar PNG e SVG',
      metaDescription:
        'Comprima PNG e SVG sem artefatos JPG borrados. Limpe XML e otimize entropia PNG diretamente no navegador.',
      h1: 'Ferramenta de Otimização Sem Perdas (Lossless)',
      directAnswer:
        'A compressão sem perdas reorganiza padrões de pixels (PNG) ou limpa marcações XML redundantes (SVG) sem criar borrões em volta de textos ou logotipos.',
      recommendedSpecs: [
        { label: 'Formatos Sem Perdas', value: 'PNG e SVG' },
        { label: 'Melhores Casos', value: 'Logos, capturas UI, gráficos e ícones' },
        { label: 'Bônus', value: 'Otimização de paleta preservando transparência' },
      ],
      workflowSteps: [
        'Envie PNGs ou SVGs.',
        'Mantenha o formato original.',
        'Baixe arquivos limpos e sem metadados.',
      ],
      deepGuidance: ['Use compressão sem perdas para PNG e SVG, e perda perceptual controlada (80%+) para fotos.'],
      faqs: [
        {
          q: 'Qualquer imagem pode ser comprimida sem perda alguma?',
          a: 'PNG e SVG permitem redução sem perdas real (15%–55%); JPG é sempre com perdas.',
        },
      ],
    },
    'lossy-image-compression': {
      title: 'Compressão de Imagem Com Perdas Controlada para Fotos',
      metaDescription:
        'Encolha fotografias em 70%–92% usando compressão perceptual controlada em JPG, WebP ou AVIF no navegador.',
      h1: 'Compressão Controlada Com Perdas (Lossy)',
      directAnswer:
        'A compressão com perdas descarta microvariações imperceptíveis ao olho humano, atingindo reduções de 60% a 92% em fotografias com ótima nitidez.',
      recommendedSpecs: [
        { label: 'Formatos Recomendados', value: 'WebP, JPG / JPEG, AVIF' },
        { label: 'Faixa Sem Blocos', value: 'Qualidade entre 75% e 86%' },
        { label: 'Taxa Típica', value: '5:1 a 14:1 em fotos de câmera' },
      ],
      workflowSteps: [
        'Solte suas fotos e escolha Controle de Qualidade.',
        'Use 78%–84% (ou WebP para arquivos ainda menores).',
        'Inspecione no slider Antes/Depois antes de baixar.',
      ],
      deepGuidance: ['Acompanhe taxa exata de compressão e comparação visual em tempo real.'],
      faqs: [
        {
          q: 'Como evitar blocos quadrados na imagem?',
          a: 'Mantenha qualidade acima de 70% e deixe o redimensionamento gradual habilitado.',
        },
      ],
    },
    'compress-image-on-iphone-and-android': {
      title: 'Comprimir Imagens no iPhone, iPad e Android Sem Aplicativos',
      metaDescription:
        'Reduza o tamanho de fotos no iPhone e Android direto pelo Safari ou Chrome — sem instalar apps nem enviar fotos à nuvem.',
      h1: 'Comprimir Fotos no iPhone e Android Direto no Navegador',
      directAnswer:
        'Abra o site no Safari (iPhone) ou Chrome (Android), toque em Procurar Arquivos e reduza qualquer foto da galeria para 50 KB ou 100 KB localmente.',
      recommendedSpecs: [
        { label: 'iPhone / iPad (iOS)', value: 'Funciona direto no Safari (converte HEIC)' },
        { label: 'Celulares Android', value: 'Nativo no Chrome e Samsung Internet' },
        { label: 'Sem Instalação', value: 'Zero apps da loja ou permissões invasivas' },
      ],
      workflowSteps: [
        'Toque em Procurar Arquivos no celular e selecione suas fotos.',
        'Defina 50 KB, 100 KB ou outro valor.',
        'Comprima e salve direto na pasta Downloads ou Arquivos.',
      ],
      deepGuidance: ['Sem anúncios invasivos nem upload da sua galeria pessoal.'],
      faqs: [
        {
          q: 'Funciona com fotos da câmera do iPhone no Safari?',
          a: 'Sim, ao escolher na Fototeca pelo iOS Safari o sistema entrega uma versão compatível automaticamente.',
        },
      ],
    },
    'compress-image-on-windows-and-mac': {
      title: 'Comprimir Imagens e Pastas no Windows, Mac e Notebook',
      metaDescription:
        'Comprima fotos avulsas ou pastas inteiras no Windows 10/11, macOS e Chromebook direto no navegador sem instalar software.',
      h1: 'Comprimir Imagens e Pastas no Windows e Mac',
      directAnswer:
        'Arraste imagens ou uma pasta inteira do Windows Explorer ou Finder do Mac diretamente para o navegador para comprimir tudo localmente em um único ZIP.',
      recommendedSpecs: [
        { label: 'Windows 10 / 11', value: 'Arraste pastas direto do Explorer' },
        { label: 'macOS / MacBook', value: 'Funciona no Safari, Chrome e Firefox' },
        { label: 'Saída ZIP', value: 'Preserva estrutura de subpastas dentro do .zip' },
      ],
      workflowSteps: [
        'Clique em Selecionar pasta ou arraste uma pasta do computador.',
        'Defina o limite em KB ou modo Qualidade.',
        'Baixe todas as imagens otimizadas em um arquivo ZIP.',
      ],
      deepGuidance: ['Muito mais rápido que exportar arquivo por arquivo no Fotos ou Preview.'],
      faqs: [
        {
          q: 'Consigo comprimir uma pasta inteira com subpastas?',
          a: 'Sim, clique em Selecionar pasta ou arraste a pasta diretamente para a área de upload.',
        },
      ],
    },
  },
  fr: {
    'compress-images-for-online-application': {
      title: 'Compresser des Images pour Dossiers Administratifs & Candidatures',
      metaDescription:
        'Réduisez photos d’identité, signatures et justificatifs à 20 Ko, 50 Ko ou 100 Ko pour dossiers administratifs et visas sans téléversement.',
      h1: 'Compresser des Images pour Candidatures & Démarches en Ligne',
      directAnswer:
        'Les portails administratifs et de recrutement limitent souvent les pièces jointes à 20 Ko–100 Ko au format JPG. Activez "Sous la limite (≤)" en JPG pour garantir la conformité sans envoyer vos pièces.',
      recommendedSpecs: [
        { label: 'Photo d’identité', value: '350×450 px · 20–50 Ko (JPG)' },
        { label: 'Signature numérisée', value: '300×120 px · 10–25 Ko (JPG)' },
        { label: 'Diplômes & Pièces', value: '1000–1400 px · 80–200 Ko (JPG)' },
      ],
      workflowSteps: [
        'Déposez votre justificatif — aucun octet ne quitte votre appareil.',
        'Choisissez 20 Ko, 50 Ko ou 90 Ko en sortie JPG.',
        'Vérifiez la lisibilité du texte puis téléchargez.',
      ],
      deepGuidance: ['Choisir 45 Ko ou 90 Ko laisse une marge sûre face aux limites en octets décimaux.'],
      faqs: [
        {
          q: 'Quel format privilégier pour les démarches officielles ?',
          a: 'Utilisez toujours JPG / JPEG sauf mention contraire expresse demandant du PNG.',
        },
      ],
    },
    'compress-images-for-blog': {
      title: 'Compresser des Images pour Blogs & Portfolios Créatifs',
      metaDescription:
        'Allégez vos visuels d’articles et galeries portfolio localement pour un chargement rapide et un affichage net sur écrans Retina.',
      h1: 'Compresser des Images pour Blogs & Portfolios',
      directAnswer:
        'Gardez les captures d’article entre 50 Ko et 120 Ko et les photos de portfolio entre 150 Ko et 300 Ko en WebP ou JPG soigné.',
      recommendedSpecs: [
        { label: 'Couverture d’article', value: '1200×630 ou 1600×900 px · 80–150 Ko' },
        { label: 'Vitrine Portfolio', value: '1600–2000 px large · 150–300 Ko' },
        { label: 'Format optimal', value: 'WebP ou PNG pour captures texte' },
      ],
      workflowSteps: [
        'Déposez tout le dossier d’illustrations de votre article.',
        'Réglez sur 100 Ko ou 200 Ko.',
        'Contrôlez la netteté et téléchargez en ZIP.',
      ],
      deepGuidance: ['Des articles légers réduisent le taux de rebond sur mobile.'],
      faqs: [
        {
          q: 'Quel poids viser pour une image mise en avant ?',
          a: 'Environ 1200 px de large pour 75 Ko–140 Ko en WebP ou JPG.',
        },
      ],
    },
    'compress-camera-photos': {
      title: 'Compresser les Photos Haute Résolution Reflex & Smartphone',
      metaDescription:
        'Réduisez des photos de 5 Mo–25 Mo de 80% à 92% dans votre navigateur sans perte visuelle notable ni envoi sur serveur.',
      h1: 'Compresser des Photos Reflex & Smartphone Localement',
      directAnswer:
        'Les appareils récents enregistrent en JPEG à 95%–100% de qualité. Passer à 250 Ko–1 Mo économise jusqu’à 90% d’espace tout en restant très net à l’écran.',
      recommendedSpecs: [
        { label: 'Archive / Épreuve client', value: '2400–3200 px · 500 Ko – 1 Mo' },
        { label: 'Partage Web / Cloud', value: '1600–1920 px · 150–300 Ko' },
        { label: 'Confidentialité', value: 'Supprime les balises GPS EXIF automatiquement' },
      ],
      workflowSteps: [
        'Sélectionnez le dossier de photos.',
        'Choisissez 500 Ko ou 1 Mo (ou mode Qualité 82%–86%).',
        'Vérifiez le rendu et téléchargez.',
      ],
      deepGuidance: ['Alléger 100 photos de 8 Mo à 500 Ko libère plus de 750 Mo immédiatement.'],
      faqs: [
        {
          q: 'De combien peut-on compresser une photo de 10 Mo sans perte visible ?',
          a: 'Elle descend généralement entre 400 Ko et 900 Ko (ratio 11:1 à 25:1) sans dégradation notable.',
        },
      ],
    },
    'lossless-image-compression': {
      title: 'Compression d’Image Sans Perte — Optimiser PNG & SVG',
      metaDescription:
        'Compressez PNG et SVG sans artefacts JPEG flous. Nettoyez le XML et optimisez l’entropie PNG localement.',
      h1: 'Outil d’Optimisation d’Image Sans Perte',
      directAnswer:
        'La compression sans perte réorganise les motifs de pixels (PNG) ou épure le XML (SVG) sans jamais créer de bavures autour des lettres ou logos.',
      recommendedSpecs: [
        { label: 'Formats Sans Perte', value: 'PNG et SVG' },
        { label: 'Sujets idéaux', value: 'Logos, captures UI, schémas, icônes' },
        { label: 'Option utile', value: 'Optimisation de palette avec transparence' },
      ],
      workflowSteps: [
        'Importez vos PNG ou SVG.',
        'Conservez le format d’origine.',
        'Téléchargez des fichiers propres sans métadonnées.',
      ],
      deepGuidance: ['Utilisez le sans perte pour PNG/SVG et une qualité 80%+ pour vos photographies.'],
      faqs: [
        {
          q: 'Peut-on compresser n’importe quelle image sans aucune perte ?',
          a: 'PNG et SVG gèrent la compression sans perte (15%–55% d’économie), contrairement au JPG qui reste avec perte.',
        },
      ],
    },
    'lossy-image-compression': {
      title: 'Compression Avec Perte Contrôlée — Gain Maximal sur Photos',
      metaDescription:
        'Réduisez vos photos de 70% à 92% avec une compression perceptuelle maîtrisée en JPG, WebP ou AVIF dans votre navigateur.',
      h1: 'Outil de Compression Avec Perte Maîtrisée',
      directAnswer:
        'La compression avec perte élimine les nuances chromatiques imperceptibles pour réduire le poids des photos de 60% à 92% tout en conservant un rendu net.',
      recommendedSpecs: [
        { label: 'Formats recommandés', value: 'WebP, JPG / JPEG, AVIF' },
        { label: 'Plage sans artefacts', value: 'Qualité 75% – 86%' },
        { label: 'Ratio courant', value: '5:1 à 14:1 sur photos' },
      ],
      workflowSteps: [
        'Déposez vos photos et choisissez Contrôle Qualité.',
        'Démarrez à 78%–84% (ou choisissez WebP).',
        'Vérifiez au curseur Avant/Après puis téléchargez.',
      ],
      deepGuidance: ['Suivez votre ratio exact au lieu de deviner à l’aveugle.'],
      faqs: [
        {
          q: 'Comment éviter les blocs de pixels ?',
          a: 'Restez à 70% minimum et laissez la mise à l’échelle intelligente activée.',
        },
      ],
    },
    'compress-image-on-iphone-and-android': {
      title: 'Compresser des Images sur iPhone, iPad & Android Sans Application',
      metaDescription:
        'Réduisez vos photos smartphone directement dans Safari ou Chrome sans installer d’application ni envoyer vos clichés.',
      h1: 'Compresser sur iPhone, iPad & Android Sans App',
      directAnswer:
        'Ouvrez le site dans iOS Safari ou Android Chrome, touchez Parcourir les fichiers pour choisir vos photos et réduisez-les à 50 Ko ou 100 Ko sur l’appareil.',
      recommendedSpecs: [
        { label: 'iPhone / iPad', value: 'Natif dans Safari (gère le HEIC)' },
        { label: 'Android', value: 'Natif dans Chrome & Samsung Internet' },
        { label: 'Application requise', value: 'Aucune — zéro installation' },
      ],
      workflowSteps: [
        'Touchez Parcourir les fichiers depuis votre téléphone.',
        'Choisissez 50 Ko ou 100 Ko.',
        'Enregistrez directement dans Fichiers ou Téléchargements.',
      ],
      deepGuidance: ['Évitez les applications bourrées de publicités exigeant l’accès complet à votre galerie.'],
      faqs: [
        {
          q: 'Est-ce compatible avec la photothèque iPhone sous Safari ?',
          a: 'Oui, iOS transmet directement une image compatible prête à être compressée localement.',
        },
      ],
    },
    'compress-image-on-windows-and-mac': {
      title: 'Compresser des Images et Dossiers sur Windows, Mac & PC',
      metaDescription:
        'Compressez des photos ou des dossiers entiers sur Windows 10/11, macOS et Chromebook sans installer de logiciel.',
      h1: 'Compresser des Images et Dossiers sur Windows & Mac',
      directAnswer:
        'Glissez des images ou tout un dossier depuis l’Explorateur Windows ou le Finder Mac directement dans votre navigateur pour tout compresser localement en un ZIP.',
      recommendedSpecs: [
        { label: 'Windows 10 / 11', value: 'Glisser-déposer de dossiers natif' },
        { label: 'macOS / MacBook', value: 'Compatible Safari, Chrome, Firefox' },
        { label: 'Export ZIP', value: 'Conserve l’arborescence des sous-dossiers' },
      ],
      workflowSteps: [
        'Cliquez sur Choisir un dossier ou glissez votre dossier.',
        'Fixez votre limite en Ko ou le mode Qualité.',
        'Téléchargez le ZIP prêt à l’emploi.',
      ],
      deepGuidance: ['Beaucoup plus rapide que d’exporter manuellement image par image.'],
      faqs: [
        {
          q: 'Puis-je compresser un dossier complet avec sous-dossiers ?',
          a: 'Oui, via le bouton Choisir un dossier ou par glisser-déposer.',
        },
      ],
    },
  },
  de: {
    'compress-images-for-online-application': {
      title: 'Bilder für Online-Bewerbungen, Behörden & Portale komprimieren',
      metaDescription:
        'Passfotos, Unterschriften und Zeugnisscans ohne Server-Upload auf exakte 20 KB, 50 KB oder 100 KB für Portale verkleinern.',
      h1: 'Bilder für Online-Bewerbungen & Dokument-Uploads komprimieren',
      directAnswer:
        'Bewerbungs-, Visum- und Hochschulportale verlangen oft JPG-Dateien unter 20 KB–100 KB. Nutzen Sie „Unter Limit (≤)“ im JPG-Format, damit sensible Unterlagen sicher auf Ihrem Gerät bleiben.',
      recommendedSpecs: [
        { label: 'Bewerbungs-/Passfoto', value: '350×450 px · 20–50 KB (JPG)' },
        { label: 'Gescannte Unterschrift', value: '300×120 px · 10–25 KB (JPG)' },
        { label: 'Zeugnisse & Ausweise', value: '1000–1400 px · 80–200 KB (JPG)' },
      ],
      workflowSteps: [
        'Legen Sie Foto oder Dokument ab – kein Byte verlässt Ihren Browser.',
        'Wählen Sie 20 KB, 50 KB oder 90 KB als JPG.',
        'Prüfen Sie die Lesbarkeit im Vergleich und laden Sie herunter.',
      ],
      deepGuidance: ['Mit 45 KB oder 90 KB haben Sie Puffer gegenüber dezimal rechnenden Upload-Portalen.'],
      faqs: [
        {
          q: 'Welches Format akzeptieren Bewerbungsportale am sichersten?',
          a: 'Wählen Sie JPG / JPEG, sofern nicht ausdrücklich PNG gefordert wird.',
        },
      ],
    },
    'compress-images-for-blog': {
      title: 'Bilder für Blogs, Artikel & Portfolios komprimieren',
      metaDescription:
        'Blog-Screenshots und Portfoliofotos lokal im Browser für schnelle Ladezeiten und scharfe Retina-Darstellung optimieren.',
      h1: 'Bilder für Blogs & Portfolios optimieren',
      directAnswer:
        'Halten Sie Bloggrafiken bei 50 KB–120 KB und Portfolio-Motive bei 150 KB–300 KB in WebP oder klarem JPG.',
      recommendedSpecs: [
        { label: 'Beitrags-Titelbild', value: '1200×630 oder 1600×900 px · 80–150 KB' },
        { label: 'Portfolio-Ansicht', value: '1600–2000 px Breite · 150–300 KB' },
        { label: 'Bestes Format', value: 'WebP oder PNG für UI-Texte' },
      ],
      workflowSteps: [
        'Ziehen Sie alle Artikelbilder in den Stapel.',
        'Wählen Sie 100 KB oder 200 KB.',
        'Schärfe prüfen und als ZIP sichern.',
      ],
      deepGuidance: ['Schlanke Blogbilder verbessern mobile Absprungraten und Core Web Vitals.'],
      faqs: [
        {
          q: 'Wie groß sollten Titelbilder für Blogs sein?',
          a: 'Etwa 1200 px breit und 75 KB–140 KB groß in WebP oder JPG.',
        },
      ],
    },
    'compress-camera-photos': {
      title: 'Hochauflösende DSLR- & Smartphone-Kamerafotos komprimieren',
      metaDescription:
        'Verkleinern Sie 5 MB–25 MB Kamerafotos lokal um 80%–92% ohne sichtbaren Schärfeverlust oder Cloud-Upload.',
      h1: 'DSLR- & Smartphone-Fotos lokal komprimieren',
      directAnswer:
        'Kameras speichern JPEGs oft unnötig bei 98% Qualität. Komprimierung auf 250 KB–1 MB spart bis zu 90% Speicherplatz bei praktisch identischer Bildschirmschärfe.',
      recommendedSpecs: [
        { label: 'Archiv / Kundenabnahme', value: '2400–3200 px · 500 KB – 1 MB' },
        { label: 'Web / Cloud-Versand', value: '1600–1920 px · 150–300 KB' },
        { label: 'Datenschutz-Plus', value: 'Entfernt EXIF-GPS-Standorte automatisch' },
      ],
      workflowSteps: [
        'Fotoordner auswählen oder ablegen.',
        '500 KB oder 1 MB wählen (oder Qualität 82%–86%).',
        'Im Vergleichsregler prüfen und laden.',
      ],
      deepGuidance: ['100 Fotos von 8 MB auf 500 KB zu verkleinern spart sofort über 750 MB Speicher.'],
      faqs: [
        {
          q: 'Wie stark lässt sich ein 10-MB-Kamerafoto ohne sichtbaren Verlust komprimieren?',
          a: 'Meist auf 400 KB–900 KB (Kompressionsfaktor 11:1 bis 25:1) ohne sichtbare Einbußen auf Monitoren.',
        },
      ],
    },
    'lossless-image-compression': {
      title: 'Verlustfreie Bildkomprimierung — PNG & SVG sicher verkleinern',
      metaDescription:
        'PNG und SVG ohne unscharfe JPG-Artefakte komprimieren. XML bereinigen und PNG-Entropie lokal optimieren.',
      h1: 'Verlustfreies Bildoptimierungs-Tool',
      directAnswer:
        'Echte verlustfreie Komprimierung packt Pixelmuster effizienter (PNG) oder entfernt unnötiges XML (SVG) ganz ohne Kompressionsartefakte an Schrift oder Logos.',
      recommendedSpecs: [
        { label: 'Verlustfreie Formate', value: 'PNG und SVG' },
        { label: 'Ideal für', value: 'Logos, UI-Screenshots, Diagramme, Icons' },
        { label: 'Bonus', value: 'Palettenoptimierung mit voller Transparenz' },
      ],
      workflowSteps: [
        'PNG-Screenshots oder SVG-Icons hochladen.',
        'Originalformat beibehalten.',
        'Saubere Dateien ohne Metadaten laden.',
      ],
      deepGuidance: ['Nutzen Sie Lossless für PNG/SVG und hohe Lossy-Qualität (80%+) für Fotos.'],
      faqs: [
        {
          q: 'Lässt sich jedes Bild komplett verlustfrei komprimieren?',
          a: 'PNG und SVG unterstützen echte verlustfreie Optimierung (meist 15%–55% kleiner), während JPG immer verlustbehaftet ist.',
        },
      ],
    },
    'lossy-image-compression': {
      title: 'Kontrollierte verlustbehaftete Bildkomprimierung für Fotos',
      metaDescription:
        'Verkleinern Sie Fotos um 70%–92% mit kontrollierter perzeptueller Komprimierung in JPG, WebP oder AVIF direkt im Browser.',
      h1: 'Kontrollierter Verlustbehafteter Bildkompressor',
      directAnswer:
        'Verlustbehaftete Komprimierung entfernt für das Auge kaum sichtbare Farbnuancen und spart bei Fotos typischerweise 60%–92% Dateigröße.',
      recommendedSpecs: [
        { label: 'Empfohlene Formate', value: 'WebP, JPG / JPEG, AVIF' },
        { label: 'Artefaktfreier Bereich', value: '75% – 86% Qualität' },
        { label: 'Typische Rate', value: '5:1 bis 14:1 bei Kamerabildern' },
      ],
      workflowSteps: [
        'Fotos ablegen und Qualitätssteuerung wählen.',
        'Mit 78%–84% starten (oder WebP wählen).',
        'Details im Vorher/Nachher-Slider kontrollieren.',
      ],
      deepGuidance: ['Sie sehen exakte Kompressionsfaktoren statt blinder Einheitskompression.'],
      faqs: [
        {
          q: 'Wie vermeide ich unschöne Blockartefakte?',
          a: 'Bleiben Sie bei mindestens 70% Qualität und nutzen Sie schrittweise Skalierung.',
        },
      ],
    },
    'compress-image-on-iphone-and-android': {
      title: 'Bilder auf iPhone, iPad & Android im Browser komprimieren (Ohne App)',
      metaDescription:
        'Handyfotos auf iPhone, iPad und Android direkt in Safari oder Chrome verkleinern – ohne App-Installation und ohne Cloud-Upload.',
      h1: 'Fotos auf iPhone & Android ohne App komprimieren',
      directAnswer:
        'Öffnen Sie die Seite in iOS Safari oder Android Chrome, wählen Sie Fotos aus der Mediathek und komprimieren Sie lokal auf 50 KB oder 100 KB.',
      recommendedSpecs: [
        { label: 'iPhone / iPad', value: 'Nativ in Safari (wandelt HEIC automatisch)' },
        { label: 'Android-Smartphones', value: 'Läuft in Chrome & Samsung Internet' },
        { label: 'App nötig?', value: 'Nein – null App-Store-Ballast' },
      ],
      workflowSteps: [
        'Dateien durchsuchen antippen und Fotos wählen.',
        'Zielgröße wie 50 KB oder 100 KB festlegen.',
        'Direkt in Dateien oder Downloads speichern.',
      ],
      deepGuidance: ['Keine werbeverseuchten Apps mit Vollzugriff auf Ihre Fotobibliothek.'],
      faqs: [
        {
          q: 'Funktioniert es mit der iPhone-Fotomediathek?',
          a: 'Ja, iOS Safari liefert beim Auswählen aus Fotos automatisch ein kompatibles Format.',
        },
      ],
    },
    'compress-image-on-windows-and-mac': {
      title: 'Bilder & ganze Ordner unter Windows, Mac & Laptop komprimieren',
      metaDescription:
        'Einzelne Fotos oder ganze Bilderordner auf Windows 10/11, macOS und Chromebook lokal im Browser ohne Installation komprimieren.',
      h1: 'Bilder & Ordner auf Windows & Mac lokal komprimieren',
      directAnswer:
        'Ziehen Sie einzelne Dateien oder ganze Ordner aus dem Windows-Explorer bzw. macOS Finder direkt in den Browser, um alles lokal als ZIP zu komprimieren.',
      recommendedSpecs: [
        { label: 'Windows 10 / 11', value: 'Ordner direkt aus dem Explorer ziehen' },
        { label: 'macOS / MacBook', value: 'Läuft in Safari, Chrome & Firefox' },
        { label: 'ZIP-Export', value: 'Behält Ordnerstruktur im .zip bei' },
      ],
      workflowSteps: [
        'Ordner auswählen klicken oder Ordner per Drag-and-Drop einfügen.',
        'KB-Limit oder Qualitätsstufe wählen.',
        'Fertiges ZIP lokal herunterladen.',
      ],
      deepGuidance: ['Ideal für große Projektordner ohne lokale Softwareinstallation.'],
      faqs: [
        {
          q: 'Kann ich einen ganzen Ordner samt Unterordnern komprimieren?',
          a: 'Ja, über „Ordner auswählen“ oder direktes Ziehen des Ordners.',
        },
      ],
    },
  },
  ja: {
    'compress-images-for-online-application': {
      title: 'Web応募・証明写真・書類アップロード向けの画像圧縮',
      metaDescription:
        '証明写真・署名・身分証スキャンをサーバー送信なしで20KB・50KB・100KBへ正確に調整。就活・入試・ビザ申請に最適です。',
      h1: 'Web申請・採用応募・証明写真の画像圧縮',
      directAnswer:
        '行政・求人・入試のアップロードフォームはJPG形式で20KB〜100KB以下を厳守するケースが大半です。「上限以下 (≤)」とJPG出力を使えば個人情報も安全に規定容量へ収まります。',
      recommendedSpecs: [
        { label: '証明写真・履歴書用', value: '350×450 px · 20–50 KB (JPG)' },
        { label: '署名スキャン', value: '300×120 px · 10–25 KB (JPG)' },
        { label: '証明書・身分証', value: '1000–1400 px · 80–200 KB (JPG)' },
      ],
      workflowSteps: [
        '証明写真や書類を投入（端末外へ一切送信されません）。',
        '20 KB・50 KBまたは90 KBを選び出力形式をJPGに設定。',
        '文字や顔の見やすさを確認して保存します。',
      ],
      deepGuidance: ['100KB上限のフォームでは少し余裕を見た90KB設定にすると10進計算サイトでも弾かれません。'],
      faqs: [
        {
          q: '求人・行政申請ではどの形式を選べばいいですか？',
          a: 'PNG指定がない限りJPG / JPEGを選択してください。多くの申請フォームはWebPに対応していません。',
        },
      ],
    },
    'compress-images-for-blog': {
      title: 'ブログ記事・ポートフォリオ向けの画像軽量化',
      metaDescription:
        'ブログの図解や写真ポートフォリオを高精細なまま軽量化し、表示速度と検索評価を向上させます。',
      h1: 'ブログ・Web執筆・ポートフォリオ向け画像圧縮',
      directAnswer:
        '本文スクリーンショットは50KB〜120KB、作品の大型写真は150KB〜300KBを目安にWebPまたはJPGへ最適化すると表示が劇的に速くなります。',
      recommendedSpecs: [
        { label: '記事アイキャッチ', value: '1200×630 または 1600×900 px · 80–150 KB' },
        { label: '作品ショーケース', value: '幅 1600–2000 px · 150–300 KB' },
        { label: '推奨形式', value: 'WebP または文字入りPNG' },
      ],
      workflowSteps: [
        '記事用の画像フォルダごとドロップ。',
        '100 KBまたは200 KBを選択。',
        '前後比較で確認してZIP一括保存。',
      ],
      deepGuidance: ['モバイル閲覧時のデータ消費を抑え直帰率を下げられます。'],
      faqs: [
        {
          q: 'ブログのアイキャッチ画像はどれくらいの容量が理想ですか？',
          a: '幅1200px前後・75KB〜140KB（WebP/JPG）が理想です。',
        },
      ],
    },
    'compress-camera-photos': {
      title: '一眼レフ・スマホ高画質写真のローカル一括圧縮',
      metaDescription:
        '5MB〜25MBのカメラ写真をブラウザ内で80%〜92%軽量化。見栄えを保ったままストレージ節約できます。',
      h1: '一眼カメラ・スマホ高解像度写真の容量削減',
      directAnswer:
        'カメラ書き出しJPGは過剰な高品質設定のため巨大です。250KB〜1MB（横幅1920〜2500px程度）へ圧縮すれば最大90%容量を減らしつつモニターでほぼ同じ綺麗さを保てます。',
      recommendedSpecs: [
        { label: '保存・クライアント確認用', value: '2400–3200 px · 500 KB – 1 MB' },
        { label: 'Web公開・共有用', value: '1600–1920 px · 150–300 KB' },
        { label: 'プライバシー対策', value: '撮影場所GPSなどEXIFを自動削除' },
      ],
      workflowSteps: [
        'カメラ写真フォルダを選択またはドロップ。',
        '500 KB / 1 MB（または画質82%〜86%）を選択。',
        '細部を確認して保存します。',
      ],
      deepGuidance: ['8MBの写真100枚を500KBに減らすだけで750MB以上の空き容量が生まれます。'],
      faqs: [
        {
          q: '10MBの写真を目立たない劣化でどこまで小さくできますか？',
          a: '画面表示用途であれば400KB〜900KB（約11:1〜25:1圧縮）まで十分に綺麗さを保てます。',
        },
      ],
    },
    'lossless-image-compression': {
      title: '可逆画像圧縮（Lossless）— PNG・SVGを劣化ゼロで軽量化',
      metaDescription:
        'PNGやSVGをブロックノイズなしで圧縮。XML整理とPNGエントロピー最適化をブラウザ内で完結。',
      h1: '可逆（ロスレス）画像最適化ツール',
      directAnswer:
        '可逆圧縮はピクセル配列の効率化（PNG）や不要XMLの削除（SVG）によって文字やロゴのエッジを一切にじませず軽量化します。',
      recommendedSpecs: [
        { label: '主な可逆形式', value: 'PNG・SVG' },
        { label: '適した素材', value: 'ロゴ、UIスクショ、図表、アイコン' },
        { label: '補助機能', value: '透過を保ったままのパレット減色' },
      ],
      workflowSteps: [
        'PNGまたはSVGファイルを投入。',
        '「元の形式を維持」を選択。',
        'メタデータ除去済みの綺麗なファイルを保存。',
      ],
      deepGuidance: ['ロゴ等は可逆PNG/SVG、写真は高画質非可逆（80%以上）と使い分けるのが最善です。'],
      faqs: [
        {
          q: 'あらゆる画像を完全無劣化で大幅に圧縮できますか？',
          a: 'PNGとSVGは完全可逆で15%〜55%程度減らせますが、写真は非可逆方式で大幅に減量するのが合理的です。',
        },
      ],
    },
    'lossy-image-compression': {
      title: '非可逆画像圧縮（Lossy）— 写真を最大90%以上軽量化',
      metaDescription:
        'JPG・WebP・AVIFの知覚圧縮によって写真のファイルサイズを70%〜92%削減するブラウザツール。',
      h1: '高画質コントロール付き非可逆画像圧縮ツール',
      directAnswer:
        '非可逆圧縮は人間の視覚が区別しにくい微細な色調差を取り除き、自然写真の容量を60%〜92%削減します。',
      recommendedSpecs: [
        { label: '推奨非可逆形式', value: 'WebP・JPG・AVIF' },
        { label: '劣化の目立たない品質', value: '品質スライダー 75% – 86%' },
        { label: '標準的な圧縮倍率', value: '5:1 〜 14:1' },
      ],
      workflowSteps: [
        '写真をドロップして画質コントロールを開く。',
        '78%〜84%（またはWebP出力）を選択。',
        '前後比較スライダーで確認してダウンロード。',
      ],
      deepGuidance: ['圧縮率倍率を確認しながら納得の境界線を自分で決められます。'],
      faqs: [
        {
          q: 'ブロックノイズが出ないようにするには？',
          a: '品質70%以上を保ち、必要時は「段階的解像度縮小」を併用してください。',
        },
      ],
    },
    'compress-image-on-iphone-and-android': {
      title: 'iPhone・iPad・Androidのブラウザだけで画像を圧縮（アプリ不要）',
      metaDescription:
        'アプリをインストールせずSafariやChrome上でスマホ写真を50KB・100KBに安全軽量化できます。',
      h1: 'アプリ不要でiPhone・Androidから画像を圧縮',
      directAnswer:
        'スマホのSafariやChromeで開き「ファイルを選択」からカメラロールを選ぶだけで、50KBや100KBへ端末内処理で圧縮できます。',
      recommendedSpecs: [
        { label: 'iPhone / iPad', value: 'Safari標準対応（HEIC自動変換）' },
        { label: 'Android', value: 'Chrome / Samsungブラウザ対応' },
        { label: 'アプリインストール', value: '不要・写真アクセス権限リスクなし' },
      ],
      workflowSteps: [
        'スマホから「ファイルを選択」で写真を選ぶ。',
        '50 KBまたは100 KBを選択。',
        '処理後そのまま端末に保存。',
      ],
      deepGuidance: ['広告だらけの圧縮アプリに全写真アクセスを許可する必要がありません。'],
      faqs: [
        {
          q: 'iPhoneの標準カメラ写真（HEIC）もSafariでそのまま使えますか？',
          a: 'はい、Safariから写真ライブラリを選ぶとiOSが自動で互換画像へ変換して渡します。',
        },
      ],
    },
    'compress-image-on-windows-and-mac': {
      title: 'Windows・Mac・ノートPCのブラウザで画像やフォルダを一括圧縮',
      metaDescription:
        'ソフトを入れずにWindows 10/11やmacOS上の画像やフォルダ丸ごとをブラウザ内で一括圧縮しZIP保存できます。',
      h1: 'Windows・Macでのローカル画像・フォルダ圧縮',
      directAnswer:
        'エクスプローラーやFinderから画像フォルダごとブラウザへドラッグするだけで、階層構造を保ったままローカル圧縮しZIP出力できます。',
      recommendedSpecs: [
        { label: 'Windows 10 / 11', value: 'エクスプローラーからフォルダをドロップ' },
        { label: 'macOS / MacBook', value: 'Safari・Chrome・Firefox対応' },
        { label: 'ZIP構造', value: 'サブフォルダ階層をそのまま維持して保存' },
      ],
      workflowSteps: [
        '「フォルダを選択」またはフォルダごとドロップ。',
        '目標KBまたは画質設定を選択。',
        'ZIPでローカルに一括ダウンロード。',
      ],
      deepGuidance: ['1枚ずつ手動保存する手間をなくしフォルダ単位で高速処理します。'],
      faqs: [
        {
          q: 'サブフォルダを含むフォルダ丸ごとの圧縮に対応していますか？',
          a: 'はい、「フォルダを選択」ボタンまたはフォルダのドラッグ＆ドロップで再帰的に読み込みます。',
        },
      ],
    },
  },
  'zh-cn': {
    'compress-images-for-online-application': {
      title: '网申报名、证件照、签字扫描件大小压缩（精准 20KB/50KB/100KB）',
      metaDescription:
        '无需上传服务器，在本地浏览器将证件照、手写签名与资格证书压缩到 20KB、50KB 或 100KB 以内，满足各类网申及求职系统要求。',
      h1: '网申报名、求职简历与证件照大小压缩',
      directAnswer:
        '考试、签证与招聘网申通常严格要求 JPG 小于 20KB–100KB。开启“目标体积模式”并输出 JPG、勾选“不超过上限 (≤)”，既能一次通过审核又保证身份证件不外泄。',
      recommendedSpecs: [
        { label: '标准证件照', value: '350×450 px · 20–50 KB (JPG)' },
        { label: '电子签名扫描', value: '300×120 px · 10–25 KB (JPG)' },
        { label: '学历与身份证', value: '1000–1400 px · 80–200 KB (JPG)' },
      ],
      workflowSteps: [
        '上传证件照或扫描件——文件全程绝不离开您的浏览器。',
        '选择 20 KB、50 KB 或 90 KB，保持输出格式为 JPG。',
        '对比确认文字和五官清晰后下载提交。',
      ],
      deepGuidance: ['遇到 100KB 严格系统可选 90KB，避免部分后台按 100,000 字节十进制换算而被拒。'],
      faqs: [
        {
          q: '报名和求职网站应该选哪种图片格式？',
          a: '除非明确要求 PNG，否则一律选择 JPG / JPEG，老旧网申系统常拒绝 WebP。',
        },
      ],
    },
    'compress-images-for-blog': {
      title: '博客文章、自媒体与作品集图片压缩优化',
      metaDescription:
        '本地优化博客配图与高清作品集展示图，让文章加载飞快且在高分屏保持锐利细腻。',
      h1: '博客文章与作品集图片本地优化',
      directAnswer:
        '正文截图建议控制在 50KB–120KB，摄影作品集大图控制在 150KB–300KB，使用 WebP 或高质量 JPG 可兼顾页面秒开与视觉美感。',
      recommendedSpecs: [
        { label: '文章封面首图', value: '1200×630 或 1600×900 px · 80–150 KB' },
        { label: '作品集展示', value: '宽度 1600–2000 px · 150–300 KB' },
        { label: '推荐格式', value: 'WebP 或清晰文字 PNG' },
      ],
      workflowSteps: [
        '拖入整篇配图或作品集文件夹。',
        '设置 100 KB 或 200 KB 目标。',
        '滑动对比清晰度并打包 ZIP 下载。',
      ],
      deepGuidance: ['降低整页总图片字节量能大幅提升移动端停留率与搜索排名。'],
      faqs: [
        {
          q: '博客封面图多大最合适？',
          a: '宽度 1200px 左右、体积 75KB–140KB 的 WebP 或 JPG 最合适。',
        },
      ],
    },
    'compress-camera-photos': {
      title: '单反相机与高像素手机原图批量压缩瘦身',
      metaDescription:
        '在浏览器本地将 5MB–25MB 相机原图压缩缩小 80%–92%，释放大量存储空间且无需上传云端相册。',
      h1: '单反相机与高像素手机照片本地压缩',
      directAnswer:
        '数码相机和手机导出的原图常以 98% 高冗余画质保存。压缩至 250KB–1MB（或宽 1920–2500px）可省下 90% 存储空间，在电脑手机屏幕上观感几乎完全一致。',
      recommendedSpecs: [
        { label: '选片与存档', value: '2400–3200 px · 500 KB – 1 MB' },
        { label: '社交与云盘分享', value: '1600–1920 px · 150–300 KB' },
        { label: '隐私保护', value: '自动移除 EXIF GPS 定位及设备标签' },
      ],
      workflowSteps: [
        '选择相机照片文件夹直接拖入。',
        '选用 500 KB 或 1 MB（或画质模式 82%–86%）。',
        '滑块对比画质细节后保存。',
      ],
      deepGuidance: ['将 100 张 8MB 照片压缩至 500KB 可立省超过 750MB 硬盘与网盘空间。'],
      faqs: [
        {
          q: '10MB 相机照片不明显糊掉最多能压多小？',
          a: '通常可轻松降至 400KB–900KB（压缩比约 11:1 至 25:1）而屏幕观看无明显区别。',
        },
      ],
    },
    'lossless-image-compression': {
      title: '无损图片压缩工具 — 安全瘦身 PNG 与 SVG 矢量图',
      metaDescription:
        '无模糊块地缩小 PNG 和 SVG：在浏览器本地清理 SVG XML 冗余并优化 PNG 调色板与压缩熵。',
      h1: '无损图片压缩与矢量瘦身工具',
      directAnswer:
        '真正的无损压缩通过高效重排像素模式（PNG）或剔除冗余 XML 代码（SVG）减小体积，绝不会在文字和 Logo 边缘产生有损噪点。',
      recommendedSpecs: [
        { label: '无损格式支持', value: 'PNG 与 SVG' },
        { label: '最佳适用对象', value: 'Logo、软件截图、图表与图标' },
        { label: '进阶开关', value: '调色板优化（同时保留完整透明背景）' },
      ],
      workflowSteps: [
        '上传 PNG 截图或 SVG 矢量文件。',
        '输出格式选择“保留原格式”。',
        '下载去除了多余元数据的纯净文件。',
      ],
      deepGuidance: ['图形界面首选无损 PNG/SVG；实拍照片建议采用 80%+ 高保真有损压缩。'],
      faqs: [
        {
          q: '所有图片都能完全无损大幅缩小吗？',
          a: 'PNG 和 SVG 支持真正无损优化（常见节省 15%–55%），而 JPG 天生是有损编码。',
        },
      ],
    },
    'lossy-image-compression': {
      title: '可控有损图片压缩工具 — 大幅降低照片文件大小',
      metaDescription:
        '通过浏览器内受控的感知有损压缩（JPG、WebP、AVIF），将摄影照片安全减小 70%–92%。',
      h1: '可视化控质的有损图片压缩工具',
      directAnswer:
        '有损压缩剥离人眼不敏感的高频色度变化，在保持自然观感的同时实现 60%–92% 的高压缩率。',
      recommendedSpecs: [
        { label: '推荐有损格式', value: 'WebP、JPG / JPEG、AVIF' },
        { label: '清晰无块区间', value: '75% – 86% 画质' },
        { label: '常见压缩比', value: '5:1 至 14:1' },
      ],
      workflowSteps: [
        '拖入照片并切至“画质控制”模式。',
        '建议从 78%–84% 起步（或转为 WebP）。',
        '用前后对比滑块放大确认细节后下载。',
      ],
      deepGuidance: ['可直观查看压缩比例（如 8.5:1），自由平衡清晰度与体积。'],
      faqs: [
        {
          q: '如何避免有损压缩产生马赛克方块？',
          a: '保持画质不低于 70%，并开启“智能尺寸缩放”避免强压超高分辨率大图。',
        },
      ],
    },
    'compress-image-on-iphone-and-android': {
      title: 'iPhone、iPad 与安卓手机浏览器直接压缩图片（免装 App）',
      metaDescription:
        '直接在苹果 Safari 或安卓 Chrome 中将手机相册照片缩小到 50KB 或 100KB，无需下载任何 App，零云端上传。',
      h1: 'iPhone 与安卓手机免装 App 压缩照片',
      directAnswer:
        '用手机浏览器打开本页，点击“浏览文件”从相册挑图，即可直接在本地将照片压到 50KB、100KB 或 500KB，不占手机存储也不需授予隐私权限。',
      recommendedSpecs: [
        { label: 'iPhone / iPad', value: 'Safari 原生支持（自动兼容 HEIC）' },
        { label: '安卓手机', value: '支持 Chrome 及主流手机浏览器' },
        { label: '是否安装软件', value: '无需下载任何应用' },
      ],
      workflowSteps: [
        '点击浏览文件从手机相册挑选图片。',
        '选择所需体积（如 50 KB 或 100 KB）。',
        '压缩完成后直接保存到“文件”或相册下载目录。',
      ],
      deepGuidance: ['告别广告繁多且索要全盘相册权限的第三方压缩 App。'],
      faqs: [
        {
          q: 'iPhone 拍的照片在 Safari 中可以直接压缩吗？',
          a: '可以。在 iOS Safari 中选取照片图库时系统会自动转换成标准数据流并在本地完成压缩。',
        },
      ],
    },
    'compress-image-on-windows-and-mac': {
      title: 'Windows 与 Mac 电脑浏览器批量压缩图片和整个文件夹',
      metaDescription:
        '在 Windows 10/11、MacBook 或 Chromebook 上无需安装软件，直接拖拽整个图片文件夹完成本地压缩并导出 ZIP。',
      h1: 'Windows 与 Mac 本地压缩图片及整个文件夹',
      directAnswer:
        '直接将 Windows 资源管理器或 Mac 访达里的单个照片或整个文件夹（含子目录）拖进本页面，即可在浏览器本地完成压缩并保留目录结构导出 ZIP。',
      recommendedSpecs: [
        { label: 'Windows 10 / 11', value: '支持直接拖拽桌面文件夹' },
        { label: 'macOS / MacBook', value: '兼容 Safari、Chrome 与 Firefox' },
        { label: 'ZIP 结构', value: '在压缩包中完整保留多级目录路径' },
      ],
      workflowSteps: [
        '点击“选择文件夹”或直接拖入含图片的文件夹。',
        '设定统一 KB 限制或画质档位。',
        '一键本地打包为结构完整的 ZIP 下载。',
      ],
      deepGuidance: ['比系统自带看图软件一张张另存为快几十倍。'],
      faqs: [
        {
          q: '支持一次压缩整个包含多级子目录的图片文件夹吗？',
          a: '支持。点击“选择文件夹”或拖入文件夹都会自动递归收集图片并在 ZIP 内保留相对路径。',
        },
      ],
    },
  },
  hi: {
    'compress-images-for-online-application': {
      title: 'ऑनलाइन परीक्षा फॉर्म, जॉब पोर्टल और दस्तावेज़ों के लिए इमेज कंप्रेस करें',
      metaDescription:
        'सरकारी परीक्षा, नौकरी, वीज़ा व एडमिशन पोर्टल के लिए पासपोर्ट फोटो, साइन और दस्तावेज़ बिना अपलोड किए 20KB, 50KB या 100KB में बदलें।',
      h1: 'ऑनलाइन आवेदन, जॉब पोर्टल व दस्तावेज़ अपलोड हेतु इमेज कम्प्रेशन',
      directAnswer:
        'सरकारी और नौकरी पोर्टल अक्सर 20KB–100KB की सीमा में JPG फाइल मांगते हैं। "सीमा से कम (≤)" विकल्प के साथ JPG चुनें ताकि आपके निजी दस्तावेज़ सुरक्षित रहते हुए पहली बार में अपलोड हो जाएं।',
      recommendedSpecs: [
        { label: 'पासपोर्ट फोटो', value: '350×450 px · 20–50 KB (JPG)' },
        { label: 'हस्ताक्षर स्कैन', value: '300×120 px · 10–25 KB (JPG)' },
        { label: 'प्रमाणपत्र व आईडी', value: '1000–1400 px · 80–200 KB (JPG)' },
      ],
      workflowSteps: [
        'फोटो या हस्ताक्षर डालें—फाइल डिवाइस से बाहर नहीं जाएगी।',
        '20 KB, 50 KB या 90 KB और JPG आउटपुट चुनें।',
        'स्पष्टता की जांच करें और तुरंत डाउनलोड करें।',
      ],
      deepGuidance: ['100KB सीमा वाले पोर्टल पर 90KB चुनने से बाइट-गणना की गलती से अपलोड फेल नहीं होता।'],
      faqs: [
        {
          q: 'सरकारी व जॉब फॉर्म के लिए कौन सा फॉर्मेट चुनें?',
          a: 'हमेशा JPG / JPEG चुनें (जब तक पोर्टल विशेष रूप से PNG न मांगे)।',
        },
      ],
    },
    'compress-images-for-blog': {
      title: 'ब्लॉग, वेब पब्लिशिंग और पोर्टफोलियो के लिए इमेज ऑप्टिमाइज़ करें',
      metaDescription:
        'तेज़ पेज लोडिंग और शानदार विजुअल क्लैरिटी के लिए ब्लॉग फोटो व पोर्टफोलियो इमेज लोकल तौर पर कंप्रेस करें।',
      h1: 'ब्लॉग और पोर्टफोलियो के लिए इमेज कम्प्रेशन',
      directAnswer:
        'ब्लॉग स्क्रीनशॉट को 50KB–120KB और पोर्टफोलियो फोटो को 150KB–300KB के बीच WebP या JPG में रखें ताकि SEO और स्पीड दोनों बेहतरीन रहें।',
      recommendedSpecs: [
        { label: 'ब्लॉग फीचर्ड इमेज', value: '1200×630 या 1600×900 px · 80–150 KB' },
        { label: 'पोर्टफोलियो डिस्प्ले', value: '1600–2000 px चौड़ाई · 150–300 KB' },
        { label: 'उत्तम फॉर्मेट', value: 'WebP या साफ टेक्स्ट हेतु PNG' },
      ],
      workflowSteps: [
        'पूरे पोस्ट की इमेज एक साथ डालें।',
        '100 KB या 200 KB चुनें।',
        'स्लाइडर से जांचकर ZIP डाउनलोड करें।',
      ],
      deepGuidance: ['हल्की इमेज मोबाइल पाठकों के बाउंस रेट को तेजी से कम करती हैं।'],
      faqs: [
        {
          q: 'ब्लॉग पोस्ट कवर इमेज का सही साइज क्या होना चाहिए?',
          a: '1200px चौड़ाई और WebP या JPG में 75KB–140KB सर्वोत्तम रहता है।',
        },
      ],
    },
    'compress-camera-photos': {
      title: 'DSLR और स्मार्टफोन की हाई-रेज़ोल्यूशन कैमरा फोटो कंप्रेस करें',
      metaDescription:
        '5MB–25MB की भारी कैमरा फोटो को ब्राउज़र में 80%–92% तक छोटा करें—बिना क्वालिटी खराब किए और बिना क्लाउड अपलोड के।',
      h1: 'DSLR और स्मार्टफोन कैमरा फोटो लोकल कंप्रेस करें',
      directAnswer:
        'कैमरा फोन और DSLR भारी 12MP–48MP JPG बनाते हैं। इन्हें 250KB–1MB पर कंप्रेस करने से 90% तक स्टोरेज बचता है और स्क्रीन पर फोटो बिल्कुल साफ दिखती है।',
      recommendedSpecs: [
        { label: 'संग्रह / क्लाइंट प्रूफ', value: '2400–3200 px · 500 KB – 1 MB' },
        { label: 'वेब / शेयरिंग', value: '1600–1920 px · 150–300 KB' },
        { label: 'प्राइवेसी लाभ', value: 'GPS EXIF लोकेशन टैग अपने आप हटते हैं' },
      ],
      workflowSteps: [
        'कैमरा फोटो फ़ोल्डर चुनें या ड्रॉप करें।',
        '500 KB या 1 MB (अथवा 82%–86% क्वालिटी) चुनें।',
        'प्रीव्यू देखकर डाउनलोड करें।',
      ],
      deepGuidance: ['100 कैमरा फोटो (8MB) को 500KB करने से तुरंत 750MB से ज्यादा स्टोरेज बचता है।'],
      faqs: [
        {
          q: '10MB की कैमरा फोटो बिना स्पष्ट अंतर के कितनी छोटी हो सकती है?',
          a: 'आसानी से 400KB–900KB (11:1 से 25:1 कम्प्रेशन रेशियो) तक कम हो सकती है।',
        },
      ],
    },
    'lossless-image-compression': {
      title: 'लॉसलेस इमेज कम्प्रेशन टूल — PNG व SVG सुरक्षित छोटा करें',
      metaDescription:
        'बिना धुंधले JPG ब्लॉक बनाए PNG और SVG कंप्रेस करें। ब्राउज़र में XML और PNG डेटा लोकल ऑप्टिमाइज़ करें।',
      h1: 'लॉसलेस इमेज ऑप्टिमाइज़ेशन टूल',
      directAnswer:
        'सही लॉसलेस कम्प्रेशन PNG में पिक्सल पैटर्न को कसता है और SVG में फालतू XML हटाता है—जिससे टेक्स्ट और लोगो के किनारे बिल्कुल धुंधले नहीं होते।',
      recommendedSpecs: [
        { label: 'लॉसलेस फॉर्मेट', value: 'PNG और SVG' },
        { label: 'उत्तम विषय', value: 'लोगो, स्क्रीनशॉट, चार्ट और आइकन' },
        { label: 'विकल्प', value: 'पारदर्शिता सहित पैलेट ऑप्टिमाइज़ेशन' },
      ],
      workflowSteps: [
        'PNG या SVG फाइल अपलोड करें।',
        'आउटपुट फॉर्मेट में "मूल फॉर्मेट रखें" चुनें।',
        'साफ मेटाडेटा-रहित फाइल डाउनलोड करें।',
      ],
      deepGuidance: ['लोगो व टेक्स्ट के लिए लॉसलेस PNG/SVG और फोटो के लिए 80%+ लॉसी कम्प्रेशन सबसे बेहतर है।'],
      faqs: [
        {
          q: 'क्या हर इमेज बिना एक भी पिक्सल खोए बहुत छोटी हो सकती है?',
          a: 'PNG व SVG में सच्चा लॉसलेस (15%–55% बचत) संभव है, जबकि फोटो के लिए लॉसी कम्प्रेशन जरूरी है।',
        },
      ],
    },
    'lossy-image-compression': {
      title: 'लॉसी इमेज कम्प्रेशन टूल — फोटो साइज 70%–92% तक घटाएं',
      metaDescription:
        'ब्राउज़र के भीतर नियंत्रित लॉसी कम्प्रेशन से JPG, WebP या AVIF फोटो का साइज 70%–92% कम करें।',
      h1: 'नियंत्रित लॉसी इमेज कम्प्रेशन टूल',
      directAnswer:
        'लॉसी कम्प्रेशन आँखों को न दिखने वाले सूक्ष्म रंग अंतर हटाकर असली फोटोग्राफ का आकार 60% से 92% तक कम कर देता है।',
      recommendedSpecs: [
        { label: 'उत्तम फॉर्मेट', value: 'WebP, JPG / JPEG, AVIF' },
        { label: 'साफ क्वालिटी रेंज', value: '75% – 86% क्वालिटी स्लाइडर' },
        { label: 'सामान्य अनुपात', value: 'कैमरा फोटो पर 5:1 से 14:1' },
      ],
      workflowSteps: [
        'फोटो डालें और क्वालिटी मोड चुनें।',
        '78%–84% (या WebP) सेट करें।',
        'पहले/बाद स्लाइडर से शार्पनेस जांचकर डाउनलोड करें।',
      ],
      deepGuidance: ['आप कम्प्रेशन रेशियो देखकर गुणवत्ता और साइज का सटीक संतुलन बना सकते हैं।'],
      faqs: [
        {
          q: 'लॉसी कम्प्रेशन में फोटो फटने या ब्लॉक बनने से कैसे बचाएं?',
          a: 'क्वालिटी 70% या उससे ऊपर रखें और स्मार्ट डाइमेंशन स्केलिंग चालू रहने दें।',
        },
      ],
    },
    'compress-image-on-iphone-and-android': {
      title: 'iPhone, iPad और Android ब्राउज़र में बिना ऐप फोटो कंप्रेस करें',
      metaDescription:
        'बिना कोई ऐप डाउनलोड किए सीधे Safari या Chrome में अपने फोन की फोटो 50KB या 100KB तक छोटी करें।',
      h1: 'बिना ऐप इंस्टॉल किए iPhone व Android पर फोटो कंप्रेस करें',
      directAnswer:
        'अपने फोन पर Safari या Chrome खोलें, गैलरी से फोटो चुनें और बिना किसी ऐप परमिशन के 50KB या 100KB तक लोकल कंप्रेस करें।',
      recommendedSpecs: [
        { label: 'iPhone / iPad', value: 'Safari में सीधा सपोर्ट (HEIC भी चलता है)' },
        { label: 'Android फोन', value: 'Chrome और Samsung ब्राउज़र में तेज़' },
        { label: 'ऐप इंस्टॉल', value: 'शून्य — कोई भारी ऐप आवश्यक नहीं' },
      ],
      workflowSteps: [
        'फोन में ब्राउज़ बटन दबाकर फोटो चुनें।',
        '50 KB या 100 KB सेट करें।',
        'फाइल सीधे फोन के Downloads/Files में सेव करें।',
      ],
      deepGuidance: ['गैलरी एक्सेस मांगने वाले विज्ञापन-भरे ऐप्स से बचें।'],
      faqs: [
        {
          q: 'क्या iPhone Safari में सीधे कैमरा रोल की फोटो कंप्रेस होती है?',
          a: 'हाँ, Safari से फोटो चुनने पर iOS स्वतः उपयुक्त फॉर्मेट देकर लोकल कम्प्रेशन करता है।',
        },
      ],
    },
    'compress-image-on-windows-and-mac': {
      title: 'Windows, Mac और लैपटॉप ब्राउज़र में फोटो व पूरा फ़ोल्डर कंप्रेस करें',
      metaDescription:
        'Windows 10/11, macOS और Chromebook पर बिना सॉफ्टवेयर डाले एकल फोटो या पूरा फ़ोल्डर कंप्रेस करके ZIP डाउनलोड करें।',
      h1: 'Windows व Mac पर इमेज और फ़ोल्डर लोकल कंप्रेस करें',
      directAnswer:
        'किसी भारी सॉफ्टवेयर को इंस्टॉल किए बिना Windows Explorer या Mac Finder से पूरा इमेज फ़ोल्डर सीधे ड्रॉप करें और सब-फ़ोल्डर सहित एक ZIP प्राप्त करें।',
      recommendedSpecs: [
        { label: 'Windows 10 / 11', value: 'Explorer से फ़ोल्डर सीधे ड्रैग करें' },
        { label: 'macOS / MacBook', value: 'Safari, Chrome व Firefox में चलता है' },
        { label: 'ZIP आउटपुट', value: 'ZIP में फ़ोल्डर संरचना सुरक्षित रहती है' },
      ],
      workflowSteps: [
        '"फ़ोल्डर चुनें" दबाएं या फ़ोल्डर ड्रॉप करें।',
        'KB सीमा या क्वालिटी मोड सेट करें।',
        'तैयार ZIP आर्काइव डाउनलोड करें।',
      ],
      deepGuidance: ['एक-एक करके फाइल एक्सपोर्ट करने से कई गुना तेज़।'],
      faqs: [
        {
          q: 'क्या मैं सब-फ़ोल्डर सहित पूरा फ़ोल्डर एक साथ कंप्रेस कर सकता हूँ?',
          a: 'हाँ, "फ़ोल्डर चुनें" या ड्रैग-एंड-ड्रॉप से नेस्टेड फ़ोल्डर भी जुड़ जाते हैं।',
        },
      ],
    },
  },
  ar: {
    'compress-images-for-online-application': {
      title: 'ضغط الصور للتقديمات الإلكترونية والوظائف والوثائق الرسمية',
      metaDescription:
        'قلّص الصور الشخصية والتوقيعات والشهادات إلى 20 أو 50 أو 100 كيلوبايت لبوابات التوظيف والتأشيرات بدون رفع الملفات لأي خادم.',
      h1: 'ضغط الصور لطلبات التقديم الإلكترونية والوثائق',
      directAnswer:
        'تفرض بوابات التوظيف والتأشيرات والجامعات عادةً ملفات JPG أصغر من 20–100 كيلوبايت. اختر وضع "أقل من الحد (≤)" بصيغة JPG لضمان قبول الملف مع حفظ خصوصية مستنداتك محليًا.',
      recommendedSpecs: [
        { label: 'صورة شخصية / جواز', value: '350×450 بكسل · 20–50 ك.ب (JPG)' },
        { label: 'توقيع ممسوح ضوئيًا', value: '300×120 بكسل · 10–25 ك.ب (JPG)' },
        { label: 'الشهادات والهوية', value: '1000–1400 بكسل · 80–200 ك.ب (JPG)' },
      ],
      workflowSteps: [
        'أضف الصورة أو الوثيقة — لا تغادر بياناتك المتصفح إطلاقًا.',
        'اختر 20 KB أو 50 KB أو 90 KB بصيغة JPG.',
        'تحقق من وضوح النص والوجه ثم نزّل الملف.',
      ],
      deepGuidance: ['اختيار 45 KB أو 90 KB يمنح هامش أمان عند البوابات التي تحسب بالبايت العشري.'],
      faqs: [
        {
          q: 'ما أفضل صيغة لاستمارات التوظيف والبوابات الحكومية؟',
          a: 'استخدم دائمًا JPG / JPEG إلا إذا طُلبت صيغة PNG تحديدًا.',
        },
      ],
    },
    'compress-images-for-blog': {
      title: 'ضغط الصور للمدونات والمقالات ومعارض الأعمال الإبداعية',
      metaDescription:
        'حسّن لقطات الشاشة وصور المقالات ومعارض الأعمال محليًا لتسريع التحميل والحفاظ على حدة العرض على الشاشات الدقيقة.',
      h1: 'ضغط الصور للمدونات ومعارض الأعمال',
      directAnswer:
        'أبقِ لقطات المدونة بين 50–120 كيلوبايت وعروض الأعمال بين 150–300 كيلوبايت بصيغة WebP أو JPG لتحسين تصدر نتائج البحث دون إضعاف الصورة.',
      recommendedSpecs: [
        { label: 'غلاف المقال', value: '1200×630 أو 1600×900 بكسل · 80–150 ك.ب' },
        { label: 'معرض الأعمال', value: 'عرض 1600–2000 بكسل · 150–300 ك.ب' },
        { label: 'الصيغة الموصى بها', value: 'WebP أو PNG للنصوص الدقيقة' },
      ],
      workflowSteps: [
        'أفلت مجلد صور المقال دفعة واحدة.',
        'اختر 100 KB أو 200 KB.',
        'افحص المقارنة ونزّل ملف ZIP.',
      ],
      deepGuidance: ['تقليل حجم صفحات المقالات يقلل ارتداد زوار الهواتف المحمولة.'],
      faqs: [
        {
          q: 'ما الحجم المثالي للصورة البارزة في المدونة؟',
          a: 'عرض 1200 بكسل وحجم 75–140 كيلوبايت بصيغة WebP أو JPG.',
        },
      ],
    },
    'compress-camera-photos': {
      title: 'ضغط صور الكاميرات الاحترافية DSLR والهواتف عالية الدقة',
      metaDescription:
        'قلّص صور الكاميرا بحجم 5–25 ميجابايت بنسبة 80%–92% داخل متصفحك دون المساس بوضوحها أو رفع ألبوماتك الخاصة.',
      h1: 'ضغط صور كاميرات DSLR والهواتف محليًا',
      directAnswer:
        'تحفظ الكاميرات صورًا بدقة عالية وجودة 98%. ضغطها إلى 250 ك.ب–1 م.ب يوفّر حتى 90% من المساحة مع الحفاظ على مظهر مطابق تقريبًا على الشاشات.',
      recommendedSpecs: [
        { label: 'الأرشيف ومعاينة العملاء', value: '2400–3200 بكسل · 500 ك.ب – 1 م.ب' },
        { label: 'المشاركة السريعة', value: '1600–1920 بكسل · 150–300 ك.ب' },
        { label: 'حماية الخصوصية', value: 'إزالة بيانات موقع GPS تلقائيًا' },
      ],
      workflowSteps: [
        'اختر مجلد صور الكاميرا.',
        'حدد 500 KB أو 1 MB (أو جودة 82%–86%).',
        'راجع التفاصيل عبر المقارنة ثم احفظ.',
      ],
      deepGuidance: ['ضغط 100 صورة من 8 ميجابايت إلى 500 كيلوبايت يوفر أكثر من 750 ميجابايت فورًا.'],
      faqs: [
        {
          q: 'كم يمكن ضغط صورة كاميرا بحجم 10 ميجابايت دون فقدان ملحوظ؟',
          a: 'عادةً إلى 400–900 كيلوبايت (بنسبة ضغط 11:1 إلى 25:1) مع وضوح ممتاز على الشاشات.',
        },
      ],
    },
    'lossless-image-compression': {
      title: 'أداة ضغط الصور بدون فقدان — تحسين PNG وSVG بأمان',
      metaDescription:
        'اضغط PNG وSVG دون تشوهات JPG الضبابية عبر تنظيف XML وتحسين لوحة ألوان PNG محليًا.',
      h1: 'أداة تحسين الصور بدون فقدان (Lossless)',
      directAnswer:
        'الضغط بدون فقدان ينظم تكرار البكسلات (PNG) أو ينظف شيفرة XML (SVG) دون إضافة أي تشوش حول الشعارات أو النصوص.',
      recommendedSpecs: [
        { label: 'صيغ بدون فقدان', value: 'PNG وSVG' },
        { label: 'الأفضل لـ', value: 'الشعارات ولقطات الشاشة والرسوم البيانية' },
        { label: 'ميزة إضافية', value: 'تحسين الألوان مع حفظ الشفافية الكاملة' },
      ],
      workflowSteps: [
        'أضف ملفات PNG أو SVG.',
        'أبقِ الصيغة الأصلية.',
        'نزّل الملفات النظيفة دون بيانات وصفية.',
      ],
      deepGuidance: ['اعتمد الضغط بدون فقدان لـ PNG وSVG، والجودة العالية 80%+ للصور الفوتوغرافية.'],
      faqs: [
        {
          q: 'هل يمكن ضغط أي صورة بدون فقدان أي بيانات؟',
          a: 'نعم في PNG وSVG (توفير 15%–55% غالبًا)، بينما يستخدم JPG ضغطًا بفقدان طفيف.',
        },
      ],
    },
    'lossy-image-compression': {
      title: 'أداة الضغط بفقدان طفيف متحكم به — أقصى توفير لحجم الصور',
      metaDescription:
        'قلّص الصور الفوتوغرافية بنسبة 70%–92% بضغط إدراكي متوازن بصيغ JPG وWebP وAVIF داخل المتصفح.',
      h1: 'أداة الضغط المتحكم به للصور الفوتوغرافية',
      directAnswer:
        'يزيل هذا الأسلوب الفروقات اللونية الدقيقة غير المرئية للعين، محققًا توفيرًا من 60% إلى 92% من مساحة الصور الحقيقية.',
      recommendedSpecs: [
        { label: 'الصيغ المقترحة', value: 'WebP وJPG وAVIF' },
        { label: 'نطاق خالٍ من التشوه', value: 'جودة 75% – 86%' },
        { label: 'النسبة المعتادة', value: 'من 5:1 إلى 14:1' },
      ],
      workflowSteps: [
        'أسقط صورك واختر وضع التحكم بالجودة.',
        'ابدأ بين 78% و84% أو اختر WebP.',
        'تأكد عبر منزلق المقارنة قبل التنزيل.',
      ],
      deepGuidance: ['راقب نسبة الضغط الدقيقة ومؤشر التوفير لتفادي الضغط المفرط.'],
      faqs: [
        {
          q: 'كيف أتجنب المربعات والتشوه عند الضغط؟',
          a: 'حافظ على الجودة عند 70% فأكثر وفعّل التحجيم التدريجي الذكي.',
        },
      ],
    },
    'compress-image-on-iphone-and-android': {
      title: 'ضغط الصور على آيفون وآيباد وأندرويد بدون تثبيت تطبيقات',
      metaDescription:
        'قلّل حجم صور الجوال على آيفون وأندرويد مباشرة عبر Safari أو Chrome دون تطبيقات إضافية أو رفع للخادم.',
      h1: 'ضغط الصور على آيفون وأندرويد مباشرة من المتصفح',
      directAnswer:
        'افتح الموقع في Safari على آيفون أو Chrome على أندرويد، واختر الصور من الألبوم لضغطها إلى 50 أو 100 كيلوبايت محليًا في لحظات.',
      recommendedSpecs: [
        { label: 'آيفون / آيباد', value: 'يعمل مباشرة في Safari (مع دعم صور iOS)' },
        { label: 'هواتف أندرويد', value: 'يعمل بسلاسة في Chrome وSamsung Internet' },
        { label: 'حاجة لتطبيقات', value: 'لا حاجة لأي تطبيق خارجي' },
      ],
      workflowSteps: [
        'اضغط استعراض الملفات واختر من معرض الصور.',
        'حدد 50 KB أو 100 KB.',
        'احفظ الصورة المضغوطة في التنزيلات أو الملفات.',
      ],
      deepGuidance: ['استغنِ عن تطبيقات الإعلانات التي تطلب الوصول الكامل لألبوماتك الخاصة.'],
      faqs: [
        {
          q: 'هل يعمل مباشرة مع صور الكاميرا في Safari على آيفون؟',
          a: 'نعم، عند الاختيار من مكتبة الصور يحوّل النظام الصورة تلقائيًا للمتصفح.',
        },
      ],
    },
    'compress-image-on-windows-and-mac': {
      title: 'ضغط الصور والمجلدات على ويندوز وماك محليًا في المتصفح',
      metaDescription:
        'اضغط صورًا فردية أو مجلدات صور كاملة على Windows 10/11 وmacOS وChromebook دون تثبيت أي برامج.',
      h1: 'ضغط الصور والمجلدات على ويندوز وماك بدون برامج',
      directAnswer:
        'اسحب ملفاتك أو مجلدًا كاملًا من مستكشف ويندوز أو Finder ماك مباشرة إلى هذه الصفحة لضغط جميع الصور محليًا في ملف ZIP يحافظ على ترتيب المجلدات.',
      recommendedSpecs: [
        { label: 'Windows 10 / 11', value: 'سحب وإفلات مباشر للمجلدات' },
        { label: 'macOS / MacBook', value: 'متوافق مع Safari وChrome وFirefox' },
        { label: 'تصدير ZIP', value: 'يحفظ هيكل المجلدات الفرعية داخل ZIP' },
      ],
      workflowSteps: [
        'اضغط اختيار مجلد أو اسحب المجلد إلى المنطقة المخصصة.',
        'حدد الحجم المطلوب بالكيلوبايت.',
        'نزّل ملف ZIP المنظم مباشرة.',
      ],
      deepGuidance: ['أسرع بكثير من تصدير كل صورة على حدة في البرامج المكتبية.'],
      faqs: [
        {
          q: 'هل يدعم ضغط مجلد كامل بمجلداته الفرعية؟',
          a: 'نعم، عبر زر اختيار مجلد أو سحب المجلد وإفلاته.',
        },
      ],
    },
  },
  id: {
    'compress-images-for-online-application': {
      title: 'Kompres Gambar untuk Lamaran Kerja, CPNS, Visa & Dokumen Online',
      metaDescription:
        'Perkecil pasfoto, tanda tangan, KTP, dan ijazah ke batas tepat 20 KB, 50 KB, atau 100 KB untuk portal lamaran tanpa mengunggah ke server.',
      h1: 'Kompres Gambar untuk Portal Lamaran & Dokumen Online',
      directAnswer:
        'Portal seleksi kerja, beasiswa, dan visa umumnya mewajibkan file JPG di bawah 20 KB–100 KB. Aktifkan mode Target Ukuran dalam format JPG dengan opsi "Di bawah batas (≤)" agar berkas pribadi aman di perangkat Anda.',
      recommendedSpecs: [
        { label: 'Pasfoto / Visa', value: '350×450 px · 20–50 KB (JPG)' },
        { label: 'Scan Tanda Tangan', value: '300×120 px · 10–25 KB (JPG)' },
        { label: 'Ijazah & KTP', value: '1000–1400 px · 80–200 KB (JPG)' },
      ],
      workflowSteps: [
        'Pilih pasfoto atau pindaian dokumen — nol byte meninggalkan browser Anda.',
        'Pilih 20 KB, 50 KB, atau 90 KB dengan Format Output JPG.',
        'Periksa kejelasan teks dan wajah lalu unduh.',
      ],
      deepGuidance: ['Memilih 45 KB atau 90 KB memberi ruang aman terhadap validator portal yang memakai pembagi desimal.'],
      faqs: [
        {
          q: 'Format apa yang paling aman untuk portal CPNS, kerja, dan visa?',
          a: 'Selalu pilih JPG / JPEG kecuali formulir secara tegas meminta PNG.',
        },
      ],
    },
    'compress-images-for-blog': {
      title: 'Kompres Gambar untuk Blog, Artikel Web & Portofolio Kreatif',
      metaDescription:
        'Optimalkan tangkapan layar blog dan visual portofolio secara lokal untuk pemuatan halaman super cepat dan tajam di layar HD.',
      h1: 'Kompres Gambar untuk Blog & Portofolio',
      directAnswer:
        'Pertahankan gambar artikel di kisaran 50 KB–120 KB dan pajangan portofolio di 150 KB–300 KB dalam format WebP atau JPG tajam demi SEO yang optimal.',
      recommendedSpecs: [
        { label: 'Gambar Sampul Blog', value: '1200×630 atau 1600×900 px · 80–150 KB' },
        { label: 'Etalase Portofolio', value: 'Lebar 1600–2000 px · 150–300 KB' },
        { label: 'Format Terbaik', value: 'WebP atau PNG untuk teks tajam' },
      ],
      workflowSteps: [
        'Seret seluruh gambar artikel sekaligus.',
        'Pilih 100 KB atau 200 KB.',
        'Bandingkan ketajaman lalu unduh ZIP.',
      ],
      deepGuidance: ['Artikel yang ringan menjaga pengunjung ponsel tetap betah membaca.'],
      faqs: [
        {
          q: 'Berapa ukuran ideal gambar utama postingan blog?',
          a: 'Lebar ~1200 px dengan ukuran 75 KB–140 KB dalam format WebP atau JPG.',
        },
      ],
    },
    'compress-camera-photos': {
      title: 'Kompres Foto Resolusi Tinggi Kamera DSLR & Smartphone',
      metaDescription:
        'Perkecil foto kamera 5 MB–25 MB hingga 80%–92% di browser Anda tanpa mengurangi kejernihan layar atau mengunggah album pribadi.',
      h1: 'Kompres Foto Kamera DSLR & HP Secara Lokal',
      directAnswer:
        'Kamera modern menyimpan JPEG 12–48 MP pada kualitas 98%. Mengompresnya menjadi 250 KB–1 MB menghemat hingga 90% ruang penyimpanan sambil tetap terlihat sangat tajam di layar.',
      recommendedSpecs: [
        { label: 'Arsip / Pratinjau Klien', value: '2400–3200 px · 500 KB – 1 MB' },
        { label: 'Berbagi Web / Cloud', value: '1600–1920 px · 150–300 KB' },
        { label: 'Bonus Privasi', value: 'Otomatis menghapus data lokasi GPS EXIF' },
      ],
      workflowSteps: [
        'Pilih folder foto kamera Anda.',
        'Gunakan target 500 KB atau 1 MB (atau Kualitas 82%–86%).',
        'Periksa detail dan unduh.',
      ],
      deepGuidance: ['Mengecilkan 100 foto dari 8 MB menjadi 500 KB langsung membebaskan lebih dari 750 MB ruang disk.'],
      faqs: [
        {
          q: 'Seberapa kecil foto DSLR 10 MB bisa dikompres tanpa tampak rusak?',
          a: 'Umumnya turun rapi ke 400 KB–900 KB (rasio 11:1 hingga 25:1) dengan tampilan hampir identik di layar.',
        },
      ],
    },
    'lossless-image-compression': {
      title: 'Alat Kompresi Gambar Lossless — Perkecil PNG & SVG Aman',
      metaDescription:
        'Kompres PNG dan SVG tanpa artefak buram JPG. Bersihkan XML dan optimalkan entropi PNG secara lokal di browser.',
      h1: 'Alat Optimasi Gambar Lossless',
      directAnswer:
        'Kompresi lossless menata ulang pola piksel secara efisien (PNG) atau memangkas XML berlebih (SVG) tanpa pernah menimbulkan bercak buram di sekitar teks maupun logo.',
      recommendedSpecs: [
        { label: 'Format Lossless', value: 'PNG dan SVG' },
        { label: 'Subjek Terbaik', value: 'Logo, tangkapan layar UI, grafik, ikon' },
        { label: 'Opsi Berguna', value: 'Optimasi palet dengan transparansi utuh' },
      ],
      workflowSteps: [
        'Unggah PNG atau SVG Anda.',
        'Pertahankan format asli.',
        'Unduh aset bersih tanpa metadata.',
      ],
      deepGuidance: ['Gunakan lossless untuk PNG/SVG dan kompresi lossy berkualitas tinggi (80%+) untuk foto.'],
      faqs: [
        {
          q: 'Bisakah semua jenis gambar dikompres tanpa kehilangan kualitas sedikit pun?',
          a: 'PNG dan SVG mendukung optimasi lossless sejati (hemat 15%–55%), sedangkan JPG selalu bersifat lossy.',
        },
      ],
    },
    'lossy-image-compression': {
      title: 'Kompresi Gambar Lossy Terkendali — Penghematan Maksimal Foto',
      metaDescription:
        'Perkecil ukuran foto 70%–92% dengan kompresi perseptual terkendali di JPG, WebP, atau AVIF langsung di browser.',
      h1: 'Alat Kompresi Lossy Terkendali untuk Foto',
      directAnswer:
        'Kompresi lossy membuang detail warna halus yang tidak ditangkap mata manusia, memangkas ukuran foto 60% hingga 92% dengan tampilan tetap jernih.',
      recommendedSpecs: [
        { label: 'Format Disarankan', value: 'WebP, JPG / JPEG, AVIF' },
        { label: 'Rentang Bebas Kotak', value: 'Kualitas 75% – 86%' },
        { label: 'Rasio Umum', value: '5:1 hingga 14:1 pada foto kamera' },
      ],
      workflowSteps: [
        'Seret foto Anda lalu pilih Kontrol Kualitas.',
        'Mulai di 78%–84% atau konversi ke WebP.',
        'Periksa slider Sebelum/Sesudah sebelum mengunduh.',
      ],
      deepGuidance: ['Pantau rasio kompresi nyata alih-alih menebak secara acak.'],
      faqs: [
        {
          q: 'Bagaimana mencegah kotak pecah pada kompresi lossy?',
          a: 'Jaga kualitas minimal 70% dan aktifkan penskalaan dimensi pintar.',
        },
      ],
    },
    'compress-image-on-iphone-and-android': {
      title: 'Kompres Gambar di iPhone, iPad & Android Tanpa Aplikasi',
      metaDescription:
        'Perkecil foto HP di iPhone dan Android langsung lewat Safari atau Chrome—tanpa instal aplikasi tambahan dan tanpa unggah cloud.',
      h1: 'Kompres Foto di iPhone & Android Tanpa Instal Aplikasi',
      directAnswer:
        'Buka situs ini di iOS Safari atau Android Chrome, ketuk Pilih File dari galeri, lalu perkecil foto ke 50 KB atau 100 KB secara lokal.',
      recommendedSpecs: [
        { label: 'iPhone / iPad', value: 'Berjalan mulus di Safari (dukung galeri iOS)' },
        { label: 'HP Android', value: 'Native di Chrome & Samsung Internet' },
        { label: 'Instalasi Aplikasi', value: 'Tidak perlu sama sekali' },
      ],
      workflowSteps: [
        'Ketuk Telusuri File dan pilih foto dari galeri HP.',
        'Pilih target seperti 50 KB atau 100 KB.',
        'Simpan langsung ke File atau Unduhan.',
      ],
      deepGuidance: ['Hindari aplikasi penuh iklan yang meminta izin akses ke seluruh galeri foto Anda.'],
      faqs: [
        {
          q: 'Apakah berfungsi langsung untuk foto iPhone lewat Safari?',
          a: 'Ya, saat memilih dari Perpustakaan Foto di iOS Safari, iOS otomatis menyalurkan format kompatibel.',
        },
      ],
    },
    'compress-image-on-windows-and-mac': {
      title: 'Kompres Gambar & Folder di Windows, Mac & Laptop Secara Lokal',
      metaDescription:
        'Kompres satu foto atau seluruh folder gambar di Windows 10/11, macOS, dan Chromebook di browser tanpa menginstal software.',
      h1: 'Kompres Gambar & Folder di Windows dan Mac',
      directAnswer:
        'Seret file atau seluruh folder dari Windows Explorer atau macOS Finder langsung ke halaman ini untuk dikompres lokal dan diunduh dalam satu file ZIP.',
      recommendedSpecs: [
        { label: 'Windows 10 / 11', value: 'Seret folder langsung dari Explorer' },
        { label: 'macOS / MacBook', value: 'Berjalan di Safari, Chrome, dan Firefox' },
        { label: 'Ekspor ZIP', value: 'Mempertahankan struktur subfolder dalam .zip' },
      ],
      workflowSteps: [
        'Klik Pilih Folder atau seret folder dari komputer Anda.',
        'Tentukan batas KB atau mode Kualitas.',
        'Unduh ZIP hasil kompresi.',
      ],
      deepGuidance: ['Jauh lebih cepat dibandingkan ekspor manual satu per satu di aplikasi bawaan.'],
      faqs: [
        {
          q: 'Bisakah mengompres satu folder penuh beserta subfoldernya?',
          a: 'Bisa, cukup klik Pilih Folder atau seret folder tersebut ke area drop.',
        },
      ],
    },
  },
};
