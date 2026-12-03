import type { TargetSizeProfile } from '../data/targetSizes';
import { getSizeKeywordVariants } from './localeKeywords';

export type MilestoneOverride = Omit<TargetSizeProfile, 'slug' | 'kb'>;

interface SizeSpecSeed {
  kb: number;
  slug: string;
  label: string;
  dims: string;
  qualityRange: string;
  bytesTextEs: string;
  bytesTextPt: string;
  es: {
    topicTag: string;
    metaTail: string;
    directContext: string;
    whatPara1: string;
    whatPara2: string;
    formatRec: string;
    limitations: string;
    useCases: [string, string, string, string];
    situations: [{ title: string; detail: string }, { title: string; detail: string }, { title: string; detail: string }];
    stepsTail: string[];
    tips: [string, string, string];
    tableRows: [[string, string, string], [string, string, string], [string, string, string]];
    extraFaqQ: string;
    extraFaqA: string;
  };
  pt: {
    topicTag: string;
    metaTail: string;
    directContext: string;
    whatPara1: string;
    whatPara2: string;
    formatRec: string;
    limitations: string;
    useCases: [string, string, string, string];
    situations: [{ title: string; detail: string }, { title: string; detail: string }, { title: string; detail: string }];
    stepsTail: string[];
    tips: [string, string, string];
    tableRows: [[string, string, string], [string, string, string], [string, string, string]];
    extraFaqQ: string;
    extraFaqA: string;
  };
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const WAVE_L1_ES_PT_SEEDS: SizeSpecSeed[] = [
  {
    kb: 10,
    slug: 'compress-image-to-10kb',
    label: '10 KB',
    dims: '150×150 px – 300×200 px',
    qualityRange: '48% – 72% tras escalado / após escala',
    bytesTextEs: '10.240 bytes binarios',
    bytesTextPt: '10.240 bytes binários',
    es: {
      topicTag: 'Firmas y Sellos',
      metaTail: 'Ideal para firmas y sellos sin subir archivos.',
      directContext: 'recorta los márgenes blancos alrededor del trazo, activa el escalado inteligente y exporta en JPG o WebP entre 180 y 300 píxeles de ancho.',
      whatPara1: 'Diez kilobytes equivalen exactamente a 10.240 bytes binarios. Dentro de cualquier archivo comprimido, entre 400 y 900 bytes ya se destinan a cabeceras, tablas de cuantización y metadatos de color, dejando unos 9.300 bytes reales para dibujar el contenido.',
      whatPara2: 'Una foto actual de 12 megapíxeles supera los 36 millones de bytes sin comprimir; intentar meterla en 10 KB a resolución 4K falla porque solo la estructura de bloques rebasa el límite. Por eso la compresión eficaz combina reducción progresiva de píxeles con búsqueda binaria de calidad.',
      formatRec: 'JPG para portales oficiales; WebP para avatares web',
      limitations: 'Paisajes complejos, fotos interiores ruidosas y páginas enteras de texto diminuto pierden legibilidad a 10 KB. Si el formulario permite algo más de margen, subir a 20 KB duplica la nitidez.',
      useCases: [
        'Firmas manuscritas escaneadas en portales bancarios y tributarios',
        'Microavatares de perfil recortados a rostro y hombros',
        'Sellos monocromáticos, códigos QR pequeños e iconos ligeros',
        'Insignias incrustadas en pies de correo electrónico HTML',
      ],
      situations: [
        {
          title: 'Cajas de firma digital en formularios estrictos',
          detail: 'Muchos portales financieros y de becas limitan la firma a 10 KB – 20 KB. Quitar papel sobrante dedica todo el presupuesto de bytes al trazo oscuro.',
        },
        {
          title: 'Avatares diminutos en foros y directorios',
          detail: 'Cuando una ficha muestra miniaturas de 96×96 o 160×160 px, servir un WebP de 10 KB evita desperdiciar ancho de banda móvil.',
        },
        {
          title: 'Logotipos mínimos e iconos de correo',
          detail: 'Reduce insignias corporativas ligeras para que carguen al instante en clientes de correo bajo redes lentas.',
        },
      ],
      stepsTail: [
        'Recorta los márgenes vacíos alrededor de tu firma o icono antes de cargarlo.',
        'Cambia el formato de salida a JPG si subes a un portal oficial o WebP para web.',
        'Revisa el deslizador Antes/Después para confirmar la legibilidad y descarga.',
      ],
      tips: [
        'Recorta con precisión: eliminar un 40 % de margen blanco duplica la nitidez de la firma.',
        'Convierte fotos PNG a JPG o WebP porque el PNG sin pérdida no reduce degradados por debajo de 10 KB.',
        'Aumenta ligeramente el contraste antes de comprimir si escaneaste tinta tenue sobre papel.',
      ],
      tableRows: [
        ['Firma manuscrita recortada', '260 – 340 px de ancho', 'JPG 7–9 KB; WebP 5–8 KB'],
        ['Microavatar de rostro', '160 – 220 px de ancho', 'JPG 8–10 KB; WebP 6–9 KB'],
        ['Sello o icono simple', '180 – 240 px de ancho', 'JPG 7–10 KB; WebP 4–7 KB'],
      ],
      extraFaqQ: '¿Qué hago si mi formulario permite entre 10 KB y 20 KB?',
      extraFaqA: 'Elige siempre 20 KB si el portal lo admite; duplicar el límite reduce notablemente los artefactos en ojos, pestañas y letras pequeñas.',
    },
    pt: {
      topicTag: 'Assinaturas e Ícones',
      metaTail: 'Ideal para assinaturas e selos sem envio.',
      directContext: 'corte as bordas brancas ao redor do traço, mantenha a escala inteligente ligada e exporte em JPG ou WebP com 180 a 300 pixels de largura.',
      whatPara1: 'Dez kilobytes equivalem exatamente a 10.240 bytes binários. Em qualquer imagem codificada, de 400 a 900 bytes já ficam ocupados por cabeçalhos e tabelas de quantização, sobrando cerca de 9.300 bytes reais para os pixels.',
      whatPara2: 'Uma foto de celular de 12 megapixels soma dezenas de megabytes brutos; colocá-la em 10 KB em resolução 4K é matematicamente inviável sem redimensionar. A combinação de redução gradual de pixels com busca binária garante leitura limpa dentro do limite.',
      formatRec: 'JPG para editais e portais; WebP para avatares web',
      limitations: 'Paisagens cheias de detalhes e documentos com letras muito miúdas perdem definição em 10 KB. Se o sistema aceitar 20 KB, prefira o limite maior.',
      useCases: [
        'Assinaturas digitalizadas em portais bancários, OAB e concursos',
        'Microavatares de crachás e diretórios internos',
        'Carimbos monocromáticos e selos de certificação',
        'Ícones leves para rodapés de e-mail HTML',
      ],
      situations: [
        {
          title: 'Assinaturas em formulários com limite rígido',
          detail: 'Sistemas financeiros e vestibulares costumam exigir até 10 KB. Recortar o papel em branco concentra os bytes na tinta da assinatura.',
        },
        {
          title: 'Avatares pequenos e listas de equipe',
          detail: 'Se a foto aparece em 96×96 ou 160×160 px, um WebP até 10 KB carrega instantaneamente sem pesar na página.',
        },
        {
          title: 'Selos e crachás corporativos',
          detail: 'Mantém ícones simples enxutos mesmo em conexões 3G ou celulares mais antigos.',
        },
      ],
      stepsTail: [
        'Recorte excessos de fundo branco antes de arrastar o arquivo para o compressor.',
        'Mude o formato de saída para JPG em portais governamentais ou WebP em sites.',
        'Confira o comparador Antes/Depois para validar os traços e salve no dispositivo.',
      ],
      tips: [
        'Recorte bem as margens vazias para dobrar o nível de detalhe aproveitado nos traços.',
        'Evite deixar fotos em PNG sem perdas; troque para JPG ou WebP.',
        'Aumente o contraste de assinaturas em papel antes de comprimir para traços mais firmes.',
      ],
      tableRows: [
        ['Assinatura recortada', '260 – 340 px largura', 'JPG 7–9 KB; WebP 5–8 KB'],
        ['Microavatar 3x4 simples', '160 – 220 px largura', 'JPG 8–10 KB; WebP 6–9 KB'],
        ['Selo ou ícone plano', '180 – 240 px largura', 'JPG 7–10 KB; WebP 4–7 KB'],
      ],
      extraFaqQ: 'E se o portal aceitar entre 10 KB e 20 KB?',
      extraFaqA: 'Sempre que permitido, prefira 20 KB; o dobro de espaço reduz bastante serrilhados ao redor de assinaturas e olhos.',
    },
  },
  {
    kb: 20,
    slug: 'compress-image-to-20kb',
    label: '20 KB',
    dims: '220×280 px – 420×320 px',
    qualityRange: '56% – 78% tras escalado / após escala',
    bytesTextEs: '20.480 bytes binarios',
    bytesTextPt: '20.480 bytes binários',
    es: {
      topicTag: 'Carné y Oposiciones',
      metaTail: 'Para fotos de carné y becas sin servidores.',
      directContext: 'codifica en JPG o WebP entre 220×280 y 420×320 píxeles dejando activo el escalado inteligente para conservar rasgos faciales claros.',
      whatPara1: 'Veinte kilobytes representan 20.480 bytes, el doble de capacidad que 10 KB y el umbral clásico exigido en inscripciones universitarias, oposiciones y firmas oficiales en alta nitidez.',
      whatPara2: 'Con 20 KB los algoritmos modernos preservan ojos, contorno facial y texto legible con mucha naturalidad siempre que el fondo sea limpio y las dimensiones no superen los 420 px.',
      formatRec: 'JPG para portales de examen; WebP para web',
      limitations: 'Fondos muy recargados (árboles, ladrillos, estanterías) consumen bits valiosos; los fondos lisos claros permiten mantener mucha mayor calidad facial dentro de 20 KB.',
      useCases: [
        'Fotos de carné en becas, oposiciones y exámenes de acceso',
        'Firmas detalladas con rúbrica completa',
        'Acreditaciones universitarias y carnés de biblioteca',
        'Miniaturas compactas de catálogo y tarjetas web',
      ],
      situations: [
        {
          title: 'Portales académicos y oposiciones públicas',
          detail: 'Muchos formularios de inscripción validan estrictamente un tope de 20 KB antes de dejar avanzar la solicitud.',
        },
        {
          title: 'Firmas con nombre completo',
          detail: 'Mientras 10 KB puede quebrar trazos finos, 20 KB mantiene firmas largas con bordes limpios.',
        },
        {
          title: 'Retratos de directorio sin recarga lenta',
          detail: 'Ideal para listados corporativos con docenas de fichas pequeñas cargadas a la vez.',
        },
      ],
      stepsTail: [
        'Usa una foto con fondo uniforme y recorta el exceso por encima de la cabeza.',
        'Mantén JPG para formularios administrativos o elige WebP para uso web.',
        'Inspecciona el rostro con el comparador Antes/Después y descarga el resultado.',
      ],
      tips: [
        'Recorta desde la cámara hasta encuadre de hombros para aprovechar mejor los 20 KB.',
        'Cambia capturas PNG a JPG o WebP para reducir el peso más del 70 %.',
        'Si el portal marca "máximo 20 KB", comprueba el modo "Por debajo del límite (≤)".',
      ],
      tableRows: [
        ['Foto tipo carné (fondo liso)', '240 × 320 px', 'JPG 14–19 KB; WebP 10–15 KB'],
        ['Firma manuscrita larga', '360 – 450 px ancho', 'JPG 13–18 KB; WebP 9–14 KB'],
        ['Miniatura de ficha', '320 × 240 px', 'JPG 15–20 KB; WebP 11–16 KB'],
      ],
      extraFaqQ: '¿Por qué mi foto de 20 KB se ve pixelada en un retrato con fondo complejo?',
      extraFaqA: 'Los detalles del fondo compiten con el rostro por los mismos 20.480 bytes. Recortar el retrato más cerca sobre fondo liso mejora el rostro de inmediato.',
    },
    pt: {
      topicTag: 'Fotos 3x4 e Editais',
      metaTail: 'Para fotos 3x4 e vestibulares no navegador.',
      directContext: 'use formato JPG ou WebP entre 220×280 e 420×320 pixels com redimensionamento inteligente ativado para manter traços faciais definidos.',
      whatPara1: 'Vinte kilobytes correspondem a 20.480 bytes—o dobro de 10 KB e um padrão comum em sistemas de matrícula escolar, concursos e assinaturas escaneadas mais detalhadas.',
      whatPara2: 'Em 20 KB já é possível preservar expressão facial reconhecível e leitura confortável de rubricas quando o fundo é claro e os pixels são proporcionais à tela.',
      formatRec: 'JPG para editais e concursos; WebP para sites',
      limitations: 'Fundos com muita textura consomem espaço demais dentro de 20 KB; retratos com fundo branco ou cinza rendem nitidez bem superior.',
      useCases: [
        'Fotos 3x4 para inscrição em vestibulares, Enem e concursos',
        'Assinaturas extensas em formulários digitais',
        'Crachás funcionais e carteirinhas estudantis',
        'Miniaturas compactas de perfil',
      ],
      situations: [
        {
          title: 'Sistemas de matrícula e concursos públicos',
          detail: 'Plataformas governamentais bloqueiam fotos acima de 20 KB automaticamente no envio.',
        },
        {
          title: 'Assinaturas com nome e rubrica',
          detail: 'Os 20 KB evitam falhas em traços finos de caneta esferográfica.',
        },
        {
          title: 'Portais de RH e diretórios internos',
          detail: 'Fotos leves aceleram sistemas internos com centenas de colaboradores.',
        },
      ],
      stepsTail: [
        'Recorte a foto próxima aos ombros para eliminar fundo desnecessário.',
        'Deixe o formato JPG selecionado para compatibilidade total em sistemas públicos.',
        'Valide os olhos e o texto no comparador Antes/Depois e faça o download.',
      ],
      tips: [
        'Evite bordas amplas acima da cabeça antes de comprimir para 20 KB.',
        'Converta PNGs de câmera para JPG ou WebP.',
        'Mantenha o modo "Abaixo do limite (≤)" ativo para não ultrapassar 20.480 bytes.',
      ],
      tableRows: [
        ['Retrato 3x4 fundo liso', '240 × 320 px', 'JPG 14–19 KB; WebP 10–15 KB'],
        ['Assinatura extensa', '360 – 450 px larg.', 'JPG 13–18 KB; WebP 9–14 KB'],
        ['Thumbnail de perfil', '320 × 240 px', 'JPG 15–20 KB; WebP 11–16 KB'],
      ],
      extraFaqQ: 'Como evitar rosto borrado ao reduzir para 20 KB?',
      extraFaqA: 'Use foto tirada contra parede lisa, corte o excesso ao redor da cabeça e deixe a escala inteligente ajustar as dimensões.',
    },
  },
  {
    kb: 25,
    slug: 'compress-image-to-25kb',
    label: '25 KB',
    dims: '280×320 px – 480×360 px',
    qualityRange: '60% – 80% tras escalado / após escala',
    bytesTextEs: '25.600 bytes binarios',
    bytesTextPt: '25.600 bytes binários',
    es: {
      topicTag: 'Insignias y Carnés',
      metaTail: 'Para carnés, avatares y formularios privados.',
      directContext: 'trabaja con JPG o WebP entre 280×320 y 480×360 px aprovechando los 5 KB adicionales frente a 20 KB para suavizar tonos de piel y bordes.',
      whatPara1: 'Veinticinco kilobytes (25.600 bytes) aparecen en acreditaciones profesionales, tarjetas de membresía y plataformas de correo que restringen firmas o iconos bajo 25 KB.',
      whatPara2: 'Ese margen extra de 5.120 bytes frente a 20 KB reduce visiblemente la compresión en bloques alrededor de gafas, barba, logotipos corporativos y bordes de texto.',
      formatRec: 'JPG o WebP',
      limitations: 'Capturas de pantalla completas de escritorio o gráficos con muchos párrafos siguen quedando pequeños al escalarlos para 25 KB.',
      useCases: [
        'Acreditaciones de eventos y tarjetas digitales de identificación',
        'Avatares de cuenta y fotos de currículum compacto',
        'Logotipos en firmas HTML y boletines',
        'Miniaturas cuadradas de tienda online',
      ],
      situations: [
        {
          title: 'Formularios con límite exacto de 25 KB',
          detail: 'Muchos sistemas universitarios y colegiaciones fijan 25 KB como tope para evitar rechazos de servidor.',
        },
        {
          title: 'Logotipos pequeños en boletines',
          detail: 'Un logo de 320 px en WebP o PNG optimizado se ve nítido por debajo de 25 KB.',
        },
        {
          title: 'Fotos de acreditación con gafas',
          detail: 'El espacio extra frente a 20 KB evita halos alrededor de monturas finas y detalles faciales.',
        },
      ],
      stepsTail: [
        'Sube tu retrato, logotipo o credencial al área local.',
        'Selecciona WebP para webs o JPG para formularios de inscripción.',
        'Revisa la vista Antes/Después y guarda el archivo en tu equipo.',
      ],
      tips: [
        'Recorta espacios muertos antes de comprimir para ganar nitidez gratuita.',
        'Para gráficos vectoriales simples, prueba WebP con buena definición de bordes.',
        'Comprueba si el portal admite 30 KB o 50 KB antes de comprimir de más.',
      ],
      tableRows: [
        ['Credencial o carné', '300 × 380 px', 'JPG 18–24 KB; WebP 13–19 KB'],
        ['Avatar de foro o perfil', '256 × 256 px', 'JPG 16–22 KB; WebP 11–17 KB'],
        ['Logo en pie de correo', '320 – 420 px ancho', 'WebP 10–18 KB; JPG 15–23 KB'],
      ],
      extraFaqQ: '¿Cuándo conviene usar 25 KB en lugar de 20 KB?',
      extraFaqA: 'Úsalo siempre que el sistema indique límite de 25 KB o 30 KB; esos kilobytes extra mejoran mucho los detalles en gafas y cabello.',
    },
    pt: {
      topicTag: 'Crachás e Perfis',
      metaTail: 'Para crachás e perfis sem enviar arquivos.',
      directContext: 'utilize JPG ou WebP entre 280×320 e 480×360 pixels, aproveitando o fôlego extra acima de 20 KB para manter óculos e textos bem definidos.',
      whatPara1: 'Vinte e cinco kilobytes (25.600 bytes) são adotados por portais corporativos, credenciais de eventos e ferramentas de e-mail marketing que exigem arquivos ultraleves.',
      whatPara2: 'Esses 5 KB extras sobre 20 KB reduzem bastante ruídos em torno de óculos, logotipos e bordas de assinatura mantendo dimensões mais confortáveis.',
      formatRec: 'JPG ou WebP',
      limitations: 'Telas inteiras de computador ou documentos A4 repletos de texto pequeno exigem pelo menos 100 KB para leitura plena.',
      useCases: [
        'Fotos de crachá e carteirinhas institucionais',
        'Assinaturas digitais de e-mail e selos de rodapé',
        'Avatares de plataformas de ensino (AVA/LMS)',
        'Miniaturas quadradas de produtos simples',
      ],
      situations: [
        {
          title: 'Credenciais e registros profissionais',
          detail: 'Conselhos e portais de inscrição estabelecem teto de 25 KB para padronizar envios.',
        },
        {
          title: 'Selos em assinaturas corporativas',
          detail: 'Garante entrega rápida sem bloquear imagens em clientes de e-mail.',
        },
        {
          title: 'Retratos com detalhes finos',
          detail: 'Mais nítido que 20 KB em cabelos escuros e armações de óculos.',
        },
      ],
      stepsTail: [
        'Carregue sua imagem na ferramenta acima dentro da memória local.',
        'Selecione JPG para portais oficiais ou WebP para páginas da web.',
        'Valide o resultado no comparador e faça o download.',
      ],
      tips: [
        'Corte margens sobrando para concentrar bytes no assunto principal.',
        'Se for um retrato PNG grande, converta a saída para JPG.',
        'Confira se o limite do portal é exatamente 25 KB em modo "Abaixo do limite".',
      ],
      tableRows: [
        ['Crachá institucional', '300 × 380 px', 'JPG 18–24 KB; WebP 13–19 KB'],
        ['Avatar de perfil web', '256 × 256 px', 'JPG 16–22 KB; WebP 11–17 KB'],
        ['Selo de e-mail', '320 – 420 px larg.', 'WebP 10–18 KB; JPG 15–23 KB'],
      ],
      extraFaqQ: 'Qual a vantagem de 25 KB sobre 20 KB?',
      extraFaqA: 'Os 5 KB adicionais permitem manter dimensões levemente maiores e reduzir halos em torno de logotipos ou rostos.',
    },
  },
  {
    kb: 30,
    slug: 'compress-image-to-30kb',
    label: '30 KB',
    dims: '320×400 px – 540×405 px',
    qualityRange: '64% – 82% tras escalado / após escala',
    bytesTextEs: '30.720 bytes binarios',
    bytesTextPt: '30.720 bytes binários',
    es: {
      topicTag: 'KYC y Retratos',
      metaTail: 'Ideal para selfies KYC y tarjetas en local.',
      directContext: 'exporta en JPG o WebP entre 320×400 y 540×405 px para lograr tonos naturales de piel y texto legible en controles de identidad y formularios.',
      whatPara1: 'Treinta kilobytes equivalen a 30.720 bytes. En la práctica representa el punto de inflexión donde un retrato vertical de hasta 400 px mantiene piel suave y contornos precisos.',
      whatPara2: 'Bancos digitales, plataformas KYC de verificación y formularios consulares suelen fijar topes de 30 KB – 50 KB porque permiten validar documentos faciales sin saturar sus bases.',
      formatRec: 'JPG (portales KYC) o WebP (web)',
      limitations: 'Documentos de página entera con letra pequeña necesitan 100 KB–200 KB; usa 30 KB para retratos, avatares y tarjetas visuales.',
      useCases: [
        'Selfies y fotos de verificación KYC en banca digital',
        'Tarjetas de perfil profesional y currículums',
        'Miniaturas destacadas en listas móviles de blogs',
        'Sellos corporativos medianos con detalle',
      ],
      situations: [
        {
          title: 'Verificación de identidad (KYC) y portales consulares',
          detail: 'Muchos sistemas de registro financiero exigen menos de 30 KB con rasgos completamente nítidos.',
        },
        {
          title: 'Miniaturas ligeras de comercio electrónico',
          detail: 'Permite cargar decenas de fotos en cuadrículas móviles sin penalizar la velocidad inicial.',
        },
        {
          title: 'Retratos con texto o código legible',
          detail: 'Mantiene el equilibrio entre tamaño reducido y ausencia de bloques molestos.',
        },
      ],
      stepsTail: [
        'Arrastra tu retrato o tarjeta al compresor local arriba.',
        'Elige JPG para trámites o WebP para miniaturas de sitio web.',
        'Comprueba con el deslizador Antes/Después que el rostro y el fondo queden limpios.',
      ],
      tips: [
        'Usa iluminación frontal uniforme para que el compresor dedique bytes a tus rasgos y no al ruido.',
        'Evita subir archivos PNG si solo son fotografías; JPG/WebP los reducen mucho mejor.',
        'Activa el escalado inteligente si partes de una foto de móvil de 12 MP o 48 MP.',
      ],
      tableRows: [
        ['Retrato KYC / Pasaporte', '350 × 450 px', 'JPG 22–29 KB; WebP 16–23 KB'],
        ['Tarjeta móvil de blog', '480 × 320 px', 'WebP 18–26 KB; JPG 24–30 KB'],
        ['Icono detallado o insignia', '360 × 360 px', 'WebP 15–24 KB; PNG 22–30 KB'],
      ],
      extraFaqQ: '¿Por qué es 30 KB popular en verificaciones de identidad?',
      extraFaqA: 'Ofrece suficiente detalle para comprobar rasgos faciales en 350×450 px manteniendo el envío instantáneo incluso con cobertura móvil débil.',
    },
    pt: {
      topicTag: 'KYC e Documentos',
      metaTail: 'Ideal para selfies KYC e perfis no navegador.',
      directContext: 'codifique em JPG ou WebP entre 320×400 e 540×405 pixels para preservar tons de pele suaves e contornos claros em cadastros digitais.',
      whatPara1: 'Trinta kilobytes equivalem a 30.720 bytes. Nessa faixa, um retrato vertical de até 400 px de altura já entrega pele natural e olhos nítidos sem blocos visíveis.',
      whatPara2: 'Bancos digitais, aplicativos de validação KYC e portais de emprego adotam o limite de 30 KB porque garante leitura confiável em conexões lentas.',
      formatRec: 'JPG (bancos/portais) ou WebP (sites)',
      limitations: 'Folhas A4 digitalizadas cheias de texto pequeno pedem 100 KB a 200 KB; reserve 30 KB para retratos e cards menores.',
      useCases: [
        'Selfies e retratos para verificação KYC em bancos digitais',
        'Fotos de perfil corporativo e currículos em PDF',
        'Miniaturas leves para listas mobile em lojas virtuais',
        'Avatares médios de fóruns e comunidades',
      ],
      situations: [
        {
          title: 'Cadastro digital e validação KYC',
          detail: 'Aplicativos de fintechs exigem retratos nítidos com teto rigoroso de 30 KB.',
        },
        {
          title: 'Listagens rápidas no celular',
          detail: 'Cards de 480 px em WebP até 30 KB aceleram bastante páginas de categoria no 4G.',
        },
        {
          title: 'Fotos de currículo e LinkedIn interno',
          detail: 'Mantém aparência profissional sem inflar PDFs ou anexos.',
        },
      ],
      stepsTail: [
        'Arraste seu retrato ou miniatura diretamente na área acima.',
        'Prefira JPG para portais de documento ou WebP para uso em sites.',
        'Confira a nitidez no comparador Antes/Depois e baixe o arquivo.',
      ],
      tips: [
        'Fotos bem iluminadas comprimem melhor com menos ruído digital.',
        'Mude fotos PNG pesadas para JPG ou WebP.',
        'Deixe a escala inteligente ligada ao comprimir fotos diretas da câmera do celular.',
      ],
      tableRows: [
        ['Retrato KYC / Cadastro', '350 × 450 px', 'JPG 22–29 KB; WebP 16–23 KB'],
        ['Card de blog mobile', '480 × 320 px', 'WebP 18–26 KB; JPG 24–30 KB'],
        ['Selo ou emblema detalhado', '360 × 360 px', 'WebP 15–24 KB; PNG 22–30 KB'],
      ],
      extraFaqQ: '30 KB serve para foto de currículo e portal de emprego?',
      extraFaqA: 'Sim. Em torno de 350×450 pixels em JPG, 30 KB entrega aparência profissional e passa facilmente nos portais mais rígidos.',
    },
  },
  {
    kb: 40,
    slug: 'compress-image-to-40kb',
    label: '40 KB',
    dims: '400×500 px – 640×480 px',
    qualityRange: '68% – 84% tras escalado / após escala',
    bytesTextEs: '40.960 bytes binarios',
    bytesTextPt: '40.960 bytes binários',
    es: {
      topicTag: 'Formularios y Web',
      metaTail: 'Para empleo, retratos y webs sin servidores.',
      directContext: 'combina JPG o WebP entre 400×500 y 640×480 px para cumplir portales de empleo y tarjetas de producto con gran nitidez.',
      whatPara1: 'Cuarenta kilobytes suman 40.960 bytes binarios—suficientes para conservar buen detalle en retratos de 450×550 px o vistas previas horizontales de hasta 640 px de ancho.',
      whatPara2: 'Muchos portales de recursos humanos y convocatorias públicas utilizan exactamente 40 KB o 50 KB como límite máximo para fotografías de solicitud.',
      formatRec: 'JPG o WebP',
      limitations: 'Capturas de pantalla grandes con cientos de letras diminutas siguen necesitando ~100 KB si se mantienen en resolución completa.',
      useCases: [
        'Portales de empleo, visados y solicitudes académicas hasta 40 KB',
        'Miniaturas medianas de artículos y categorías',
        'Muestras cuadradas de catálogo de productos',
        'Firmas de alta resolución y sellos corporativos',
      ],
      situations: [
        {
          title: 'Plataformas de selección y recursos humanos',
          detail: 'Evita rechazos al cargar tu fotografía de perfil manteniendo una calidad facial natural.',
        },
        {
          title: 'Tarjetas medianas de tienda y catálogo',
          detail: 'Las fotos cuadradas de 500×500 px en WebP caben holgadamente dentro de 40 KB.',
        },
        {
          title: 'Gráficos informativos ligeros',
          detail: 'Ideal para diagramas compactos en boletines y blogs.',
        },
      ],
      stepsTail: [
        'Carga una o varias imágenes en el compresor local.',
        'Selecciona WebP para tiendas online o JPG para formularios de empleo.',
        'Revisa el resultado con el deslizador visual y descarga tu imagen.',
      ],
      tips: [
        'Para fichas de tienda online, WebP suele ahorrar un 25 % extra frente a JPG a igual nitidez.',
        'Mantén el modo "Por debajo del límite (≤)" para asegurar que el archivo nunca supere 40 KB.',
        'Activa el escalado gradual si la foto original mide más de 2000 px.',
      ],
      tableRows: [
        ['Foto de currículum / portal', '420 × 520 px', 'JPG 28–38 KB; WebP 22–31 KB'],
        ['Producto cuadrado Web', '550 × 550 px', 'WebP 25–36 KB; JPG 32–40 KB'],
        ['Banner compacto de boletín', '600 × 300 px', 'WebP 26–38 KB; JPG 34–40 KB'],
      ],
      extraFaqQ: '¿Cuál es la diferencia práctica entre 40 KB y 50 KB?',
      extraFaqA: 'Ambos ofrecen excelente calidad en retratos; usa 40 KB cuando el portal fije exactamente ese límite y deja un margen seguro frente a 50 KB.',
    },
    pt: {
      topicTag: 'Portais e Catálogos',
      metaTail: 'Para vagas, retratos e lojas no navegador.',
      directContext: 'ajuste JPG ou WebP entre 400×500 e 640×480 px para entregar retratos limpos e cards de produto rápidos sem enviar arquivos à nuvem.',
      whatPara1: 'Quarenta kilobytes equivalem a 40.960 bytes—espaço ótimo para manter retratos de 450×550 px com pele natural ou cards horizontais de até 640 px.',
      whatPara2: 'Sistemas de recrutamento e credenciamento costumam definir 40 KB ou 50 KB como limite padrão por foto anexada.',
      formatRec: 'JPG ou WebP',
      limitations: 'Capturas de tela inteiras com texto pequeno ainda exigem cerca de 100 KB em resolução original.',
      useCases: [
        'Inscrições em portais de emprego, vistos e universidades',
        'Miniaturas médias de artigos e categorias no WordPress',
        'Amostras quadradas de catálogo para e-commerce',
        'Selos detalhados e imagens leves de newsletter',
      ],
      situations: [
        {
          title: 'Portais de RH e vagas online',
          detail: 'Garante fotos nítidas que respeitam o limite de 40 KB na primeira tentativa.',
        },
        {
          title: 'Grades de loja virtual',
          detail: 'Imagens quadradas de 500×500 px em WebP ficam rápidas e definidas abaixo de 40 KB.',
        },
        {
          title: 'Anexos compactos de relatório',
          detail: 'Reduz PDFs pesados quando você insere várias imagens de até 40 KB.',
        },
      ],
      stepsTail: [
        'Arraste suas imagens para a área local acima.',
        'Deixe WebP para páginas da web ou JPG para portais de cadastro.',
        'Valide a qualidade no comparador e salve o arquivo.',
      ],
      tips: [
        'Use WebP em lojas virtuais para economizar ~25 % a mais que JPG com mesma definição.',
        'Mantenha o modo "Abaixo do limite (≤)" ligado.',
        'Ative o redimensionamento inteligente se o original vier direto da câmera em 4K.',
      ],
      tableRows: [
        ['Retrato para vaga / portal', '420 × 520 px', 'JPG 28–38 KB; WebP 22–31 KB'],
        ['Produto quadrado Web', '550 × 550 px', 'WebP 25–36 KB; JPG 32–40 KB'],
        ['Banner compacto de e-mail', '600 × 300 px', 'WebP 26–38 KB; JPG 34–40 KB'],
      ],
      extraFaqQ: 'Quando devo escolher 40 KB em vez de 50 KB?',
      extraFaqA: 'Use 40 KB quando o site exigir 40 KB exatos ou quando quiser margem extra de segurança em sistemas com teto de 50 KB.',
    },
  },
  {
    kb: 50,
    slug: 'compress-image-to-50kb',
    label: '50 KB',
    dims: '450×600 px – 850×600 px',
    qualityRange: '70% – 84% tras escalado / após escala',
    bytesTextEs: '51.200 bytes binarios',
    bytesTextPt: '51.200 bytes binários',
    es: {
      topicTag: 'Visados y Pasaportes',
      metaTail: 'Ideal para visados, pasaportes y CV en local.',
      directContext: 'trabaja en JPG o WebP entre 450×600 y 850×600 píxeles: es el tamaño estándar de portales de visado, currículums y miniaturas rápidas.',
      whatPara1: 'Cincuenta kilobytes equivalen a 51.200 bytes—el umbral más extendido en portales gubernamentales, visados electrónicos, matrículas universitarias y formularios de RR. HH.',
      whatPara2: 'A 50 KB es posible conservar una resolución de 500×650 a 800×600 píxeles con excelente nitidez facial y de lectura, sin recurrir a subidas a servidores externos que comprometan documentos privados.',
      formatRec: 'JPG (visados/trámites) o WebP (web)',
      limitations: 'Capturas de pantalla 4K sin pérdida en PNG superan ampliamente los 50 KB; convertir esas imágenes a JPG o WebP resuelve el exceso de peso al instante.',
      useCases: [
        'Fotos digitales para visados, pasaportes y permisos de residencia',
        'Retratos de currículum vítae y perfiles académicos',
        'Miniaturas de artículos WordPress y boletines rápidos',
        'Documentación escaneada de tarjetas de identidad (anverso/reverso)',
      ],
      situations: [
        {
          title: 'Solicitudes de visado y pasaporte',
          detail: 'Muchos consulados y plataformas migratorias exigen archivos JPG entre 20 KB y 50 KB con el rostro bien iluminado.',
        },
        {
          title: 'Portales públicos y universidades',
          detail: 'Evita errores de tamaño al adjuntar fotografías oficiales o justificantes recortados.',
        },
        {
          title: 'Miniaturas ligeras de tienda online',
          detail: 'Una imagen WebP de 750 px bajo 50 KB carga al instante en conexiones móviles 4G.',
        },
      ],
      stepsTail: [
        'Carga tu foto de pasaporte, documento o miniatura directamente desde tu equipo.',
        'Deja seleccionado JPG si es un portal oficial o WebP si va a tu web.',
        'Verifica nitidez y color con el deslizador Antes/Después y guarda en local.',
      ],
      tips: [
        'Si el portal exige entre 20 KB y 50 KB, quédate cerca de 42–48 KB para maximizar claridad sin pasar el tope.',
        'Recorta fondos vacíos sobrantes antes de comprimir.',
        'Procesa varios documentos juntos en lote descargando un único ZIP local.',
      ],
      tableRows: [
        ['Foto de pasaporte / visado', '500 × 620 px', 'JPG 35–48 KB; WebP 26–39 KB'],
        ['Miniatura de blog / WordPress', '800 × 450 px', 'WebP 34–47 KB; JPG 40–49 KB'],
        ['Carátula cuadrada de producto', '650 × 650 px', 'WebP 32–46 KB; JPG 39–50 KB'],
      ],
      extraFaqQ: '¿Es seguro comprimir mi foto de pasaporte o DNI aquí a 50 KB?',
      extraFaqA: 'Sí. Toda la lectura, búsqueda de calidad y descarga ocurre dentro de tu propio navegador sin ninguna API ni servidor remoto de subida.',
    },
    pt: {
      topicTag: 'Passaporte e Vistos',
      metaTail: 'Para passaporte, vistos e CV no navegador.',
      directContext: 'utilize JPG ou WebP entre 450×600 e 850×600 pixels—a faixa mais exigida por consulados, portais governamentais e currículos sem enviar seus dados.',
      whatPara1: 'Cinquenta kilobytes equivalem a 51.200 bytes binários e formam o teto mais popular em processos de visto, matrículas universitárias, editais e vagas de emprego.',
      whatPara2: 'Com 50 KB você preserva dimensões confortáveis (500×650 a 800×600 px) e ótima fidelidade de pele e texto, mantendo passaportes e documentos protegidos apenas no seu dispositivo.',
      formatRec: 'JPG (portais/vistos) ou WebP (web)',
      limitations: 'Capturas de tela em PNG de alta resolução costumam passar de 50 KB facilmente; escolha WebP ou JPG na saída para caber com folga.',
      useCases: [
        'Fotos digitais para visto consular, passaporte e imigração',
        'Retratos para currículo, concursos e carteiras profissionais',
        'Miniaturas rápidas de posts em WordPress e newsletters',
        'Digitalizações recortadas de carteira de identidade e CNH',
      ],
      situations: [
        {
          title: 'Formulários de visto e passaporte',
          detail: 'Consulados pedem retrato JPG nítido abaixo de 50 KB sem bordas cortadas.',
        },
        {
          title: 'Portais acadêmicos e concursos públicos',
          detail: 'Resolve rejeições de upload mantendo a legibilidade de selos e rostos.',
        },
        {
          title: 'Imagens leves para blogs e vitrines',
          detail: 'Cards de 750 px em WebP ficam abaixo de 50 KB e carregam instantaneamente no 4G.',
        },
      ],
      stepsTail: [
        'Selecione sua foto de passaporte, documento ou card na memória do navegador.',
        'Use JPG para sistemas governamentais ou WebP para publicar na web.',
        'Confira o comparador Antes/Depois e baixe sua imagem pronta.',
      ],
      tips: [
        'Quando o edital pedir entre 20 KB e 50 KB, mire entre 40 KB e 48 KB para máxima qualidade dentro da regra.',
        'Recorte excessos de parede ao redor da foto antes de comprimir.',
        'Para vários arquivos juntos, use a fila em lote com download em ZIP.',
      ],
      tableRows: [
        ['Foto de passaporte / visto', '500 × 620 px', 'JPG 35–48 KB; WebP 26–39 KB'],
        ['Thumbnail WordPress / blog', '800 × 450 px', 'WebP 34–47 KB; JPG 40–49 KB'],
        ['Imagem quadrada de loja', '650 × 650 px', 'WebP 32–46 KB; JPG 39–50 KB'],
      ],
      extraFaqQ: 'É seguro comprimir foto de passaporte e RG para 50 KB aqui?',
      extraFaqA: 'Sim. Não há nenhum envio para servidor: toda a decodificação e exportação acontecem dentro da memória do seu próprio navegador.',
    },
  },
  {
    kb: 100,
    slug: 'compress-image-to-100kb',
    label: '100 KB',
    dims: '800×600 px – 1280×853 px',
    qualityRange: '75% – 86%',
    bytesTextEs: '102.400 bytes binarios',
    bytesTextPt: '102.400 bytes binários',
    es: {
      topicTag: 'Web y Trámites',
      metaTail: 'Ideal para WordPress, tiendas y trámites web.',
      directContext: 'codifica en WebP o JPG entre 800×600 y 1280×853 px al 75 %–86 % de calidad, logrando imágenes nítidas para webs rápidas y portales oficiales.',
      whatPara1: 'Cien kilobytes representan exactamente 102.400 bytes binarios (o 100.000 bytes en validadores decimales). Es el presupuesto más buscado tanto para páginas web veloces como para formularios oficiales.',
      whatPara2: 'A 100 KB un archivo WebP o JPG mantiene degradados suaves, texto nítido en capturas medianas y una estética casi idéntica a fotos originales de 3 MB a 8 MB, impulsando tu velocidad de carga (LCP).',
      formatRec: 'WebP (sitios web) o JPG (portales oficiales)',
      limitations: 'Fotografías RAW o PNG sin pérdida en resolución 4K superan los 100 KB; limitar el ancho máximo entre 1200 y 1400 px conserva la nitidez sin desperdiciar bytes.',
      useCases: [
        'Cabeceras de artículos de blog y tarjetas WordPress rápidas',
        'Fotografías de producto en Shopify y WooCommerce',
        'Justificantes, recibos y certificados escaneados para trámites',
        'Avatares de alta resolución y portadas sociales compactas',
      ],
      situations: [
        {
          title: 'Optimización Core Web Vitals y PageSpeed',
          detail: 'Mantener las imágenes visibles por debajo de 100 KB mejora el Largest Contentful Paint incluso en móviles 4G.',
        },
        {
          title: 'Formularios con límite de 100 KB',
          detail: 'Algunos portales miden 100.000 bytes exactos (97,6 KiB); usa 95 KB si un formulario estricto rechaza archivos muy justos.',
        },
        {
          title: 'Tiendas online rápidas con gran nitidez',
          detail: 'Un catálogo en WebP bajo 100 KB luce profesional mientras reduce a una quinta parte el peso total de la página.',
        },
      ],
      stepsTail: [
        'Suelta una foto o carpeta completa en el área local de trabajo.',
        'Selecciona WebP para webs modernas o JPG para portales administrativos.',
        'Compara el resultado con el deslizador visual y descarga en individual o ZIP.',
      ],
      tips: [
        'Si una plataforma usa base decimal (100.000 bytes), prueba a escribir 95 KB como margen seguro.',
        'Activa el formato WebP para sitios web: suele verse más definido que JPG al mismo peso en KB.',
        'Mantén "Escalar si hace falta" activo si partes de fotografías 4K o 12 MP.',
      ],
      tableRows: [
        ['Cabecera de artículo web', '1200 × 675 px', 'WebP 65–95 KB; JPG 80–99 KB'],
        ['Foto de producto e-commerce', '1000 × 1000 px', 'WebP 60–92 KB; JPG 78–98 KB'],
        ['Documento escaneado legible', '1000 × 1400 px', 'JPG 72–96 KB; WebP 55–88 KB'],
      ],
      extraFaqQ: '¿Por qué 100 KB es el tamaño de referencia para blogs y tiendas?',
      extraFaqA: 'Ofrece calidad HD para pantallas de escritorio y móvil (800–1280 px) con tiempos de descarga inferiores a un segundo en redes móviles.',
    },
    pt: {
      topicTag: 'Sites e Portais',
      metaTail: 'Ideal para WordPress, lojas e portais web.',
      directContext: 'exporte em WebP ou JPG entre 800×600 e 1280×853 px com qualidade de 75 % a 86 %, equilibrando nitidez e carregamento rápido em sites e portais.',
      whatPara1: 'Cem kilobytes equivalem a 102.400 bytes binários (ou 100.000 bytes decimais em alguns sistemas). É o alvo de ouro para imagens rápidas na web e uploads em portais governamentais.',
      whatPara2: 'Dentro de 100 KB, arquivos WebP ou JPG preservam textura natural e leitura clara enquanto reduzem fotos originais de 4 MB em mais de 95 %, acelerando o Core Web Vitals (LCP).',
      formatRec: 'WebP (sites e lojas) ou JPG (portais)',
      limitations: 'PNGs fotográficos em 4K excedem 100 KB por natureza; converter para WebP ou limitar a largura a cerca de 1280 px entrega nitidez máxima.',
      useCases: [
        'Imagens destaque de artigos e capas no WordPress',
        'Fotos de produto em lojas Shopify, WooCommerce e Nuvemshop',
        'Comprovantes, boletos e certidões digitalizadas para envio online',
        'Banners médios com carregamento veloz em redes móveis',
      ],
      situations: [
        {
          title: 'Velocidade de carregamento e SEO (LCP)',
          detail: 'Manter imagens principais abaixo de 100 KB acelera drasticamente a renderização inicial no celular.',
        },
        {
          title: 'Sistemas com validação rígida de 100 KB',
          detail: 'Se um portal usar base decimal (100.000 bytes ≈ 97,6 KiB), ajuste a meta para 95 KB para passar sem erro.',
        },
        {
          title: 'Catálogos inteiros em lote',
          detail: 'Comprima dezenas de fotos de produto abaixo de 100 KB e baixe todas em um único ZIP.',
        },
      ],
      stepsTail: [
        'Arraste uma foto ou pasta inteira para o compressor acima.',
        'Escolha WebP para sites ou JPG para portais oficiais.',
        'Inspecione a clareza no comparador Antes/Depois e salve em arquivo ou ZIP.',
      ],
      tips: [
        'Se o site aceitar exatamente 100.000 bytes, defina 95 KB para manter folga técnica.',
        'Prefira WebP em sites para economizar ~25 % a mais que JPG mantendo mais detalhes.',
        'Deixe a escala automática ativada ao partir de fotos em 4K.',
      ],
      tableRows: [
        ['Banner de artigo web', '1200 × 675 px', 'WebP 65–95 KB; JPG 80–99 KB'],
        ['Produto e-commerce HD', '1000 × 1000 px', 'WebP 60–92 KB; JPG 78–98 KB'],
        ['Documento digitalizado', '1000 × 1400 px', 'JPG 72–96 KB; WebP 55–88 KB'],
      ],
      extraFaqQ: 'Por que 100 KB é o alvo padrão para sites e WordPress?',
      extraFaqA: 'Comporta 800 a 1280 pixels com ótima qualidade visual e carregamento quase instantâneo em smartphones 4G.',
    },
  },
  {
    kb: 150,
    slug: 'compress-image-to-150kb',
    label: '150 KB',
    dims: '1000×750 px – 1600×900 px',
    qualityRange: '78% – 88%',
    bytesTextEs: '153.600 bytes binarios',
    bytesTextPt: '153.600 bytes binários',
    es: {
      topicTag: 'Open Graph y Tiendas',
      metaTail: 'Ideal para portadas, tiendas y documentos.',
      directContext: 'ajusta WebP o JPG entre 1000×750 y 1600×900 px al 78 %–88 % de calidad para banners destacados y tarjetas sociales sin perder nitidez.',
      whatPara1: 'Ciento cincuenta kilobytes (153.600 bytes) dan margen amplio para portadas Full HD de blog, tarjetas Open Graph (1200×630 px) y fotografías de producto con zoom ligero.',
      whatPara2: 'También encaja con capturas de interfaz en alta densidad o documentos escaneados donde las tipografías finas deben leerse sin bordes sucios.',
      formatRec: 'WebP o JPG',
      limitations: 'Capturas PNG llenas de degradados fotográficos pueden superar los 150 KB; elegir WebP conserva transparencia y peso reducido.',
      useCases: [
        'Tarjetas Open Graph (1200×630 px) y miniaturas sociales',
        'Imágenes de ficha de producto con buen nivel de detalle',
        'Portadas panorámicas ligeras para blogs y aterrizajes',
        'Documentos escaneados en color con letras pequeñas',
      ],
      situations: [
        {
          title: 'Previsualizaciones sociales y blogs',
          detail: 'Las imágenes Open Graph cargan en WhatsApp, LinkedIn y X con rapidez por debajo de 150 KB.',
        },
        {
          title: 'Tiendas online con detalle en texturas',
          detail: 'Permite apreciar tejidos, etiquetas y acabados en pantalla grande.',
        },
        {
          title: 'Portales documentales de 150 KB – 200 KB',
          detail: 'Cumple límites cómodos manteniendo una lectura nítida de sellos y texto.',
        },
      ],
      stepsTail: [
        'Añade tus portadas o fotos de catálogo al área de trabajo.',
        'Selecciona WebP para webs o JPG para documentos y compatibilidad universal.',
        'Comprueba las texturas en el visor Antes/Después y descarga.',
      ],
      tips: [
        'Para tarjetas Open Graph de 1200×630 px, JPG o WebP alcanzan nitidez sobresaliente entre 90 y 140 KB.',
        'Si partes de un PNG transparente con foto, pásalo a WebP para bajar a menos de 150 KB.',
        'Aplica compresión por lotes en ZIP para toda la colección de productos.',
      ],
      tableRows: [
        ['Open Graph / portada web', '1200 × 630 px', 'JPG 90–135 KB; WebP 65–110 KB'],
        ['Ficha producto detallada', '1200 × 1200 px', 'WebP 85–130 KB; JPG 105–145 KB'],
        ['Documento color completo', '1240 × 1754 px', 'JPG 110–145 KB; WebP 85–125 KB'],
      ],
      extraFaqQ: '¿Es 150 KB adecuado para imágenes hero o portadas principales?',
      extraFaqA: 'Sí. En formato WebP a 1200–1600 px de ancho, 150 KB ofrece excelente definición para portadas de blog y tiendas sin ralentizar el LCP.',
    },
    pt: {
      topicTag: 'Banners e Produtos',
      metaTail: 'Ideal para capas, produtos e documentos.',
      directContext: 'configure WebP ou JPG entre 1000×750 e 1600×900 pixels a 78 %–88 % de qualidade para capas nítidas e cards sociais sem lentidão.',
      whatPara1: 'Cento e cinquenta kilobytes (153.600 bytes) atendem muito bem imagens Open Graph (1200×630 px), capas widescreen de artigos e vitrines detalhadas.',
      whatPara2: 'Esse orçamento também suporta documentos escaneados coloridos com leitura confortável de selos e textos finos sem precisar enviar arquivos para fora do aparelho.',
      formatRec: 'WebP ou JPG',
      limitations: 'Capturas em PNG com fotos embutidas frequentemente excedem 150 KB; usar WebP preserva transparência e tamanho enxuto.',
      useCases: [
        'Capas Open Graph (1200×630 px) e compartilhamentos em redes',
        'Páginas de produto com riqueza de texturas',
        'Banners principais leves para sites institucionais',
        'Comprovantes e certidões em página inteira',
      ],
      situations: [
        {
          title: 'Pré-visualizações sociais e blogs',
          detail: 'Capas até 150 KB abrem rapidamente no WhatsApp, LinkedIn e Feed Discover.',
        },
        {
          title: 'Catálogos detalhados de loja virtual',
          detail: 'Mostra tecidos, rótulos e acabamentos com nitidez em telas Full HD.',
        },
        {
          title: 'Portais administrativos até 150 KB',
          detail: 'Garante entrega legível de páginas digitalizadas completas.',
        },
      ],
      stepsTail: [
        'Coloque suas capas, fotos de produto ou documentos no compressor.',
        'Mantenha WebP para web ou JPG para portais oficiais.',
        'Verifique texturas no comparador Antes/Depois e baixe.',
      ],
      tips: [
        'Para imagens Open Graph 1200×630 px, WebP ou JPG ficam nítidos entre 80 e 135 KB.',
        'Converta PNGs transparentes pesados para WebP mantendo o fundo invisível.',
        'Processe catálogos inteiros na aba em lote e exporte tudo em ZIP.',
      ],
      tableRows: [
        ['Open Graph / capa blog', '1200 × 630 px', 'JPG 90–135 KB; WebP 65–110 KB'],
        ['Foto produto detalhada', '1200 × 1200 px', 'WebP 85–130 KB; JPG 105–145 KB'],
        ['Documento A4 colorido', '1240 × 1754 px', 'JPG 110–145 KB; WebP 85–125 KB'],
      ],
      extraFaqQ: '150 KB funciona bem para banner principal de site?',
      extraFaqA: 'Sim. Em WebP com 1200 a 1600 px de largura, 150 KB entrega ótima qualidade visual sem prejudicar o Core Web Vitals.',
    },
  },
  {
    kb: 200,
    slug: 'compress-image-to-200kb',
    label: '200 KB',
    dims: '1200×900 px – 1920×1080 px',
    qualityRange: '80% – 90%',
    bytesTextEs: '204.800 bytes binarios',
    bytesTextPt: '204.800 bytes binários',
    es: {
      topicTag: 'Full HD y A4',
      metaTail: 'Para banners Full HD y escaneos A4 en local.',
      directContext: 'usa WebP o JPG en resolución 1200×900 a 1920×1080 px al 80 %–90 % de calidad para e-commerce, banners y escaneos A4 nítidos.',
      whatPara1: 'Doscientos kilobytes equivalen a 204.800 bytes—capacidad holgada para fotografías Full HD (1920×1080 px), fichas con lupa en tienda online y hojas A4 escaneadas a color.',
      whatPara2: 'A diferencia de los límites pequeños como 20 KB o 50 KB, a 200 KB rara vez hace falta sacrificar resolución visible cuando partes de un archivo bien encuadrado.',
      formatRec: 'WebP (web) o JPG (universal/impresión)',
      limitations: 'Si subes un PNG sin pérdida de 24 megapíxeles sin escalar dimensiones, seguirá superando 200 KB; activa WebP o ajusta el ancho máximo a 1920 px.',
      useCases: [
        'Fotografías de producto con zoom de alta definición',
        'Banners principales Full HD (1920×1080 px) para sitios web',
        'Páginas A4 escaneadas (contratos, títulos, facturas) a color',
        'Portafolios visuales y presentaciones PowerPoint ligeras',
      ],
      situations: [
        {
          title: 'Tiendas Shopify y WooCommerce con zoom',
          detail: 'Permite ampliar prendas, joyería o electrónica sin artefactos visibles manteniendo la tienda ágil.',
        },
        {
          title: 'Escaneos A4 legibles para trámites',
          detail: 'Textos pequeños en contratos o certificados quedan perfectamente legibles por debajo de 200 KB.',
        },
        {
          title: 'Imágenes ligeras para PowerPoint y PDF',
          detail: 'Reduce presentaciones de decenas de megas dejando cada diapositiva por debajo de 200 KB.',
        },
      ],
      stepsTail: [
        'Arrastra tus imágenes Full HD o escaneos A4 al área superior.',
        'Mantén "Formato original" o elige WebP para uso en sitios web.',
        'Verifica la nitidez de texto o detalle con el deslizador y descarga en individual o ZIP.',
      ],
      tips: [
        'En documentos A4 a color, JPG conserva los sellos y letras claras entre 140 y 190 KB.',
        'Limita fotos de cámara de 6000 px a 1920 px de ancho para aprovechar cada kilobyte en nitidez.',
        'Usa la descarga en ZIP cuando prepares carpetas enteras de diapositivas o productos.',
      ],
      tableRows: [
        ['Banner web Full HD', '1920 × 1080 px', 'WebP 120–180 KB; JPG 150–198 KB'],
        ['Producto e-commerce con zoom', '1600 × 1600 px', 'WebP 115–175 KB; JPG 145–195 KB'],
        ['Documento A4 escaneado', '1400 × 1980 px', 'JPG 140–192 KB; WebP 110–170 KB'],
      ],
      extraFaqQ: '¿Por qué mi foto de 200 KB mantiene tanta calidad frente a una original de 5 MB?',
      extraFaqA: 'Las cámaras suelen guardar al 98 %–100 % de calidad, donde el último tramo triplica el tamaño solo para ruido invisible; bajar a ~84 % reduce el peso sin pérdida perceptible.',
    },
    pt: {
      topicTag: 'Full HD e Documentos A4',
      metaTail: 'Para banners Full HD e folhas A4 no navegador.',
      directContext: 'exporte em WebP ou JPG entre 1200×900 e 1920×1080 px com 80 %–90 % de qualidade para e-commerce, apresentações e folhas A4 nítidas.',
      whatPara1: 'Duzentos kilobytes (204.800 bytes) oferecem folga confortável para imagens Full HD (1920×1080 px), páginas de loja virtual com zoom e documentos A4 digitalizados.',
      whatPara2: 'Diferente dos limites rígidos de 20 KB ou 50 KB, em 200 KB raramente há redução perceptível ao otimizar arquivos pesados de celular ou câmera.',
      formatRec: 'WebP (sites) ou JPG (documentos/universal)',
      limitations: 'PNGs sem perdas muito grandes (> 2500 px) ultrapassam 200 KB; ative WebP ou limite a largura máxima a 1920 px.',
      useCases: [
        'Fotos de produto em alta resolução com zoom de detalhes',
        'Banners hero Full HD (1920×1080 px) para sites rápidos',
        'Folhas A4 digitalizadas (diplomas, contratos, notas fiscais)',
        'Imagens otimizadas para apresentações PowerPoint e PDFs',
      ],
      situations: [
        {
          title: 'Lojas virtuais com recurso de zoom',
          detail: 'Permite inspecionar texturas e detalhes mantendo o peso abaixo de 200 KB.',
        },
        {
          title: 'Envio de documentos A4 completos',
          detail: 'Garante leitura perfeita de cláusulas, carimbos e QR codes abaixo de 200 KB.',
        },
        {
          title: 'Slides e relatórios corporativos leves',
          detail: 'Diminui drasticamente arquivos PPTX e PDF sem prejudicar projeções.',
        },
      ],
      stepsTail: [
        'Adicione suas imagens Full HD ou documentos digitalizados acima.',
        'Mantenha o formato original ou mude para WebP em projetos web.',
        'Inspecione letras e bordas no comparador Antes/Depois e baixe.',
      ],
      tips: [
        'Para documentos A4 em JPG, resoluções entre 1300 e 1500 px de largura entregam leitura cristalina.',
        'Redimensionar fotos de 6000 px para 1920 px concentra a qualidade nos detalhes reais.',
        'Agrupe várias imagens de catálogo em um único ZIP local.',
      ],
      tableRows: [
        ['Banner Full HD', '1920 × 1080 px', 'WebP 120–180 KB; JPG 150–198 KB'],
        ['Produto com zoom', '1600 × 1600 px', 'WebP 115–175 KB; JPG 145–195 KB'],
        ['Documento A4 completo', '1400 × 1980 px', 'JPG 140–192 KB; WebP 110–170 KB'],
      ],
      extraFaqQ: 'Por que uma imagem de 200 KB parece igual à original de 5 MB?',
      extraFaqA: 'Câmeras exportam com qualidade exagerada (98 %–100 %), inflando o arquivo com ruído invisível; ajustar para ~84 % economiza até 90 % de espaço sem perda aparente.',
    },
  },
  {
    kb: 300,
    slug: 'compress-image-to-300kb',
    label: '300 KB',
    dims: '1600×1066 px – 2400×1350 px',
    qualityRange: '82% – 92%',
    bytesTextEs: '307.200 bytes binarios',
    bytesTextPt: '307.200 bytes binários',
    es: {
      topicTag: 'Banners y Portafolios',
      metaTail: 'Para portafolios y cabeceras sin servidores.',
      directContext: 'aprovecha WebP o JPG entre 1600×1066 y 2400×1350 px al 82 %–92 % de calidad para portadas panorámicas y documentos legales de alta definición.',
      whatPara1: 'Trescientos kilobytes suman 307.200 bytes—un límite muy usado en cabeceras panorámicas de escritorio, catálogos de arquitectura y portales notariales.',
      whatPara2: 'Permite conservar degradados cinematográficos y tipografía fina en pantallas de alta densidad sin enviar fotografías originales de 10 MB por la red.',
      formatRec: 'JPG o WebP',
      limitations: 'Si una imagen ya pesa menos de 300 KB en modo "Por debajo del límite", la herramienta no la recomprime para conservar intacta la calidad original.',
      useCases: [
        'Banners panorámicos de portada en escritorio y pantallas Retina',
        'Fotografía inmobiliaria y recorridos de interiores',
        'Escrituras, planos sencillos y actas escaneadas con gran detalle',
        'Galerías de portafolio fotográfico en alta resolución',
      ],
      situations: [
        {
          title: 'Portadas panorámicas en escritorio',
          detail: 'Las pantallas grandes de 1920–2400 px lucen nítidas por debajo de 300 KB en WebP o JPG.',
        },
        {
          title: 'Portales inmobiliarios y clasificados',
          detail: 'Muestra cocinas, fachadas y luz natural sin pérdida visible.',
        },
        {
          title: 'Expedientes y adjuntos de correo',
          detail: 'Envía varias fotos detalladas en un solo correo sin superar los límites de adjuntos.',
        },
      ],
      stepsTail: [
        'Carga tus fotografías de cámara o portadas panorámicas.',
        'Mantén JPG o cambia a WebP para publicaciones web.',
        'Revisa el ahorro de megabytes y descarga en individual o ZIP.',
      ],
      tips: [
        'Las fotos que ya pesen menos de 300 KB se conservan intactas en modo "Por debajo del límite".',
        'Para inmobiliaria en web, WebP conserva gran rango dinámico con menos peso que JPG.',
        'Elimina metadatos GPS EXIF automáticamente al guardar tus copias.',
      ],
      tableRows: [
        ['Portada escritorio ancha', '2200 × 1238 px', 'WebP 190–275 KB; JPG 235–295 KB'],
        ['Foto inmobiliaria interior', '2000 × 1333 px', 'JPG 220–290 KB; WebP 175–260 KB'],
        ['Documento legal detallado', '1650 × 2338 px', 'JPG 210–285 KB; WebP 165–250 KB'],
      ],
      extraFaqQ: '¿Qué pasa si mi imagen ya pesa menos de 300 KB?',
      extraFaqA: 'En el modo "Por debajo del límite (≤)", ImageCompressPlus la deja tal cual para evitar recompresiones innecesarias.',
    },
    pt: {
      topicTag: 'Portfólios e Imóveis',
      metaTail: 'Para portfólios e imóveis sem enviar dados.',
      directContext: 'utilize WebP ou JPG entre 1600×1066 e 2400×1350 px com qualidade de 82 % a 92 % para banners panorâmicos e arquivos de alta nitidez.',
      whatPara1: 'Trezentos kilobytes equivalem a 307.200 bytes—excelente faixa para banners largos de desktop, fotos de imóveis e digitalizações jurídicas ricas em detalhes.',
      whatPara2: 'Permite manter alta nitidez em monitores grandes evitando o envio de fotos brutas de 8 MB ou 15 MB diretamente da câmera.',
      formatRec: 'JPG ou WebP',
      limitations: 'Arquivos que já estiverem abaixo de 300 KB no modo "Abaixo do limite" são preservados sem recompressão.',
      useCases: [
        'Banners principais panorâmicos para telas desktop e Retina',
        'Fotografia de arquitetura e imóveis com alto detalhamento',
        'Documentos notariais, plantas simples e contratos nítidos',
        'Portfólios visuais e catálogos editoriais online',
      ],
      situations: [
        {
          title: 'Sites de imóveis e arquitetura',
          detail: 'Preserva iluminação natural e acabamentos dentro de 300 KB por foto.',
        },
        {
          title: 'Capas largas em monitores desktop',
          detail: 'WebP a 2200 px mantém visual impecável sem atrasar a primeira dobra.',
        },
        {
          title: 'Anexos pesados por e-mail',
          detail: 'Permite anexar dezenas de fotos nítidas em uma única mensagem.',
        },
      ],
      stepsTail: [
        'Arraste suas fotos de câmera ou banners para o compressor local.',
        'Deixe JPG para envio universal ou WebP para sites.',
        'Veja quantos megabytes foram economizados e salve no dispositivo.',
      ],
      tips: [
        'No modo "Abaixo do limite", imagens menores que 300 KB permanecem intocadas.',
        'WebP entrega excelente nitidez em fotos claras de ambientes internos.',
        'Metadados GPS EXIF ocultos são removidos automaticamente durante a exportação.',
      ],
      tableRows: [
        ['Banner desktop widescreen', '2200 × 1238 px', 'WebP 190–275 KB; JPG 235–295 KB'],
        ['Foto imobiliária interna', '2000 × 1333 px', 'JPG 220–290 KB; WebP 175–260 KB'],
        ['Documento jurídico completo', '1650 × 2338 px', 'JPG 210–285 KB; WebP 165–250 KB'],
      ],
      extraFaqQ: 'O que acontece se a imagem já tiver menos de 300 KB?',
      extraFaqA: 'No modo "Abaixo do limite (≤)", ela é devolvida exatamente como está para não perder qualidade à toa.',
    },
  },
  {
    kb: 500,
    slug: 'compress-image-to-500kb',
    label: '500 KB',
    dims: '1920×1280 px – 3000×2000 px',
    qualityRange: '85% – 94%',
    bytesTextEs: '512.000 bytes binarios',
    bytesTextPt: '512.000 bytes binários',
    es: {
      topicTag: 'Alta Resolución',
      metaTail: 'Reduce fotos DSLR en local con gran nitidez.',
      directContext: 'mantiene resoluciones de 1920×1280 a 3000×2000 px entre el 85 % y el 94 % de calidad, bajando fotos de 8 MB a menos de 500 KB sin pérdida visible.',
      whatPara1: 'Quinientos kilobytes (512.000 bytes) equivalen prácticamente a medio megabyte—suficiente para almacenar fotografías de cámara réflex o teléfono de última generación con un nivel de detalle extraordinario.',
      whatPara2: 'Muchos portales de seguros, plataformas de diseño y adjuntos de correo fijan 500 KB por foto para recibir archivos casi indistinguibles del original reduciendo el peso en un 85 %–92 %.',
      formatRec: 'JPG, WebP o PNG optimizado',
      limitations: 'Si una captura PNG sin pérdida en 4K excede los 500 KB, pasarla a WebP o JPG ofrece el mismo aspecto nítido por una fracción del tamaño.',
      useCases: [
        'Archivos de cámaras DSLR o sin espejo reducidos de 10 MB a < 500 KB',
        'Portales de reclamaciones de seguros e informes periciales',
        'Fondos Retina de escritorio y lookbooks editoriales',
        'PNG transparentes detallados de productos',
      ],
      situations: [
        {
          title: 'Pruebas fotográficas e informes de seguros',
          detail: 'Permite adjuntar múltiples fotos de alta nitidez dentro de un mismo expediente.',
        },
        {
          title: 'Entrega de sesiones y portafolios',
          detail: 'Reduce álbumes completos de bodas o eventos para enviarlos rápido en un archivo ZIP.',
        },
        {
          title: 'Pantallas Retina de alta densidad',
          detail: 'Conserva texturas finas hasta 3000 píxeles de ancho.',
        },
      ],
      stepsTail: [
        'Arrastra tus fotos pesadas o carpetas de sesión al compresor.',
        'Conserva el formato original o selecciona WebP para web.',
        'Comprueba el deslizador visual y descarga un archivo ZIP único.',
      ],
      tips: [
        'Las fotos de cámara guardadas al 99 % bajan de 7 MB a < 500 KB con apenas pasar al 87 %.',
        'Para fotos que ya pesen menos de 500 KB, el modo "Por debajo del límite" las mantiene intactas.',
        'Limpia etiquetas GPS EXIF de tus fotografías antes de compartirlas por correo.',
      ],
      tableRows: [
        ['Fotografía DSLR 24 MP', '2800 × 1867 px', 'JPG 360–480 KB; WebP 290–430 KB'],
        ['Fondo Retina de escritorio', '2560 × 1440 px', 'WebP 310–445 KB; JPG 390–490 KB'],
        ['PNG transparente mediano', '1400 × 1400 px', 'WebP 220–380 KB; PNG 360–495 KB'],
      ],
      extraFaqQ: '¿Cómo bajar una foto de 8 MB a menos de 500 KB sin recortarla?',
      extraFaqA: 'La búsqueda binaria ajusta la calidad desde el 98 % redundante de cámara hacia ~86 %–90 %, logrando menos de 500 KB con enorme resolución.',
    },
    pt: {
      topicTag: 'Alta Definição',
      metaTail: 'Reduza fotos DSLR no navegador com nitidez.',
      directContext: 'preserva dimensões de 1920×1280 a 3000×2000 px entre 85 % e 94 % de qualidade, enxugando fotos de 8 MB para menos de 500 KB localmente.',
      whatPara1: 'Quinhentos kilobytes (512.000 bytes) são praticamente meio megabyte—capacidade de sobra para preservar fotos de câmeras DSLR e celulares modernos com riqueza impressionante.',
      whatPara2: 'Seguradoras, sistemas periciais e envios por e-mail adotam o teto de 500 KB porque garante imagens visualmente idênticas ao original pesando até 90 % menos.',
      formatRec: 'JPG, WebP ou PNG otimizado',
      limitations: 'Capturas de tela 4K em PNG puro podem superar 500 KB; exportar como WebP preserva transparência e bordas perfeitas.',
      useCases: [
        'Fotos de câmeras profissionais reduzidas de 10 MB para < 500 KB',
        'Vistorias de seguro e laudos fotográficos digitais',
        'Planos de fundo Retina e lookbooks de moda',
        'Recortes PNG transparentes de alta definição',
      ],
      situations: [
        {
          title: 'Vistorias e processos de seguradoras',
          detail: 'Permite enviar dezenas de fotos nítidas de evidência sem travar o portal.',
        },
        {
          title: 'Envio de galerias em ZIP',
          detail: 'Reduza pastas inteiras no modo em lote e baixe um arquivo compacto.',
        },
        {
          title: 'Telas de alta densidade Retina',
          detail: 'Suporta imagens de até 3000 px com suavidade total.',
        },
      ],
      stepsTail: [
        'Adicione suas fotos em alta resolução ou uma pasta inteira.',
        'Mantenha o formato original ou escolha WebP para publicar na internet.',
        'Veja a economia total em MB e baixe individualmente ou em ZIP.',
      ],
      tips: [
        'Reduzir a qualidade redundante de câmera (99 % → ~87 %) derruba arquivos de 7 MB para menos de 500 KB sem cortar a foto.',
        'Imagens que já tenham menos de 500 KB ficam intactas no modo "Abaixo do limite".',
        'Os dados de localização GPS EXIF são removidos automaticamente na exportação.',
      ],
      tableRows: [
        ['Foto DSLR 24 MP', '2800 × 1867 px', 'JPG 360–480 KB; WebP 290–430 KB'],
        ['Banner Retina desktop', '2560 × 1440 px', 'WebP 310–445 KB; JPG 390–490 KB'],
        ['PNG transparente grande', '1400 × 1400 px', 'WebP 220–380 KB; PNG 360–495 KB'],
      ],
      extraFaqQ: 'Consigo reduzir uma foto de 8 MB para menos de 500 KB sem cortar?',
      extraFaqA: 'Sim. O ajuste binário reduz a qualidade excessiva de fábrica de 99 % para cerca de 87 %, cabendo em menos de 500 KB em alta resolução.',
    },
  },
  {
    kb: 1024,
    slug: 'compress-image-to-1mb',
    label: '1 MB',
    dims: '2500×1667 px – 4000×3000 px',
    qualityRange: '88% – 95%',
    bytesTextEs: '1.048.576 bytes binarios',
    bytesTextPt: '1.048.576 bytes binários',
    es: {
      topicTag: 'Calidad de Estudio',
      metaTail: 'Reduce fotos pesadas en local con alta resolución.',
      directContext: 'conserva resoluciones de 2500×1667 hasta 4000×3000 px al 88 %–95 % de calidad para archivos de cámara, pruebas de imprenta y portales de 1 MB.',
      whatPara1: 'Un megabyte equivale a 1.048.576 bytes binarios (o 1.024 KB). A esta escala es habitual comprimir imágenes de 6 MB a 24 MB procedentes de cámaras réflex o móviles en modo 48 MP.',
      whatPara2: 'Con 1 MB casi nunca hace falta bajar dimensiones por debajo de 3000–4000 píxeles; basta eliminar la sobrecompresión innecesaria del 99 % de fábrica y los metadatos EXIF pesados.',
      formatRec: 'JPG o WebP (PNG para gráficos grandes)',
      limitations: 'Si un portal verifica 1.000.000 bytes decimales (≈ 976 KB), introduce un límite personalizado de 950 KB para garantizar aceptación inmediata.',
      useCases: [
        'Reducción de fotografías de cámara de 8 MB–25 MB a < 1 MB',
        'Portales gubernamentales, concursos creativos e imprentas con tope 1 MB',
        'Capturas de pantalla 4K y planos técnicos detallados',
        'Archivos PNG transparentes de alta definición para diseño',
      ],
      situations: [
        {
          title: 'Plataformas oficiales con límite de 1 MB',
          detail: 'Muchos portales de patentes, becas creativas y registros técnicos fijan 1 MB como techo exacto.',
        },
        {
          title: 'Envío rápido de álbumes fotográficos',
          detail: 'Comprime 20 fotos de 12 MB a menos de 1 MB cada una en cuestión de segundos sin subirlas a la nube.',
        },
        {
          title: 'Pruebas de imprenta y portafolio',
          detail: 'Mantiene el detalle en ampliaciones y pantallas 4K reduciendo un 80 %–90 % el almacenamiento.',
        },
      ],
      stepsTail: [
        'Suelta tus fotos originales de alta resolución o selecciona una carpeta completa.',
        'Mantén el formato original para compatibilidad total o cambia a WebP.',
        'Revisa el peso final inferior a 1 MB y descarga individualmente o en ZIP.',
      ],
      tips: [
        'Para validadores decimales estrictos (1.000.000 bytes), prueba fijar 950 KB personalizados.',
        'Las fotos que ya estén por debajo de 1 MB permanecen sin cambios en modo "Por debajo del límite".',
        'Usa la cola por lotes para reducir carpetas enteras de cámara sin límite diario.',
      ],
      tableRows: [
        ['Foto móvil 48 MP / ProRAW JPG', '4000 × 3000 px', 'JPG 760–960 KB; WebP 620–860 KB'],
        ['Captura 4K de diseño UI', '3840 × 2160 px', 'WebP 580–890 KB; PNG 780–990 KB'],
        ['Plano o documento doble página', '2600 × 3600 px', 'JPG 720–940 KB; WebP 590–840 KB'],
      ],
      extraFaqQ: '¿Por qué un portal puede rechazar un archivo de 1.010 KB si dice máximo 1 MB?',
      extraFaqA: 'Algunos servidores consideran 1 MB como 1.000.000 bytes decimales (976 KiB). Ajusta manualmente a 950 KB para asegurar margen bajo cualquier criterio.',
    },
    pt: {
      topicTag: 'Arquivos 4K e Câmera',
      metaTail: 'Reduza fotos pesadas em local com resolução 4K.',
      directContext: 'mantém dimensões de 2500×1667 até 4000×3000 px entre 88 % e 95 % de qualidade para fotos de câmera, provas gráficas e envios até 1 MB.',
      whatPara1: 'Um megabyte equivale a 1.048.576 bytes binários (ou 1.024 KB). Nessa faixa você transforma fotos gigantes de 8 MB a 24 MB em arquivos leves de alta resolução.',
      whatPara2: 'Com 1 MB praticamente não há redução perceptível: o motor remove redundâncias de fábrica (qualidade 99 %–100 %) e tags pesadas mantendo 3000–4000 pixels inteiros.',
      formatRec: 'JPG ou WebP (PNG para artes grandes)',
      limitations: 'Alguns sites usam contagem decimal de 1.000.000 bytes (≈ 976 KB); nesse caso, digite 950 KB no campo personalizado para garantia total.',
      useCases: [
        'Fotos de câmera DSLR e celular 48 MP reduzidas para < 1 MB',
        'Portais oficiais, concursos de fotografia e editais com teto de 1 MB',
        'Capturas de tela 4K e gráficos técnicos detalhados',
        'Artes transparentes em alta resolução para edição e web',
      ],
      situations: [
        {
          title: 'Editais e sistemas com teto de 1 MB',
          detail: 'Envia fotografias em resolução plena sem estourar o limite máximo do portal.',
        },
        {
          title: 'Limpeza de álbuns pesados em lote',
          detail: 'Reduza dezenas de fotos de 10 MB para < 1 MB e baixe tudo em ZIP direto no navegador.',
        },
        {
          title: 'Provas gráficas e monitores 4K',
          detail: 'Preserva textura, nitidez e cor reduzindo até 90 % do espaço ocupado.',
        },
      ],
      stepsTail: [
        'Adicione suas fotos em tamanho original ou selecione uma pasta inteira.',
        'Mantenha o formato original ou opte por WebP.',
        'Confirme o tamanho abaixo de 1 MB e faça o download único ou em ZIP.',
      ],
      tips: [
        'Se o site contar 1.000.000 bytes exatos, use 950 KB no campo customizado.',
        'Imagens já abaixo de 1 MB não são recomprimidas no modo "Abaixo do limite".',
        'O processamento local evita horas esperando upload de arquivos de 20 MB.',
      ],
      tableRows: [
        ['Foto celular 48 MP / DSLR', '4000 × 3000 px', 'JPG 760–960 KB; WebP 620–860 KB'],
        ['Captura de tela 4K', '3840 × 2160 px', 'WebP 580–890 KB; PNG 780–990 KB'],
        ['Prancha técnica detalhada', '2600 × 3600 px', 'JPG 720–940 KB; WebP 590–840 KB'],
      ],
      extraFaqQ: 'Por que um portal pode recusar um arquivo de 1.010 KB se o teto é 1 MB?',
      extraFaqA: 'Alguns servidores consideram 1 MB decimal (1.000.000 bytes ≈ 976 KB). Digitar 950 KB garante aprovação em ambos os padrões.',
    },
  },
];

function buildEsProfile(seed: SizeSpecSeed): MilestoneOverride {
  const s1 = getSizeKeywordVariants('S1', seed.kb, 'es')!;
  const s2 = getSizeKeywordVariants('S2', seed.kb, 'es')!;
  const s3 = getSizeKeywordVariants('S3', seed.kb, 'es')!;
  const s4 = getSizeKeywordVariants('S4', seed.kb, 'es')!;
  const s5 = getSizeKeywordVariants('S5', seed.kb, 'es')!;
  const s6 = getSizeKeywordVariants('S6', seed.kb, 'es')!;
  const s7 = getSizeKeywordVariants('S7', seed.kb, 'es')!;

  return {
    label: seed.label,
    primaryKeyword: s1.variantA,
    keywordVariants: [s1.variantB, s2.variantA, s3.variantA, s4.variantA, s5.variantA, s6.variantA, s7.variantA],
    title: `${capitalize(s1.variantA)} Gratis – ImageCompressPlus`,
    metaDescription: `Usa nuestro ${s2.variantA} para ${s1.variantB} y ${s7.variantB}. ${seed.es.metaTail}`,
    h1: `${capitalize(s1.variantA)} Online`,
    directAnswer: `Para ${s1.variantB} con buena nitidez, ${seed.es.directContext}`,
    whatSizeMeans: [
      `${seed.es.whatPara1} Esta página actúa como un ${s2.variantB} especializado en ${s5.variantA}.`,
      `${seed.es.whatPara2} Nuestro buscador iterativo permite ${s5.variantB} directamente en tu navegador sin enviar documentos a servidores.`,
    ],
    idealUseCases: seed.es.useCases,
    situations: [
      {
        title: `${seed.es.situations[0].title} (${s3.variantA})`,
        detail: `${seed.es.situations[0].detail} Logra una ${s3.variantB} manteniendo lectura clara.`,
      },
      seed.es.situations[1],
      seed.es.situations[2],
    ],
    recommendedDimensions: seed.dims,
    recommendedFormat: seed.es.formatRec,
    expectedQualityRange: seed.qualityRange.split(' / ')[0],
    limitations: seed.es.limitations,
    steps: [
      `Suelta tu archivo JPG, PNG o WebP para ${s7.variantA} dentro de la memoria del navegador.`,
      seed.es.stepsTail[0],
      `Verifica que el objetivo ${seed.label} esté seleccionado en "Por debajo del límite (≤)".`,
      seed.es.stepsTail[1],
      seed.es.stepsTail[2],
    ],
    tipsOverLimit: seed.es.tips,
    sizeTable: {
      headers: ['Tipo de imagen', 'Ancho inicial recomendado', 'Resultado esperado JPG vs WebP'],
      rows: seed.es.tableRows,
    },
    faqs: [
      {
        q: `¿${capitalize(s6.variantA)} sin subir archivos a internet?`,
        a: `Sube tu foto arriba, deja activo ${seed.label} con escalado inteligente y pulsa comprimir. Todo ocurre localmente en tu navegador sin enviar archivos a servidores.`,
      },
      {
        q: `¿${capitalize(s6.variantB)} conservando nitidez en ${seed.label}?`,
        a: `Si buscas una ${s4.variantA} nítida, recorta los márgenes vacíos primero y elige formato JPG o WebP en lugar de PNG fotográfico.`,
      },
      {
        q: `¿Puedo obtener una ${s4.variantB} con transparencia?`,
        a: `Sí: elige WebP como formato de salida. Conserva el canal alfa transparente ocupando entre un 25 % y un 35 % menos que PNG para conseguir una ${s4.variantB} ligera.`,
      },
      {
        q: `¿Por qué una foto de móvil de 4000 px no cabe en ${seed.label} sin redimensionar?`,
        a: `Incluso al mínimo de calidad, millones de píxeles superan los ${seed.bytesTextEs}. El escalado gradual ajusta las dimensiones para que el ${s2.variantA} entregue resultados limpios.`,
      },
      {
        q: `¿Qué indica el aviso de calidad honesta tras comprimir?`,
        a: `Informa con total claridad si se alcanzó el límite con alta nitidez, si se aproximó o si fue necesario ajustar dimensiones para mantener claridad.`,
      },
      {
        q: seed.es.extraFaqQ,
        a: seed.es.extraFaqA,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'how-to-compress-an-image', label: 'Cómo comprimir una imagen paso a paso' },
      { slug: 'jpg-vs-png-vs-webp', label: 'Guía JPG vs PNG vs WebP' },
    ],
    lastUpdated: '2026-12-03',
  };
}

function buildPtProfile(seed: SizeSpecSeed): MilestoneOverride {
  const s1 = getSizeKeywordVariants('S1', seed.kb, 'pt')!;
  const s2 = getSizeKeywordVariants('S2', seed.kb, 'pt')!;
  const s3 = getSizeKeywordVariants('S3', seed.kb, 'pt')!;
  const s4 = getSizeKeywordVariants('S4', seed.kb, 'pt')!;
  const s5 = getSizeKeywordVariants('S5', seed.kb, 'pt')!;
  const s6 = getSizeKeywordVariants('S6', seed.kb, 'pt')!;
  const s7 = getSizeKeywordVariants('S7', seed.kb, 'pt')!;

  return {
    label: seed.label,
    primaryKeyword: s1.variantA,
    keywordVariants: [s1.variantB, s2.variantA, s3.variantA, s4.variantA, s5.variantA, s6.variantA, s7.variantA],
    title: `${capitalize(s1.variantA)} Grátis – ImageCompressPlus`,
    metaDescription: `Use o ${s2.variantA} para ${s1.variantB} local e ${s7.variantB}. ${seed.pt.metaTail}`,
    h1: `${capitalize(s1.variantA)} Online`,
    directAnswer: `Para ${s1.variantB} com ótima leitura visual, ${seed.pt.directContext}`,
    whatSizeMeans: [
      `${seed.pt.whatPara1} Esta página funciona como um ${s2.variantB} focado em ${s5.variantA}.`,
      `${seed.pt.whatPara2} O ajuste binário permite ${s5.variantB} diretamente no navegador sem enviar arquivos confidenciais para fora do aparelho.`,
    ],
    idealUseCases: seed.pt.useCases,
    situations: [
      {
        title: `${seed.pt.situations[0].title} (${s3.variantA})`,
        detail: `${seed.pt.situations[0].detail} Garante uma ${s3.variantB} com alta legibilidade.`,
      },
      seed.pt.situations[1],
      seed.pt.situations[2],
    ],
    recommendedDimensions: seed.dims,
    recommendedFormat: seed.pt.formatRec,
    expectedQualityRange: seed.qualityRange.split(' / ')[1] ?? seed.qualityRange,
    limitations: seed.pt.limitations,
    steps: [
      `Solte seu arquivo JPG, PNG ou WebP para ${s7.variantA} na memória do navegador.`,
      seed.pt.stepsTail[0],
      `Confirme que ${seed.label} está marcado em "Abaixo do limite (≤)".`,
      seed.pt.stepsTail[1],
      seed.pt.stepsTail[2],
    ],
    tipsOverLimit: seed.pt.tips,
    sizeTable: {
      headers: ['Tipo de imagem', 'Largura inicial sugerida', 'Resultado esperado JPG vs WebP'],
      rows: seed.pt.tableRows,
    },
    faqs: [
      {
        q: `${capitalize(s6.variantA)} sem enviar arquivos para servidor?`,
        a: `Adicione a imagem acima, mantenha ${seed.label} com escala inteligente ativa e clique em comprimir. Todo o processo ocorre localmente no navegador.`,
      },
      {
        q: `${capitalize(s6.variantB)} preservando nitidez em ${seed.label}?`,
        a: `Para obter uma ${s4.variantA} bem definida, corte bordas vazias antes e escolha saída JPG ou WebP em vez de PNG pesado.`,
      },
      {
        q: `Consigo uma ${s4.variantB} mantendo fundo transparente?`,
        a: `Sim: escolha WebP na saída. Ele preserva a transparência alfa ocupando 25 % a 35 % menos espaço que PNG, entregando uma ${s4.variantB} leve.`,
      },
      {
        q: `Por que uma foto de 4000 px não cabe em ${seed.label} sem redimensionar?`,
        a: `Mesmo na menor qualidade possível, milhões de pixels passam de ${seed.bytesTextPt}. O escalonamento reduz a largura proporcionalmente para o ${s2.variantA} entregar bom resultado.`,
      },
      {
        q: `O que significa o feedback transparente de qualidade?`,
        a: `Ele mostra de forma honesta se o limite foi atingido com boa definição, aproximado ou se houve redução de pixels necessária.`,
      },
      {
        q: seed.pt.extraFaqQ,
        a: seed.pt.extraFaqA,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'how-to-compress-an-image', label: 'Como comprimir uma imagem passo a passo' },
      { slug: 'jpg-vs-png-vs-webp', label: 'Guia JPG vs PNG vs WebP' },
    ],
    lastUpdated: '2026-12-03',
  };
}

export const WAVE_L1_ES_PROFILES: Record<string, MilestoneOverride> = Object.fromEntries(
  WAVE_L1_ES_PT_SEEDS.map((seed) => [seed.slug, buildEsProfile(seed)]),
);

export const WAVE_L1_PT_PROFILES: Record<string, MilestoneOverride> = Object.fromEntries(
  WAVE_L1_ES_PT_SEEDS.map((seed) => [seed.slug, buildPtProfile(seed)]),
);
