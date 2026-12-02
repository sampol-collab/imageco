import type { LocaleCode } from '../../i18n/locales';

export interface CompressionMessages {
  emptyFile: string;
  exceedsLimit: (sizeText: string) => string;
  headerReadError: string;
  heicError: string;
  heicReason: string;
  animatedGifError: (name: string) => string;
  animatedGifReason: string;
  tiffError: string;
  tiffReason: string;
  unsupportedFile: (name: string) => string;
  canvasUnavailable: string;
  sampleCreateFailed: string;
  cancelled: string;
  workerFailed: string;
  workerExecFailed: string;
  dimensionsReadFailed: string;
  decodeFailed: string;
  encodeFailed: (mime: string) => string;
  offscreenUnavailable: string;
  canvas2dUnavailable: string;
  bmpOrGifFallback: (kind: 'BMP' | 'GIF') => string;
  avifFallback: string;
  svgAlreadyCompact: (sizeText: string) => string;
  svgOptimized: string;
  svgTargetUnachievableHint: string;
  zeroDims: string;
  exceedsMaxDims: (w: number, h: number, max: number) => string;
  alreadyCompactOriginal: string;
  optimizedForWeb: (ext: string) => string;
  compressedAtQuality: (pct: number) => string;
  alreadyUnderTarget: (origText: string, targetText: string) => string;
  targetAchievedScaled: (
    compText: string,
    targetText: string,
    origW: number,
    origH: number,
    outW: number,
    outH: number,
  ) => string;
  targetAchievedPalette: (compText: string, outW: number, outH: number) => string;
  targetAchievedFull: (
    compText: string,
    qualityDesc: string,
    outW: number,
    outH: number,
  ) => string;
  qualityPercentDesc: (pct: number) => string;
  losslessPngDesc: string;
  approxAchieved: (compText: string, targetText: string) => string;
  approxScaledHint: string;
  approxDefaultHint: string;
  unachievable: (compText: string, targetText: string) => string;
  unachievablePngHint: string;
  unachievableLossyHint: string;
}

const MESSAGES: Record<LocaleCode, CompressionMessages> = {
  en: {
    emptyFile: 'This file is empty (0 bytes) and cannot be processed.',
    exceedsLimit: (sizeText) =>
      `File size (${sizeText}) exceeds the 50 MB per-image browser safety limit.`,
    headerReadError: 'Unable to read the file header. The file may be corrupted or locked.',
    heicError: 'HEIC / HEIF files are not natively decodable in most desktop browsers.',
    heicReason:
      'Export from iPhone/Mac Photos as JPG or PNG, then compress here with exact KB control.',
    animatedGifError: (name) =>
      `Animated GIF "${name}" cannot be frame-compressed via standard browser Canvas.`,
    animatedGifReason:
      'Multi-frame GIF animation requires server or WASM frame muxing. Static GIFs and animated WebP/images are supported.',
    tiffError: 'TIFF files are not natively decodable in desktop web browsers.',
    tiffReason: 'Save or export the TIFF image as PNG or JPG in your image viewer first.',
    unsupportedFile: (name) =>
      `Unsupported or corrupted file "${name}". Please upload a valid JPG, JPEG, PNG, WebP, AVIF, SVG, BMP, or static GIF image.`,
    canvasUnavailable: 'Canvas 2D context is unavailable in this browser.',
    sampleCreateFailed: 'Failed to create sample JPEG.',
    cancelled: 'Compression cancelled.',
    workerFailed: 'Worker compression failed.',
    workerExecFailed: 'Worker execution failed.',
    dimensionsReadFailed: 'Could not read image dimensions.',
    decodeFailed: 'Failed to decode image in browser.',
    encodeFailed: (mime) => `Browser failed to encode ${mime}.`,
    offscreenUnavailable: 'OffscreenCanvas 2D context unavailable.',
    canvas2dUnavailable: 'HTMLCanvasElement 2D context unavailable.',
    bmpOrGifFallback: (kind) =>
      `${kind === 'BMP' ? 'BMP' : 'Static GIF'} was converted to WebP for native browser compression.`,
    avifFallback:
      'This browser does not support native AVIF encoding yet; encoded as lightweight WebP instead.',
    svgAlreadyCompact: (sizeText) =>
      `SVG vector markup (${sizeText}) is already compact; kept original XML untouched.`,
    svgOptimized:
      'Optimized SVG XML vector markup (comments, editor metadata, and redundant decimal precision stripped) while preserving infinite vector scaling.',
    svgTargetUnachievableHint:
      'SVG files contain vector XML instructions; to hit ultra-tiny pixel limits or convert to WebP/PNG, change Output Format above.',
    zeroDims: 'Image has invalid zero dimensions.',
    exceedsMaxDims: (w, h, max) =>
      `Image dimensions (${w}×${h}) exceed safe browser limit of ${max}px.`,
    alreadyCompactOriginal:
      'Original file was already maximally compact for this format; returned unchanged to prevent size inflation.',
    optimizedForWeb: (ext) => `Optimized for fast web delivery (${ext}, metadata stripped).`,
    compressedAtQuality: (pct) => `Compressed at ${pct}% quality setting.`,
    alreadyUnderTarget: (origText, targetText) =>
      `Original file (${origText}) is already under your ${targetText} target. Kept original pixels untouched.`,
    targetAchievedScaled: (compText, targetText, origW, origH, outW, outH) =>
      `Target achieved at ${compText} (within ${targetText}). Dimensions scaled from ${origW}×${origH} to ${outW}×${outH} to preserve sharpness.`,
    targetAchievedPalette: (compText, outW, outH) =>
      `Target achieved at ${compText} using lossless PNG palette optimization at full ${outW}×${outH} resolution.`,
    targetAchievedFull: (compText, qualityDesc, outW, outH) =>
      `Target achieved at ${compText} (${qualityDesc}) at full ${outW}×${outH} dimensions.`,
    qualityPercentDesc: (pct) => `${pct}% quality`,
    losslessPngDesc: 'lossless PNG',
    approxAchieved: (compText, targetText) =>
      `Approximately achieved at ${compText} (target was ${targetText}). Stopping here prevents severe compression artifacts.`,
    approxScaledHint:
      'If you strictly need a smaller file, raise compression tolerance or convert to WebP.',
    approxDefaultHint:
      'Enable Smart Dimension Scaling or switch output format to WebP to get strictly below the target.',
    unachievable: (compText, targetText) =>
      `Best achievable size at acceptable visual quality is ${compText}, which remains above ${targetText}.`,
    unachievablePngHint:
      'PNG is lossless and keeps full pixel detail. Switch Output Format to WebP or JPG, or enable Smart Dimension Scaling.',
    unachievableLossyHint:
      'Enable Smart Dimension Scaling to reduce pixel dimensions, or choose a slightly higher target file size.',
  },
  es: {
    emptyFile: 'Este archivo está vacío (0 bytes) y no se puede procesar.',
    exceedsLimit: (sizeText) =>
      `El archivo (${sizeText}) supera el límite seguro de 50 MB por imagen en el navegador.`,
    headerReadError: 'No se pudo leer la cabecera del archivo. Puede estar dañado o bloqueado.',
    heicError: 'Los archivos HEIC / HEIF no se decodifican de forma nativa en la mayoría de navegadores.',
    heicReason:
      'Expórtalo desde Fotos de iPhone/Mac como JPG o PNG y comprímelo aquí con control exacto de KB.',
    animatedGifError: (name) =>
      `El GIF animado "${name}" no se puede comprimir fotograma a fotograma mediante Canvas estándar.`,
    animatedGifReason:
      'Los GIF animados requieren procesamiento por fotogramas en servidor o WASM. Sí admitimos GIF estáticos y WebP.',
    tiffError: 'Los archivos TIFF no se decodifican de forma nativa en navegadores web.',
    tiffReason: 'Guarda o exporta primero el TIFF como PNG o JPG en tu visor de imágenes.',
    unsupportedFile: (name) =>
      `Archivo no compatible o dañado "${name}". Sube un JPG, JPEG, PNG, WebP, AVIF, SVG, BMP o GIF estático válido.`,
    canvasUnavailable: 'El contexto Canvas 2D no está disponible en este navegador.',
    sampleCreateFailed: 'No se pudo generar la imagen JPG de muestra.',
    cancelled: 'Compresión cancelada.',
    workerFailed: 'Error al comprimir en el Worker.',
    workerExecFailed: 'Error en la ejecución del Worker.',
    dimensionsReadFailed: 'No se pudieron leer las dimensiones de la imagen.',
    decodeFailed: 'No se pudo decodificar la imagen en el navegador.',
    encodeFailed: (mime) => `El navegador no pudo codificar ${mime}.`,
    offscreenUnavailable: 'El contexto OffscreenCanvas 2D no está disponible.',
    canvas2dUnavailable: 'El contexto HTMLCanvasElement 2D no está disponible.',
    bmpOrGifFallback: (kind) =>
      `${kind === 'BMP' ? 'BMP' : 'GIF estático'} se convirtió a WebP para lograr compresión nativa en el navegador.`,
    avifFallback:
      'Este navegador aún no admite codificación AVIF nativa; se codificó en WebP ligero.',
    svgAlreadyCompact: (sizeText) =>
      `El marcado vectorial SVG (${sizeText}) ya es compacto; se mantuvo el XML original sin cambios.`,
    svgOptimized:
      'SVG optimizado (se eliminaron comentarios, metadatos de editor y decimales redundantes) manteniendo la nitidez vectorial infinita.',
    svgTargetUnachievableHint:
      'Los archivos SVG son vectores XML; para lograr pesos mínimos de mapa de bits o pasar a WebP/PNG, cambia el formato de salida arriba.',
    zeroDims: 'La imagen tiene dimensiones nulas no válidas.',
    exceedsMaxDims: (w, h, max) =>
      `Las dimensiones (${w}×${h}) superan el límite seguro del navegador de ${max}px.`,
    alreadyCompactOriginal:
      'El archivo original ya estaba al mínimo para este formato; se conservó sin cambios para evitar aumentar su peso.',
    optimizedForWeb: (ext) => `Optimizada para carga web rápida (${ext}, metadatos eliminados).`,
    compressedAtQuality: (pct) => `Comprimida al ${pct}% de calidad.`,
    alreadyUnderTarget: (origText, targetText) =>
      `El archivo original (${origText}) ya está por debajo de tu objetivo de ${targetText}. Se conservaron los píxeles originales.`,
    targetAchievedScaled: (compText, targetText, origW, origH, outW, outH) =>
      `Objetivo logrado en ${compText} (dentro de ${targetText}). Escala inteligente de ${origW}×${origH} a ${outW}×${outH} para preservar nitidez.`,
    targetAchievedPalette: (compText, outW, outH) =>
      `Objetivo logrado en ${compText} optimizando la paleta PNG sin pérdida a resolución completa de ${outW}×${outH}.`,
    targetAchievedFull: (compText, qualityDesc, outW, outH) =>
      `Objetivo logrado en ${compText} (${qualityDesc}) a resolución completa de ${outW}×${outH}.`,
    qualityPercentDesc: (pct) => `${pct}% de calidad`,
    losslessPngDesc: 'PNG sin pérdida',
    approxAchieved: (compText, targetText) =>
      `Aproximado en ${compText} (objetivo: ${targetText}). Se detuvo aquí para evitar artefactos visibles.`,
    approxScaledHint: 'Si necesitas bajar más aún, convierte a WebP o aumenta la tolerancia.',
    approxDefaultHint:
      'Activa el escalado inteligente o cambia el formato de salida a WebP para bajar estrictamente del límite.',
    unachievable: (compText, targetText) =>
      `El mínimo alcanzable con buena calidad visual es ${compText}, por encima de ${targetText}.`,
    unachievablePngHint:
      'PNG es sin pérdida y retiene todo el detalle. Cambia el formato a WebP o JPG, o activa el escalado inteligente.',
    unachievableLossyHint:
      'Activa el escalado inteligente para reducir píxeles o elige un objetivo ligeramente mayor.',
  },
  pt: {
    emptyFile: 'Este arquivo está vazio (0 bytes) e não pode ser processado.',
    exceedsLimit: (sizeText) =>
      `O arquivo (${sizeText}) ultrapassa o limite seguro de 50 MB por imagem no navegador.`,
    headerReadError: 'Não foi possível ler o cabeçalho do arquivo. Ele pode estar corrompido.',
    heicError: 'Arquivos HEIC / HEIF não têm decodificação nativa na maioria dos navegadores.',
    heicReason:
      'Exporte no Fotos do iPhone/Mac como JPG ou PNG e comprima aqui com controle exato em KB.',
    animatedGifError: (name) =>
      `O GIF animado "${name}" não pode ser comprimido quadro a quadro via Canvas padrão.`,
    animatedGifReason:
      'GIFs animados exigem muxing de quadros no servidor ou WASM. GIFs estáticos e WebP são compatíveis.',
    tiffError: 'Arquivos TIFF não são decodificados nativamente em navegadores web.',
    tiffReason: 'Salve ou exporte o TIFF como PNG ou JPG no seu visualizador antes de enviar.',
    unsupportedFile: (name) =>
      `Arquivo incompatível ou corrompido "${name}". Envie um JPG, JPEG, PNG, WebP, AVIF, SVG, BMP ou GIF estático válido.`,
    canvasUnavailable: 'O contexto Canvas 2D não está disponível neste navegador.',
    sampleCreateFailed: 'Falha ao gerar a imagem JPG de amostra.',
    cancelled: 'Compressão cancelada.',
    workerFailed: 'Falha na compressão pelo Worker.',
    workerExecFailed: 'Falha na execução do Worker.',
    dimensionsReadFailed: 'Não foi possível ler as dimensões da imagem.',
    decodeFailed: 'Falha ao decodificar a imagem no navegador.',
    encodeFailed: (mime) => `O navegador não conseguiu codificar ${mime}.`,
    offscreenUnavailable: 'Contexto OffscreenCanvas 2D indisponível.',
    canvas2dUnavailable: 'Contexto HTMLCanvasElement 2D indisponível.',
    bmpOrGifFallback: (kind) =>
      `${kind === 'BMP' ? 'BMP' : 'GIF estático'} foi convertido para WebP para compressão nativa no navegador.`,
    avifFallback:
      'Este navegador ainda não suporta codificação AVIF nativa; gerado em WebP leve.',
    svgAlreadyCompact: (sizeText) =>
      `O vetor SVG (${sizeText}) já está compacto; XML original mantido intacto.`,
    svgOptimized:
      'SVG otimizado (comentários, metadados de editor e precisão decimal redundante removidos) preservando escala vetorial infinita.',
    svgTargetUnachievableHint:
      'Arquivos SVG são vetores XML; para limites mínimos de peso ou converter para WebP/PNG, mude o formato de saída acima.',
    zeroDims: 'A imagem possui dimensões zeradas inválidas.',
    exceedsMaxDims: (w, h, max) =>
      `As dimensões (${w}×${h}) ultrapassam o limite seguro de ${max}px do navegador.`,
    alreadyCompactOriginal:
      'O arquivo original já estava no menor peso para este formato; mantido igual para não inflar o tamanho.',
    optimizedForWeb: (ext) => `Otimizada para entrega rápida na web (${ext}, metadados removidos).`,
    compressedAtQuality: (pct) => `Comprimida com qualidade de ${pct}%.`,
    alreadyUnderTarget: (origText, targetText) =>
      `O arquivo original (${origText}) já está abaixo da meta de ${targetText}. Pixels originais mantidos intactos.`,
    targetAchievedScaled: (compText, targetText, origW, origH, outW, outH) =>
      `Meta atingida em ${compText} (dentro de ${targetText}). Redimensionamento de ${origW}×${origH} para ${outW}×${outH} preservando nitidez.`,
    targetAchievedPalette: (compText, outW, outH) =>
      `Meta atingida em ${compText} usando otimização de paleta PNG sem perdas em ${outW}×${outH}.`,
    targetAchievedFull: (compText, qualityDesc, outW, outH) =>
      `Meta atingida em ${compText} (${qualityDesc}) na resolução total de ${outW}×${outH}.`,
    qualityPercentDesc: (pct) => `${pct}% de qualidade`,
    losslessPngDesc: 'PNG sem perdas',
    approxAchieved: (compText, targetText) =>
      `Aproximado em ${compText} (meta era ${targetText}). Paramos aqui para evitar artefatos graves.`,
    approxScaledHint: 'Se precisar de arquivo menor, converta para WebP.',
    approxDefaultHint:
      'Ative o redimensionamento inteligente ou mude o formato para WebP para ficar estritamente abaixo da meta.',
    unachievable: (compText, targetText) =>
      `O menor tamanho com boa qualidade visual é ${compText}, acima da meta de ${targetText}.`,
    unachievablePngHint:
      'PNG é sem perdas e mantém todos os pixels. Mude o formato para WebP ou JPG, ou ative o redimensionamento inteligente.',
    unachievableLossyHint:
      'Ative o redimensionamento inteligente para diminuir os pixels ou escolha uma meta ligeiramente maior.',
  },
  fr: {
    emptyFile: 'Ce fichier est vide (0 octet) et ne peut pas être traité.',
    exceedsLimit: (sizeText) =>
      `La taille du fichier (${sizeText}) dépasse la limite de sécurité de 50 Mo par image dans le navigateur.`,
    headerReadError:
      'Impossible de lire l’en-tête du fichier. Le fichier est peut-être corrompu ou verrouillé.',
    heicError:
      'Les fichiers HEIC / HEIF ne sont pas décodés nativement dans la plupart des navigateurs de bureau.',
    heicReason:
      'Exportez depuis Photos iPhone/Mac en JPG ou PNG, puis compressez ici avec contrôle exact en Ko.',
    animatedGifError: (name) =>
      `Le GIF animé « ${name} » ne peut pas être compressé image par image via le Canvas standard.`,
    animatedGifReason:
      'Les GIF animés nécessitent un multiplexage serveur ou WASM. Les GIF statiques et WebP sont pris en charge.',
    tiffError: 'Les fichiers TIFF ne sont pas pris en charge nativement dans les navigateurs web.',
    tiffReason: 'Enregistrez ou exportez d’abord votre TIFF en PNG ou JPG dans votre visionneuse.',
    unsupportedFile: (name) =>
      `Fichier non pris en charge ou corrompu « ${name} ». Importez un fichier JPG, JPEG, PNG, WebP, AVIF, SVG, BMP ou GIF statique valide.`,
    canvasUnavailable: 'Le contexte Canvas 2D est indisponible dans ce navigateur.',
    sampleCreateFailed: 'Impossible de créer l’image JPG d’exemple.',
    cancelled: 'Compression annulée.',
    workerFailed: 'Échec de compression dans le Worker.',
    workerExecFailed: 'Échec d’exécution du Worker.',
    dimensionsReadFailed: 'Impossible de lire les dimensions de l’image.',
    decodeFailed: 'Impossible de décoder l’image dans le navigateur.',
    encodeFailed: (mime) => `Le navigateur n’a pas pu encoder ${mime}.`,
    offscreenUnavailable: 'Contexte OffscreenCanvas 2D indisponible.',
    canvas2dUnavailable: 'Contexte HTMLCanvasElement 2D indisponible.',
    bmpOrGifFallback: (kind) =>
      `${kind === 'BMP' ? 'BMP' : 'GIF statique'} converti en WebP pour la compression native dans le navigateur.`,
    avifFallback:
      'Ce navigateur ne prend pas encore en charge l’encodage AVIF natif ; encodé en WebP léger.',
    svgAlreadyCompact: (sizeText) =>
      `Le balisage vectoriel SVG (${sizeText}) est déjà compact ; XML d’origine conservé tel quel.`,
    svgOptimized:
      'SVG optimisé (commentaires, métadonnées d’éditeur et décimales redondantes supprimés) tout en conservant la netteté vectorielle infinie.',
    svgTargetUnachievableHint:
      'Un SVG contient des instructions vectorielles XML ; pour atteindre de très petits seuils ou convertir en WebP/PNG, changez le format de sortie ci-dessus.',
    zeroDims: 'L’image possède des dimensions nulles invalides.',
    exceedsMaxDims: (w, h, max) =>
      `Les dimensions (${w}×${h}) dépassent la limite de sécurité du navigateur de ${max}px.`,
    alreadyCompactOriginal:
      'Le fichier d’origine était déjà optimal pour ce format ; conservé à l’identique pour éviter d’augmenter son poids.',
    optimizedForWeb: (ext) =>
      `Optimisée pour un chargement web rapide (${ext}, métadonnées supprimées).`,
    compressedAtQuality: (pct) => `Compressée avec un réglage qualité de ${pct}%.`,
    alreadyUnderTarget: (origText, targetText) =>
      `Le fichier d’origine (${origText}) est déjà sous votre cible de ${targetText}. Pixels d’origine conservés.`,
    targetAchievedScaled: (compText, targetText, origW, origH, outW, outH) =>
      `Cible atteinte à ${compText} (sous ${targetText}). Mise à l’échelle de ${origW}×${origH} vers ${outW}×${outH} pour préserver la netteté.`,
    targetAchievedPalette: (compText, outW, outH) =>
      `Cible atteinte à ${compText} via l’optimisation de palette PNG sans perte à pleine résolution ${outW}×${outH}.`,
    targetAchievedFull: (compText, qualityDesc, outW, outH) =>
      `Cible atteinte à ${compText} (${qualityDesc}) aux dimensions complètes ${outW}×${outH}.`,
    qualityPercentDesc: (pct) => `qualité ${pct}%`,
    losslessPngDesc: 'PNG sans perte',
    approxAchieved: (compText, targetText) =>
      `Cible approchée à ${compText} (cible : ${targetText}). Arrêt ici pour éviter les artefacts visibles.`,
    approxScaledHint:
      'Si vous avez impérativement besoin d’un fichier plus petit, convertissez en WebP.',
    approxDefaultHint:
      'Activez la mise à l’échelle intelligente ou passez en WebP pour passer strictement sous le seuil.',
    unachievable: (compText, targetText) =>
      `Le poids minimal acceptable sans dégradation majeure est ${compText}, au-dessus de ${targetText}.`,
    unachievablePngHint:
      'Le format PNG est sans perte. Passez en WebP ou JPG, ou activez la mise à l’échelle intelligente.',
    unachievableLossyHint:
      'Activez la mise à l’échelle intelligente pour réduire les pixels ou choisissez une cible légèrement plus élevée.',
  },
  de: {
    emptyFile: 'Diese Datei ist leer (0 Bytes) und kann nicht verarbeitet werden.',
    exceedsLimit: (sizeText) =>
      `Die Dateigröße (${sizeText}) überschreitet das Browser-Limit von 50 MB pro Bild.`,
    headerReadError:
      'Der Datei-Header konnte nicht gelesen werden. Die Datei ist eventuell beschädigt oder gesperrt.',
    heicError: 'HEIC / HEIF-Dateien werden von den meisten Desktop-Browsern nicht nativ dekodiert.',
    heicReason:
      'Exportieren Sie das Bild in iPhone/Mac Fotos als JPG oder PNG und komprimieren Sie es hier exakt nach KB.',
    animatedGifError: (name) =>
      `Animiertes GIF „${name}“ kann über Standard-Browser-Canvas nicht bildweise komprimiert werden.`,
    animatedGifReason:
      'Mehrseitige GIF-Animationen erfordern Server- oder WASM-Muxing. Statische GIFs und WebP werden unterstützt.',
    tiffError: 'TIFF-Dateien werden in Webbrowsern nicht nativ dekodiert.',
    tiffReason: 'Speichern oder exportieren Sie das TIFF vorab in Ihrem Bildbetrachter als PNG oder JPG.',
    unsupportedFile: (name) =>
      `Nicht unterstützte oder beschädigte Datei „${name}“. Laden Sie eine gültige JPG-, JPEG-, PNG-, WebP-, AVIF-, SVG-, BMP- oder statische GIF-Datei hoch.`,
    canvasUnavailable: 'Der Canvas-2D-Kontext ist in diesem Browser nicht verfügbar.',
    sampleCreateFailed: 'Beispiel-JPEG konnte nicht erzeugt werden.',
    cancelled: 'Komprimierung abgebrochen.',
    workerFailed: 'Komprimierung im Worker fehlgeschlagen.',
    workerExecFailed: 'Ausführung im Worker fehlgeschlagen.',
    dimensionsReadFailed: 'Bildabmessungen konnten nicht gelesen werden.',
    decodeFailed: 'Bild konnte im Browser nicht dekodiert werden.',
    encodeFailed: (mime) => `Der Browser konnte ${mime} nicht kodieren.`,
    offscreenUnavailable: 'OffscreenCanvas-2D-Kontext nicht verfügbar.',
    canvas2dUnavailable: 'HTMLCanvasElement-2D-Kontext nicht verfügbar.',
    bmpOrGifFallback: (kind) =>
      `${kind === 'BMP' ? 'BMP' : 'Statisches GIF'} wurde für native Browser-Komprimierung in WebP konvertiert.`,
    avifFallback:
      'Dieser Browser unterstützt noch kein natives AVIF-Encoding; stattdessen als schlankes WebP gespeichert.',
    svgAlreadyCompact: (sizeText) =>
      `SVG-Vektorcode (${sizeText}) ist bereits kompakt; Original-XML blieb unverändert.`,
    svgOptimized:
      'SVG-XML optimiert (Kommentare, Editor-Metadaten und überflüssige Nachkommastellen entfernt) bei verlustfreier Skalierbarkeit.',
    svgTargetUnachievableHint:
      'SVG-Dateien enthalten Vektor-XML-Pfade; für winzige Pixel-Limits wählen Sie oben als Ausgabeformat WebP oder PNG.',
    zeroDims: 'Das Bild hat ungültige Abmessungen (0 Pixel).',
    exceedsMaxDims: (w, h, max) =>
      `Die Bildgröße (${w}×${h}) überschreitet das sichere Browser-Limit von ${max}px.`,
    alreadyCompactOriginal:
      'Die Originaldatei war für dieses Format bereits maximal kompakt und blieb unverändert.',
    optimizedForWeb: (ext) => `Für schnelles Web-Laden optimiert (${ext}, Metadaten entfernt).`,
    compressedAtQuality: (pct) => `Mit ${pct}% Qualitätseinstellung komprimiert.`,
    alreadyUnderTarget: (origText, targetText) =>
      `Die Originaldatei (${origText}) liegt bereits unter Ihrem Ziel von ${targetText}. Originalpixel blieben unverändert.`,
    targetAchievedScaled: (compText, targetText, origW, origH, outW, outH) =>
      `Ziel mit ${compText} erreicht (innerhalb von ${targetText}). Für hohe Schärfe von ${origW}×${origH} auf ${outW}×${outH} skaliert.`,
    targetAchievedPalette: (compText, outW, outH) =>
      `Ziel mit ${compText} durch verlustfreie PNG-Palettenoptimierung bei voller Auflösung (${outW}×${outH}) erreicht.`,
    targetAchievedFull: (compText, qualityDesc, outW, outH) =>
      `Ziel mit ${compText} (${qualityDesc}) bei voller Auflösung ${outW}×${outH} erreicht.`,
    qualityPercentDesc: (pct) => `${pct}% Qualität`,
    losslessPngDesc: 'verlustfreies PNG',
    approxAchieved: (compText, targetText) =>
      `Annähernd erreicht bei ${compText} (Ziel war ${targetText}). Hier gestoppt, um sichtbare Artefakte zu vermeiden.`,
    approxScaledHint:
      'Wenn die Datei zwingend kleiner sein muss, wählen Sie WebP als Ausgabeformat.',
    approxDefaultHint:
      'Aktivieren Sie die intelligente Skalierung oder wechseln Sie zu WebP, um sicher unter dem Ziel zu bleiben.',
    unachievable: (compText, targetText) =>
      `Minimal erreichbare Größe bei akzeptabler Qualität beträgt ${compText} (oberhalb von ${targetText}).`,
    unachievablePngHint:
      'PNG speichert verlustfrei jedes Pixeldetail. Wechseln Sie auf WebP/JPG oder aktivieren Sie die intelligente Skalierung.',
    unachievableLossyHint:
      'Aktivieren Sie die intelligente Skalierung oder wählen Sie eine etwas größere Zielgröße.',
  },
  ja: {
    emptyFile: 'このファイルは空（0バイト）のため処理できません。',
    exceedsLimit: (sizeText) =>
      `ファイルサイズ（${sizeText}）がブラウザの上限（50 MB）を超えています。`,
    headerReadError: 'ファイルヘッダーを読み取れませんでした。破損またはロックされている可能性があります。',
    heicError: 'HEIC / HEIF形式は多くのPCブラウザで直接デコードできません。',
    heicReason: 'iPhone・Macの写真アプリからJPGまたはPNGで書き出してから、正確なKB指定で圧縮してください。',
    animatedGifError: (name) =>
      `アニメーションGIF「${name}」はブラウザ標準のCanvasではフレーム圧縮できません。`,
    animatedGifReason:
      '複数フレームのGIFはサーバーまたはWASM処理が必要です。静止GIFおよびWebPはそのまま対応しています。',
    tiffError: 'TIFFファイルはWebブラウザでネイティブに読み込めません。',
    tiffReason: '画像ビューアなどで一度PNGまたはJPGとして書き出してからご利用ください。',
    unsupportedFile: (name) =>
      `未対応または破損したファイル「${name}」です。有効なJPG、JPEG、PNG、WebP、AVIF、SVG、BMP、または静止GIFを選択してください。`,
    canvasUnavailable: 'このブラウザではCanvas 2Dコンテキストを利用できません。',
    sampleCreateFailed: 'サンプルJPEGの生成に失敗しました。',
    cancelled: '圧縮をキャンセルしました。',
    workerFailed: 'Workerでの圧縮に失敗しました。',
    workerExecFailed: 'Workerの実行に失敗しました。',
    dimensionsReadFailed: '画像の解像度を読み取れませんでした。',
    decodeFailed: 'ブラウザで画像をデコードできませんでした。',
    encodeFailed: (mime) => `ブラウザが ${mime} へのエンコードに失敗しました。`,
    offscreenUnavailable: 'OffscreenCanvas 2Dコンテキストを利用できません。',
    canvas2dUnavailable: 'HTMLCanvasElement 2Dコンテキストを利用できません。',
    bmpOrGifFallback: (kind) =>
      `${kind === 'BMP' ? 'BMP' : '静止GIF'}はブラウザ圧縮のため軽量なWebP形式に変換されました。`,
    avifFallback: 'お使いのブラウザはネイティブAVIF書き出しに未対応のため、軽量なWebPで出力しました。',
    svgAlreadyCompact: (sizeText) =>
      `SVGベクターコード（${sizeText}）はすでに最適化されているため、元のXMLを保持しました。`,
    svgOptimized:
      '無限スケーリングを保ったままSVG XML（コメント・エディタ情報・冗長な小数精度）を最適化しました。',
    svgTargetUnachievableHint:
      'SVGはベクターXML命令で構成されています。極小容量を目指す場合は上の出力形式をWebPまたはPNGに変更してください。',
    zeroDims: '画像の縦横サイズが無効（0px）です。',
    exceedsMaxDims: (w, h, max) =>
      `画像サイズ（${w}×${h}）がブラウザ安全上限の ${max}px を超えています。`,
    alreadyCompactOriginal:
      '元のファイルがこの形式で最小限に近いため、容量増加を防ぐために元のまま返却しました。',
    optimizedForWeb: (ext) => `高速Web配信向けに最適化しました（${ext}・メタデータ削除済み）。`,
    compressedAtQuality: (pct) => `画質 ${pct}% で圧縮しました。`,
    alreadyUnderTarget: (origText, targetText) =>
      `元ファイル（${origText}）はすでに目標（${targetText}）以下のため、画質劣化なしでそのまま保持しました。`,
    targetAchievedScaled: (compText, targetText, origW, origH, outW, outH) =>
      `${compText} で目標達成（${targetText}以内）。鮮明さを保つため ${origW}×${origH} から ${outW}×${outH} に縮小しました。`,
    targetAchievedPalette: (compText, outW, outH) =>
      `フル解像度 ${outW}×${outH} のまま、可逆PNGパレット最適化で ${compText} を達成しました。`,
    targetAchievedFull: (compText, qualityDesc, outW, outH) =>
      `フル解像度 ${outW}×${outH}・${qualityDesc}で目標サイズ ${compText} を達成しました。`,
    qualityPercentDesc: (pct) => `画質 ${pct}%`,
    losslessPngDesc: '可逆PNG',
    approxAchieved: (compText, targetText) =>
      `目標（${targetText}）に近い ${compText} で停止しました（極端なブロックノイズを防ぐため）。`,
    approxScaledHint: 'さらに容量を減らすには出力形式をWebPに変更してください。',
    approxDefaultHint: '確実に目標以下に収めるにはスマート解像度調整を有効にするかWebPに変更してください。',
    unachievable: (compText, targetText) =>
      `画質を保てる最小サイズは ${compText} であり、目標 ${targetText} を上回っています。`,
    unachievablePngHint:
      'PNGは可逆形式のため容量が大きくなります。出力形式をWebPまたはJPGに変更するかスマート解像度調整を有効にしてください。',
    unachievableLossyHint:
      'スマート解像度調整を有効にしてピクセル数を下げるか、目標サイズを少し大きくしてください。',
  },
  'zh-cn': {
    emptyFile: '该文件为空（0 字节），无法处理。',
    exceedsLimit: (sizeText) =>
      `文件大小（${sizeText}）超出了浏览器单张图片 50 MB 的安全上限。`,
    headerReadError: '无法读取文件头，文件可能已损坏或被锁定。',
    heicError: '多数桌面浏览器无法原生解码 HEIC / HEIF 文件。',
    heicReason: '请先在 iPhone 或 Mac 照片应用中导出为 JPG/PNG，再在此精确压缩到指定 KB。',
    animatedGifError: (name) => `标准浏览器 Canvas 无法对动态 GIF“${name}”逐帧压缩。`,
    animatedGifReason: '多帧 GIF 动画需要服务端或 WASM 编码；静态 GIF 与静态 WebP 可正常压缩。',
    tiffError: '网页浏览器不支持原生解码 TIFF 文件。',
    tiffReason: '请先在看图软件中将 TIFF 另存为 PNG 或 JPG。',
    unsupportedFile: (name) =>
      `不支持或已损坏的文件“${name}”。请上传有效的 JPG、JPEG、PNG、WebP、AVIF、SVG、BMP 或静态 GIF 图片。`,
    canvasUnavailable: '当前浏览器不支持 Canvas 2D 上下文。',
    sampleCreateFailed: '生成示例 JPEG 图片失败。',
    cancelled: '已取消压缩。',
    workerFailed: '后台 Worker 压缩失败。',
    workerExecFailed: 'Worker 执行出错。',
    dimensionsReadFailed: '无法读取图片像素尺寸。',
    decodeFailed: '浏览器无法解码该图片。',
    encodeFailed: (mime) => `浏览器无法编码为 ${mime}。`,
    offscreenUnavailable: 'OffscreenCanvas 2D 上下文不可用。',
    canvas2dUnavailable: 'HTMLCanvasElement 2D 上下文不可用。',
    bmpOrGifFallback: (kind) =>
      `${kind === 'BMP' ? 'BMP' : '静态 GIF'} 已转换为轻量 WebP 格式以便浏览器原生压缩。`,
    avifFallback: '当前浏览器尚不支持原生 AVIF 编码，已自动转为轻量 WebP 输出。',
    svgAlreadyCompact: (sizeText) =>
      `SVG 矢量代码（${sizeText}）已足够精简，原样保留 XML 未做修改。`,
    svgOptimized: '已精简 SVG XML 矢量代码（清理注释、编辑器元数据和冗余小数），无损保留矢量缩放。',
    svgTargetUnachievableHint:
      'SVG 为矢量 XML 指令；如需压缩至极小体积或转为位图，请在上方将输出格式设为 WebP 或 PNG。',
    zeroDims: '图片宽高尺寸无效（为 0）。',
    exceedsMaxDims: (w, h, max) =>
      `图片尺寸（${w}×${h}）超出浏览器安全限制 ${max}px。`,
    alreadyCompactOriginal: '原文件在该格式下已足够紧凑，已原样保留以防文件反向变大。',
    optimizedForWeb: (ext) => `已针对网页高速加载优化（${ext}，已清除元数据）。`,
    compressedAtQuality: (pct) => `已按 ${pct}% 画质完成压缩。`,
    alreadyUnderTarget: (origText, targetText) =>
      `原图（${origText}）已低于您设定的 ${targetText} 目标，原图画质未受任何改动。`,
    targetAchievedScaled: (compText, targetText, origW, origH, outW, outH) =>
      `已压缩至 ${compText}（符合 ${targetText} 要求）。为保证边缘清晰度，尺寸已从 ${origW}×${origH} 缩放为 ${outW}×${outH}。`,
    targetAchievedPalette: (compText, outW, outH) =>
      `已通过无损 PNG 调色板优化在原始 ${outW}×${outH} 分辨率下达到 ${compText}。`,
    targetAchievedFull: (compText, qualityDesc, outW, outH) =>
      `已在原始 ${outW}×${outH} 分辨率下压缩至 ${compText}（${qualityDesc}）。`,
    qualityPercentDesc: (pct) => `${pct}% 画质`,
    losslessPngDesc: '无损 PNG',
    approxAchieved: (compText, targetText) =>
      `已接近目标至 ${compText}（设定为 ${targetText}）。已在此停止以避免严重压缩失真。`,
    approxScaledHint: '若必须获得更小体积，请转为 WebP 或适当放宽大小限制。',
    approxDefaultHint: '开启“智能分辨率缩放”或将输出格式切为 WebP，即可严格低于目标体积。',
    unachievable: (compText, targetText) =>
      `在可接受画质下可达到的最小体积为 ${compText}，仍高于 ${targetText}。`,
    unachievablePngHint:
      'PNG 为无损编码，体积较大。请切换输出格式为 WebP 或 JPG，或启用智能分辨率缩放。',
    unachievableLossyHint: '请启用“智能分辨率缩放”以降低像素宽高，或适当提高目标文件大小。',
  },
  hi: {
    emptyFile: 'यह फ़ाइल खाली है (0 बाइट्स) और प्रोसेस नहीं की जा सकती।',
    exceedsLimit: (sizeText) =>
      `फ़ाइल का साइज (${sizeText}) प्रति इमेज 50 MB की ब्राउज़र सुरक्षा सीमा से अधिक है।`,
    headerReadError: 'फ़ाइल हेडर पढ़ा नहीं जा सका। फ़ाइल खराब या लॉक हो सकती है।',
    heicError: 'अधिकांश डेस्कटॉप ब्राउज़र HEIC / HEIF फ़ाइलों को सीधे डिकोड नहीं कर सकते।',
    heicReason: 'iPhone/Mac Photos से JPG या PNG के रूप में एक्सपोर्ट करें, फिर यहाँ सटीक KB नियंत्रण से कंप्रेस करें।',
    animatedGifError: (name) =>
      `एनिमेटेड GIF "${name}" को मानक ब्राउज़र Canvas से फ्रेम-कंप्रेस नहीं किया जा सकता।`,
    animatedGifReason:
      'मल्टी-फ्रेम GIF के लिए सर्वर या WASM प्रोसेसिंग चाहिए। स्टैटिक GIF और WebP समर्थित हैं।',
    tiffError: 'वेब ब्राउज़र TIFF फ़ाइलों को नेटिव रूप से डिकोड नहीं करते।',
    tiffReason: 'कृपया पहले अपने इमेज व्यूअर में TIFF को PNG या JPG के रूप में सेव करें।',
    unsupportedFile: (name) =>
      `असमर्थित या खराब फ़ाइल "${name}"। कृपया मान्य JPG, JPEG, PNG, WebP, AVIF, SVG, BMP या स्टैटिक GIF अपलोड करें।`,
    canvasUnavailable: 'इस ब्राउज़र में Canvas 2D उपलब्ध नहीं है।',
    sampleCreateFailed: 'सैंपल JPEG बनाने में विफल।',
    cancelled: 'कम्प्रेशन रद्द किया गया।',
    workerFailed: 'Worker में कम्प्रेशन विफल रहा।',
    workerExecFailed: 'Worker निष्पादन विफल रहा।',
    dimensionsReadFailed: 'इमेज के पिक्सल आयाम पढ़े नहीं जा सके।',
    decodeFailed: 'ब्राउज़र में इमेज डिकोड नहीं हो सकी।',
    encodeFailed: (mime) => `ब्राउज़र ${mime} को एनकोड नहीं कर सका।`,
    offscreenUnavailable: 'OffscreenCanvas 2D उपलब्ध नहीं है।',
    canvas2dUnavailable: 'HTMLCanvasElement 2D उपलब्ध नहीं है।',
    bmpOrGifFallback: (kind) =>
      `नेटिव ब्राउज़र कम्प्रेशन के लिए ${kind === 'BMP' ? 'BMP' : 'स्टैटिक GIF'} को WebP में बदला गया।`,
    avifFallback: 'यह ब्राउज़र अभी नेटिव AVIF एनकोडिंग सपोर्ट नहीं करता; हल्के WebP में सेव किया गया।',
    svgAlreadyCompact: (sizeText) =>
      `SVG वेक्टर कोड (${sizeText}) पहले से ही छोटा है; मूल XML ज्यों का त्यों रखा गया।`,
    svgOptimized:
      'असीमित वेक्टर स्पष्टता रखते हुए SVG XML (कमेंट्स, एडिटर मेटाडेटा और अतिरिक्त दशमलव) को ऑप्टिमाइज़ किया गया।',
    svgTargetUnachievableHint:
      'SVG वेक्टर निर्देश होते हैं; बहुत छोटे KB साइज के लिए ऊपर Output Format को WebP या PNG चुनें।',
    zeroDims: 'इमेज के आयाम शून्य हैं, जो अमान्य हैं।',
    exceedsMaxDims: (w, h, max) =>
      `इमेज डाइमेंशन (${w}×${h}) सुरक्षित ब्राउज़र सीमा ${max}px से अधिक हैं।`,
    alreadyCompactOriginal:
      'मूल फ़ाइल पहले से अधिकतम संपीड़ित थी; साइज बढ़ने से रोकने के लिए बिना बदलाव के रखी गई।',
    optimizedForWeb: (ext) => `तेज़ वेब लोडिंग के लिए ऑप्टिमाइज़ किया गया (${ext}, मेटाडेटा हटाया गया)।`,
    compressedAtQuality: (pct) => `${pct}% क्वालिटी सेटिंग पर कंप्रेस किया गया।`,
    alreadyUnderTarget: (origText, targetText) =>
      `मूल फ़ाइल (${origText}) पहले से ही आपके ${targetText} लक्ष्य से कम है। पिक्सल ज्यों के त्यों रखे गए।`,
    targetAchievedScaled: (compText, targetText, origW, origH, outW, outH) =>
      `${compText} पर लक्ष्य प्राप्त (${targetText} के अंदर)। स्पष्टता के लिए आयाम ${origW}×${origH} से ${outW}×${outH} किए गए।`,
    targetAchievedPalette: (compText, outW, outH) =>
      `पूर्ण ${outW}×${outH} रेज़ोल्यूशन पर लॉसलेस PNG पैलेट ऑप्टिमाइज़ेशन से ${compText} प्राप्त।`,
    targetAchievedFull: (compText, qualityDesc, outW, outH) =>
      `पूर्ण ${outW}×${outH} आयाम पर ${compText} (${qualityDesc}) प्राप्त हुआ।`,
    qualityPercentDesc: (pct) => `${pct}% क्वालिटी`,
    losslessPngDesc: 'लॉसलेस PNG',
    approxAchieved: (compText, targetText) =>
      `लगभग ${compText} पर पहुँचा (लक्ष्य ${targetText} था)। अधिक धुंधलेपन से बचने के लिए यहीं रोका गया।`,
    approxScaledHint: 'यदि सख्ती से छोटी फ़ाइल चाहिए, तो WebP में बदलें।',
    approxDefaultHint:
      'लक्ष्य से नीचे जाने के लिए स्मार्ट डाइमेंशन स्केलिंग चालू करें या आउटपुट फॉर्मेट WebP चुनें।',
    unachievable: (compText, targetText) =>
      `स्वीकार्य क्वालिटी पर न्यूनतम संभव साइज ${compText} है, जो ${targetText} से ऊपर है।`,
    unachievablePngHint:
      'PNG लॉसलेस है और पूरा विवरण रखता है। आउटपुट फॉर्मेट WebP या JPG चुनें, या स्मार्ट स्केलिंग चालू करें।',
    unachievableLossyHint:
      'पिक्सल घटाने के लिए स्मार्ट डाइमेंशन स्केलिंग चालू करें या थोड़ा बड़ा लक्ष्य साइज चुनें।',
  },
  ar: {
    emptyFile: 'هذا الملف فارغ (0 بايت) ولا يمكن معالجته.',
    exceedsLimit: (sizeText) =>
      `حجم الملف (${sizeText}) يتجاوز الحد الآمن للمتصفح البالغ 50 ميجابايت لكل صورة.`,
    headerReadError: 'تعذر قراءة ترويسة الملف. قد يكون الملف تالفًا أو مقفلًا.',
    heicError: 'ملفات HEIC / HEIF غير مدعومة لفك التشفير مباشرة في معظم متصفحات سطح المكتب.',
    heicReason: 'صدّرها من صور iPhone/Mac بصيغة JPG أو PNG ثم اضغطها هنا بتحكم دقيق بالكيلوبايت.',
    animatedGifError: (name) =>
      `صورة GIF المتحركة "${name}" لا يمكن ضغط إطاراتها عبر لوحة Canvas القياسية.`,
    animatedGifReason:
      'ملفات GIF متعددة الإطارات تتطلب معالجة WASM أو خادم. ملفات GIF الثابتة وWebP مدعومة بالكامل.',
    tiffError: 'ملفات TIFF غير قابلة لفك التشفير تلقائيًا داخل متصفحات الويب.',
    tiffReason: 'احفظ صورة TIFF بصيغة PNG أو JPG أولًا من عارض الصور لديك.',
    unsupportedFile: (name) =>
      `ملف غير مدعوم أو تالف "${name}". يُرجى رفع JPG أو JPEG أو PNG أو WebP أو AVIF أو SVG أو BMP أو GIF ثابت صالح.`,
    canvasUnavailable: 'سياق Canvas 2D غير متوفر في هذا المتصفح.',
    sampleCreateFailed: 'تعذر إنشاء صورة JPEG التجريبية.',
    cancelled: 'تم إلغاء الضغط.',
    workerFailed: 'فشل الضغط داخل العامل الخلفي (Worker).',
    workerExecFailed: 'فشل تنفيذ العامل الخلفي.',
    dimensionsReadFailed: 'تعذر قراءة أبعاد الصورة.',
    decodeFailed: 'تعذر فك تشفير الصورة داخل المتصفح.',
    encodeFailed: (mime) => `فشل المتصفح في ترميز ${mime}.`,
    offscreenUnavailable: 'سياق OffscreenCanvas 2D غير متوفر.',
    canvas2dUnavailable: 'سياق HTMLCanvasElement 2D غير متوفر.',
    bmpOrGifFallback: (kind) =>
      `تم تحويل ${kind === 'BMP' ? 'BMP' : 'GIF الثابت'} إلى WebP لتحقيق ضغط أصلي داخل المتصفح.`,
    avifFallback:
      'هذا المتصفح لا يدعم ترميز AVIF الأصلي بعد؛ تم الترميز بصيغة WebP خفيفة.',
    svgAlreadyCompact: (sizeText) =>
      `شيفرة SVG المتجهة (${sizeText}) مضغوطة مسبقًا؛ تم الإبقاء على XML الأصلي كما هو.`,
    svgOptimized:
      'تم تحسين شيفرة SVG XML (إزالة التعليقات وبيانات المحرر والكسور الزائدة) مع حفظ الدقة المتجهة اللامحدودة.',
    svgTargetUnachievableHint:
      'ملفات SVG هي تعليمات متجهة XML؛ للوصول لأحجام صغيرة جدًا أو التحويل إلى WebP/PNG غيّر صيغة الإخراج أعلاه.',
    zeroDims: 'أبعاد الصورة غير صالحة (صفر بكسل).',
    exceedsMaxDims: (w, h, max) =>
      `أبعاد الصورة (${w}×${h}) تتجاوز الحد الآمن للمتصفح (${max} بكسل).`,
    alreadyCompactOriginal:
      'الملف الأصلي مضغوط بأقصى درجة ممكنة لهذه الصيغة؛ أُعيد دون تغيير لمنع زيادة الحجم.',
    optimizedForWeb: (ext) => `محسّنة للتحميل السريع على الويب (${ext}، مع إزالة البيانات الوصفية).`,
    compressedAtQuality: (pct) => `تم الضغط بنسبة جودة ${pct}%.`,
    alreadyUnderTarget: (origText, targetText) =>
      `الملف الأصلي (${origText}) أصغر بالفعل من هدفك (${targetText}). تم حفظ البكسلات الأصلية دون تعديل.`,
    targetAchievedScaled: (compText, targetText, origW, origH, outW, outH) =>
      `تم تحقيق الهدف بحجم ${compText} (ضمن ${targetText}). تم تغيير الأبعاد من ${origW}×${origH} إلى ${outW}×${outH} للحفاظ على الحدة.`,
    targetAchievedPalette: (compText, outW, outH) =>
      `تم تحقيق الهدف بحجم ${compText} عبر تحسين لوحة ألوان PNG دون فقدان بالدقة الكاملة ${outW}×${outH}.`,
    targetAchievedFull: (compText, qualityDesc, outW, outH) =>
      `تم تحقيق الهدف بحجم ${compText} (${qualityDesc}) بالأبعاد الكاملة ${outW}×${outH}.`,
    qualityPercentDesc: (pct) => `جودة ${pct}%`,
    losslessPngDesc: 'PNG غير مفقود',
    approxAchieved: (compText, targetText) =>
      `تم الاقتراب عند ${compText} (الهدف ${targetText}). تم التوقف هنا لتفادي تشوّهات الضغط الحادة.`,
    approxScaledHint: 'إذا كنت بحاجة لحجم أصغر حصرًا، حوّل الصيغة إلى WebP.',
    approxDefaultHint:
      'فعّل التحجيم الذكي للأبعاد أو بدّل صيغة الإخراج إلى WebP للنزول دون الحد المطلوب.',
    unachievable: (compText, targetText) =>
      `أصغر حجم ممكن بجودة بصرية مقبولة هو ${compText}، ويبقى أعلى من ${targetText}.`,
    unachievablePngHint:
      'صيغة PNG غير مفقودة وتحتفظ بكل التفاصيل. بدّل الصيغة إلى WebP أو JPG، أو فعّل التحجيم الذكي للأبعاد.',
    unachievableLossyHint:
      'فعّل التحجيم الذكي للأبعاد لتقليل البكسلات أو اختر حجمًا مستهدفًا أكبر قليلًا.',
  },
  id: {
    emptyFile: 'File ini kosong (0 byte) dan tidak dapat diproses.',
    exceedsLimit: (sizeText) =>
      `Ukuran file (${sizeText}) melebihi batas aman browser 50 MB per gambar.`,
    headerReadError: 'Tidak dapat membaca header file. File mungkin rusak atau terkunci.',
    heicError: 'File HEIC / HEIF belum dapat didekode secara bawaan di sebagian besar browser desktop.',
    heicReason:
      'Ekspor dari Foto iPhone/Mac sebagai JPG atau PNG, lalu kompres di sini dengan kontrol KB yang tepat.',
    animatedGifError: (name) =>
      `GIF animasi "${name}" tidak dapat dikompres per frame melalui Canvas browser standar.`,
    animatedGifReason:
      'Animasi GIF multi-frame membutuhkan prosesor server atau WASM. GIF statis dan WebP didukung.',
    tiffError: 'File TIFF tidak dapat didekode langsung di browser web desktop.',
    tiffReason: 'Simpan atau ekspor TIFF terlebih dahulu sebagai PNG atau JPG di penampil gambar Anda.',
    unsupportedFile: (name) =>
      `File tidak didukung atau rusak "${name}". Unggah gambar JPG, JPEG, PNG, WebP, AVIF, SVG, BMP, atau GIF statis yang valid.`,
    canvasUnavailable: 'Konteks Canvas 2D tidak tersedia di browser ini.',
    sampleCreateFailed: 'Gagal membuat gambar contoh JPEG.',
    cancelled: 'Kompresi dibatalkan.',
    workerFailed: 'Kompresi di Worker gagal.',
    workerExecFailed: 'Eksekusi Worker gagal.',
    dimensionsReadFailed: 'Tidak dapat membaca dimensi gambar.',
    decodeFailed: 'Gagal mendekode gambar di browser.',
    encodeFailed: (mime) => `Browser gagal mengenkode ${mime}.`,
    offscreenUnavailable: 'Konteks OffscreenCanvas 2D tidak tersedia.',
    canvas2dUnavailable: 'Konteks HTMLCanvasElement 2D tidak tersedia.',
    bmpOrGifFallback: (kind) =>
      `${kind === 'BMP' ? 'BMP' : 'GIF statis'} dikonversi ke WebP agar bisa dikompres secara bawaan di browser.`,
    avifFallback:
      'Browser ini belum mendukung encoding AVIF bawaan; disimpan sebagai WebP ringan.',
    svgAlreadyCompact: (sizeText) =>
      `Kode vektor SVG (${sizeText}) sudah ringkas; XML asli tetap dipertahankan.`,
    svgOptimized:
      'Markup vektor XML SVG dioptimalkan (komentar, metadata editor, dan desimal berlebih dihapus) dengan ketajaman vektor utuh.',
    svgTargetUnachievableHint:
      'File SVG berisi instruksi vektor XML; untuk target KB super kecil atau konversi ke WebP/PNG, ubah Format Output di atas.',
    zeroDims: 'Gambar memiliki dimensi nol yang tidak valid.',
    exceedsMaxDims: (w, h, max) =>
      `Dimensi gambar (${w}×${h}) melebihi batas aman browser ${max}px.`,
    alreadyCompactOriginal:
      'File asli sudah paling ringkas untuk format ini; dipertahankan apa adanya agar ukuran tidak membengkak.',
    optimizedForWeb: (ext) => `Dioptimalkan untuk muat web cepat (${ext}, metadata dihapus).`,
    compressedAtQuality: (pct) => `Dikompres pada tingkat kualitas ${pct}%.`,
    alreadyUnderTarget: (origText, targetText) =>
      `File asli (${origText}) sudah di bawah target ${targetText} Anda. Piksel asli dipertahankan utuh.`,
    targetAchievedScaled: (compText, targetText, origW, origH, outW, outH) =>
      `Target tercapai di ${compText} (dalam batas ${targetText}). Dimensi diskalakan dari ${origW}×${origH} ke ${outW}×${outH} agar tetap tajam.`,
    targetAchievedPalette: (compText, outW, outH) =>
      `Target tercapai di ${compText} memakai optimasi palet PNG lossless pada resolusi penuh ${outW}×${outH}.`,
    targetAchievedFull: (compText, qualityDesc, outW, outH) =>
      `Target tercapai di ${compText} (${qualityDesc}) pada dimensi penuh ${outW}×${outH}.`,
    qualityPercentDesc: (pct) => `kualitas ${pct}%`,
    losslessPngDesc: 'PNG lossless',
    approxAchieved: (compText, targetText) =>
      `Mendekati target di ${compText} (target ${targetText}). Dihentikan di sini untuk mencegah artefak parah.`,
    approxScaledHint: 'Jika wajib lebih kecil lagi, konversi ke WebP.',
    approxDefaultHint:
      'Aktifkan Penskalaan Dimensi Cerdas atau ubah format output ke WebP agar benar-benar di bawah target.',
    unachievable: (compText, targetText) =>
      `Ukuran terkecil dengan kualitas visual layak adalah ${compText}, masih di atas ${targetText}.`,
    unachievablePngHint:
      'PNG bersifat lossless dan menyimpan detail penuh. Ganti Format Output ke WebP atau JPG, atau aktifkan Penskalaan Dimensi Cerdas.',
    unachievableLossyHint:
      'Aktifkan Penskalaan Dimensi Cerdas untuk mengecilkan resolusi piksel, atau pilih target ukuran sedikit lebih besar.',
  },
};

export function getCompressionMessages(locale: LocaleCode = 'en'): CompressionMessages {
  return MESSAGES[locale] ?? MESSAGES.en;
}
