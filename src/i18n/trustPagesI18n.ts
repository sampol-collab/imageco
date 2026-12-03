import type { LocaleCode } from './locales';

export interface TrustPagesLocaleCopy {
  homeLabel: string;
  about: {
    breadcrumb: string;
    title: string;
    description: string;
    h1: string;
    intro: string;
    whyHeading: string;
    whyP1: string;
    whyP2: string;
    principles: Array<{ label: string; body: string }>;
    archHeading: string;
    archP1: string;
    archP2: string;
    transparencyHeading: string;
    transparencyP1: string;
    links: {
      compressor: string;
      guides: string;
      benchmarks: string;
      privacy: string;
      contact: string;
    };
  };
  contact: {
    breadcrumb: string;
    title: string;
    description: string;
    h1: string;
    introPrefix: string;
    introSuffix: string;
    sectionHeading: string;
    sectionLead: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: {
      bug: string;
      feature: string;
      privacy: string;
      general: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    clientNotePrefix: string;
    errorInvalid: string;
    successPrefix: string;
  };
  privacy: {
    breadcrumb: string;
    title: string;
    description: string;
    h1: string;
    effectiveDate: string;
    s1Title: string;
    s1Body: string;
    s2Title: string;
    s2BodyPrefix: string;
    s2BodySuffix: string;
    s3Title: string;
    s3Body: string;
    s4Title: string;
    s4P1: string;
    s4P2Prefix: string;
    adSettingsLabel: string;
    s4P2Middle: string;
    naiLabel: string;
    s4P2Suffix: string;
    s5Title: string;
    s5Body: string;
  };
  terms: {
    breadcrumb: string;
    title: string;
    description: string;
    h1: string;
    effectiveDate: string;
    sections: Array<{ heading: string; body: string }>;
  };
  disclaimer: {
    breadcrumb: string;
    title: string;
    description: string;
    h1: string;
    effectiveDate: string;
    sections: Array<{ heading: string; body: string }>;
  };
}

export const TRUST_PAGES_I18N: Record<LocaleCode, TrustPagesLocaleCopy> = {
  en: {
    homeLabel: 'Home',
    about: {
      breadcrumb: 'About',
      title: 'About ImageCompressPlus — Browser-First Image Compression',
      description:
        'Learn about ImageCompressPlus, our mission to make target-size image compression fast, transparent, and 100% browser-based without server uploads.',
      h1: 'About ImageCompressPlus',
      intro:
        'ImageCompressPlus was built to solve a practical everyday problem: compressing images to specific KB or MB limits cleanly, honestly, and privately inside your own web browser.',
      whyHeading: 'Why We Built a Specialist Tool',
      whyP1:
        'Most online utilities ask users to guess an arbitrary quality slider or upload personal photos, passport scans, and business assets to remote servers just to hit a 50KB or 100KB form requirement.',
      whyP2: 'We designed ImageCompressPlus around three core engineering principles:',
      principles: [
        {
          label: 'Target-Size Accuracy:',
          body: 'Instead of guessing quality once, our iterative compression engine searches for the highest visual clarity that fits your KB/MB limit.',
        },
        {
          label: 'Architectural Privacy:',
          body: 'Every pixel operation runs locally through browser APIs (HTML5 Canvas, OffscreenCanvas, and Web Workers). No backend server ever receives your images.',
        },
        {
          label: 'Technical Honesty:',
          body: 'When a target size cannot be reached without severe quality loss or format conversion (such as squeezing a 4K PNG into 10KB), we explain why clearly instead of silently distorting or converting your file.',
        },
      ],
      archHeading: 'Supported Formats & Browser Architecture',
      archP1:
        'ImageCompressPlus supports JPG/JPEG, PNG (including optional color palette optimization), WebP, AVIF (in compatible browsers with WebP fallback), local SVG XML minification, BMP conversion, and static single-frame GIF conversion. Magic-byte signature checks validate files locally before decoding, and multi-image batches execute inside background Web Workers so browser tabs remain responsive.',
      archP2:
        'All size benchmarks, quality percentage guidelines, and ratio calculations published in our documentation are verified against real encoder test runs and browser Canvas outputs, and every tool view reports honest attainment status so users know immediately whether a target size was reached cleanly or required resolution scaling.',
      transparencyHeading: 'Independent Operation & Direct Support',
      transparencyP1:
        'ImageCompressPlus is maintained as an independent, browser-first web utility with zero user accounts, zero file-processing servers, and no fabricated corporate offices or editorial personas. For bug reports, accessibility feedback, or legal questions, contact us directly at support@imagecompressplus.com.',
      links: {
        compressor: 'Open Compressor →',
        guides: 'Read Optimization Guides →',
        benchmarks: 'Compression Benchmarks →',
        privacy: 'Read Privacy Policy →',
        contact: 'Contact Us →',
      },
    },
    contact: {
      breadcrumb: 'Contact',
      title: 'Contact ImageCompressPlus — Support & Feedback',
      description:
        'Get in touch with ImageCompressPlus regarding browser compatibility, encoding bug reports, accessibility feedback, or general inquiries via email.',
      h1: 'Contact Us',
      introPrefix:
        'Have feedback, spotted a browser-specific encoding issue, or want to suggest a guide? Send us a message below or reach us directly at',
      introSuffix: '.',
      sectionHeading: 'Send a Direct Inquiry',
      sectionLead:
        'Include your browser name, image format, and target KB/MB setting when reporting an encoding issue. Never attach private documents or photos.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Alex Morgan',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'Topic',
      topics: {
        bug: 'Bug Report / Browser Compatibility',
        feature: 'Feature Request',
        privacy: 'Privacy / Legal Inquiry',
        general: 'General Feedback',
      },
      messageLabel: 'Message',
      messagePlaceholder:
        'Describe your question or browser environment (never attach private images here).',
      submitLabel: 'Prepare Email Message',
      clientNotePrefix:
        'Because ImageCompressPlus operates without a backend server, submitting validates your message locally and opens your email client pre-addressed to',
      errorInvalid:
        'Please enter your name, a valid email address, and a message of at least 10 characters.',
      successPrefix: 'Message validated! Your mail app should open addressed to',
    },
    privacy: {
      breadcrumb: 'Privacy Policy',
      title: 'Privacy Policy — ImageCompressPlus',
      description:
        'Read how ImageCompressPlus processes images 100% locally in your browser with zero server uploads, along with cookie, analytics, and advertising disclosures.',
      h1: 'Privacy Policy',
      effectiveDate: 'Effective Date: December 1, 2026',
      s1Title: '1. Local Browser-Only Image Processing',
      s1Body:
        'ImageCompressPlus processes all selected images exclusively within your local web browser using client-side Web APIs (Canvas API, OffscreenCanvas, Web Workers, and File/Blob interfaces). We do not operate a backend file-processing server, and your image files, image contents, and filenames are never uploaded to, stored on, or transmitted to our servers.',
      s2Title: '2. Personal Data & Accounts',
      s2BodyPrefix:
        'You do not need to register or create an account to use ImageCompressPlus. If you contact us voluntarily via email (',
      s2BodySuffix: '), we use your email address solely to respond to your inquiry.',
      s3Title: '3. Analytics & Measurement',
      s3Body:
        'When consent-aware analytics is enabled, only aggregate non-personal tool usage events (such as file format category or whether compression succeeded) may be recorded. We never send image data, image previews, filenames, or personal metadata to analytics tools.',
      s4Title: '4. Advertising & Cookies (Google AdSense)',
      s4P1:
        'ImageCompressPlus may display advertisements served by Google AdSense once active. Third-party vendors, including Google, use cookies (such as the DoubleClick DART cookie) to serve ads based on a visitor’s prior visits to this website or other websites on the Internet.',
      s4P2Prefix:
        'Visitors in the EEA, UK, Switzerland, and applicable regions are presented with consent choices under Google Consent Mode before non-essential analytics or personalized ad cookies are activated. You may opt out of personalized advertising at any time via Google’s',
      adSettingsLabel: 'Ad Settings',
      s4P2Middle: 'or',
      naiLabel: 'Network Advertising Initiative Opt-Out',
      s4P2Suffix: '. We do not sell personal data under CCPA/CPRA or store uploaded user files.',
      s5Title: '5. External Hosting & Fonts',
      s5Body:
        'Static website assets and web fonts (Google Fonts) are fetched over standard HTTPS connections, which may log routine HTTP access information such as IP address and browser user-agent at the hosting or CDN infrastructure layer.',
    },
    terms: {
      breadcrumb: 'Terms of Use',
      title: 'Terms of Use — ImageCompressPlus',
      description:
        'Terms of use governing the free 100% browser-based image compression, resizing, batch ZIP tools, and technical guides provided on ImageCompressPlus.',
      h1: 'Terms of Use',
      effectiveDate: 'Effective Date: December 1, 2026',
      sections: [
        {
          heading: '1. Acceptance of Terms',
          body: 'By accessing or using ImageCompressPlus, you agree to these Terms of Use. If you do not agree, please discontinue using the site.',
        },
        {
          heading: '2. Permitted Use',
          body: 'ImageCompressPlus provides free browser-based image compression and resizing tools for personal, educational, and commercial workflows. You retain full ownership and copyright of any images you process in your browser.',
        },
        {
          heading: '3. No Guarantee of Specific Target Sizes',
          body: 'While our engine uses iterative quality optimization and optional scaling to approach requested file sizes, exact output byte sizes depend on image complexity, format encoding math, and browser implementation. Always inspect output previews before submitting files to third-party portals.',
        },
        {
          heading: '4. Service Availability',
          body: 'The tools and informational articles are provided "as is" without warranties of any kind. We reserve the right to update features, supported formats, or documentation at any time.',
        },
      ],
    },
    disclaimer: {
      breadcrumb: 'Disclaimer',
      title: 'Disclaimer — ImageCompressPlus',
      description:
        'Technical limitations, client-side browser processing disclosures, backup advice, and quality responsibility notices for ImageCompressPlus users.',
      h1: 'Disclaimer',
      effectiveDate: 'Effective Date: December 1, 2026',
      sections: [
        {
          heading: '1. Image Quality & Backups',
          body: 'Lossy compression (JPG and lossy WebP) and dimension resizing permanently discard pixel information. Always keep a backup of your original master files before overwriting or deleting originals.',
        },
        {
          heading: '2. Portal & Platform Requirements',
          body: 'Recommendations on target KB sizes and pixel dimensions for websites, e-commerce stores, or application portals are general guidelines. Always verify the current technical requirements of your destination platform before final submission.',
        },
        {
          heading: '3. Third-Party Trademarks',
          body: 'References to platforms or software ecosystems (such as WordPress, Shopify, WooCommerce, Windows, macOS, iPhone, or Android) are purely descriptive educational references. ImageCompressPlus is an independent utility and is not affiliated with or endorsed by those companies.',
        },
      ],
    },
  },
  es: {
    homeLabel: 'Inicio',
    about: {
      breadcrumb: 'Acerca de',
      title: 'Acerca de ImageCompressPlus — Compresión local en el navegador',
      description:
        'Conoce ImageCompressPlus, nuestra herramienta gratuita 100 % en el navegador para comprimir imágenes a un tamaño exacto en KB o MB sin subir archivos.',
      h1: 'Acerca de ImageCompressPlus',
      intro:
        'ImageCompressPlus nació para resolver un problema cotidiano: reducir imágenes a límites concretos en KB o MB de forma clara, honesta y privada dentro de tu propio navegador.',
      whyHeading: 'Por qué diseñamos una herramienta especializada',
      whyP1:
        'Muchas utilidades en línea obligan a adivinar un control de calidad o subir fotos personales, escaneos de pasaporte y archivos de trabajo a servidores externos para cumplir un límite de 50 KB o 100 KB.',
      whyP2: 'Construimos ImageCompressPlus sobre tres principios técnicos claros:',
      principles: [
        {
          label: 'Precisión por tamaño objetivo:',
          body: 'En lugar de aplicar una sola calidad fija, el motor busca iterativamente la mayor nitidez visual que cabe dentro de tu límite en KB o MB.',
        },
        {
          label: 'Privacidad por arquitectura:',
          body: 'Cada operación de píxeles se ejecuta localmente con APIs del navegador (HTML5 Canvas, OffscreenCanvas y Web Workers). Ningún servidor recibe tus imágenes.',
        },
        {
          label: 'Transparencia técnica:',
          body: 'Cuando una meta resulta imposible sin perder legibilidad o cambiar de formato (como reducir un PNG 4K a 10 KB), lo indicamos claramente en lugar de ocultar degradaciones.',
        },
      ],
      archHeading: 'Formatos compatibles y arquitectura',
      archP1:
        'ImageCompressPlus admite JPG/JPEG, PNG (con cuantización opcional de paleta), WebP, AVIF (con respaldo WebP según el navegador), minificación SVG local, conversión desde BMP y GIF estático de un fotograma. La validación por firma binaria se realiza en tu dispositivo y los lotes usan Web Workers.',
      archP2:
        'Las referencias de tamaño, rangos de calidad y pruebas comparativas publicadas en nuestras guías se verifican sobre salidas reales de codificación, mostrando siempre el estado exacto de cumplimiento del objetivo.',
      transparencyHeading: 'Operación independiente y contacto directo',
      transparencyP1:
        'ImageCompressPlus funciona como una utilidad web independiente sin cuentas de usuario, sin servidores de procesamiento de archivos y sin direcciones ni perfiles ficticios. Para soporte o avisos técnicos escríbenos a support@imagecompressplus.com.',
      links: {
        compressor: 'Abrir compresor →',
        guides: 'Leer guías técnicas →',
        benchmarks: 'Pruebas de compresión →',
        privacy: 'Leer Política de privacidad →',
        contact: 'Contactar →',
      },
    },
    contact: {
      breadcrumb: 'Contacto',
      title: 'Contacto — Soporte y comentarios | ImageCompressPlus',
      description:
        'Comunícate con ImageCompressPlus para reportar fallos de navegador, dudas de accesibilidad, consultas legales o sugerencias.',
      h1: 'Contacto',
      introPrefix:
        '¿Tienes sugerencias, detectaste un problema en un navegador concreto o necesitas ayuda? Envíanos un mensaje abajo o escribe directamente a',
      introSuffix: '.',
      sectionHeading: 'Enviar una consulta directa',
      sectionLead:
        'Indica tu navegador, el formato de imagen y el objetivo en KB o MB si reportas un problema técnico. No adjuntes documentos ni fotos personales.',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'María López',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@ejemplo.com',
      topicLabel: 'Tema',
      topics: {
        bug: 'Error técnico / Compatibilidad de navegador',
        feature: 'Sugerencia de función',
        privacy: 'Privacidad / Consulta legal',
        general: 'Comentario general',
      },
      messageLabel: 'Mensaje',
      messagePlaceholder:
        'Describe tu consulta o entorno de navegador (no incluyas datos privados).',
      submitLabel: 'Preparar correo electrónico',
      clientNotePrefix:
        'Como ImageCompressPlus no utiliza servidor de formularios, al enviar se validan los campos localmente y se abre tu cliente de correo dirigido a',
      errorInvalid:
        'Introduce tu nombre, un correo electrónico válido y un mensaje de al menos 10 caracteres.',
      successPrefix: '¡Mensaje validado! Debería abrirse tu aplicación de correo hacia',
    },
    privacy: {
      breadcrumb: 'Política de privacidad',
      title: 'Política de privacidad — ImageCompressPlus',
      description:
        'Cómo ImageCompressPlus procesa tus imágenes 100 % en tu navegador sin subir archivos, junto con información sobre cookies, analítica y publicidad.',
      h1: 'Política de privacidad',
      effectiveDate: 'Fecha de entrada en vigor: 1 de diciembre de 2026',
      s1Title: '1. Procesamiento exclusivamente local en el navegador',
      s1Body:
        'ImageCompressPlus procesa todas las imágenes seleccionadas únicamente dentro de tu navegador web mediante APIs locales (Canvas API, OffscreenCanvas, Web Workers e interfaces File/Blob). No operamos servidores de procesamiento de archivos; tus imágenes, su contenido y sus nombres nunca se envían ni almacenan en nuestros servidores.',
      s2Title: '2. Datos personales y cuentas',
      s2BodyPrefix:
        'No necesitas registrarte ni crear cuentas para utilizar ImageCompressPlus. Si nos escribes voluntariamente por correo electrónico (',
      s2BodySuffix: '), usaremos tu dirección únicamente para responder tu consulta.',
      s3Title: '3. Analítica y medición',
      s3Body:
        'Cuando la medición sujeta a consentimiento está activa, solo pueden registrarse eventos agregados no personales (como categoría de formato o éxito de la compresión). Nunca enviamos imágenes, vistas previas, nombres de archivo ni metadatos personales.',
      s4Title: '4. Publicidad y cookies (Google AdSense)',
      s4P1:
        'ImageCompressPlus puede mostrar anuncios servidos por Google AdSense cuando esté activo. Proveedores externos, incluido Google, emplean cookies para mostrar anuncios relevantes según visitas previas del usuario.',
      s4P2Prefix:
        'En el EEE, Reino Unido, Suiza y regiones aplicables se muestran opciones de consentimiento mediante Google Consent Mode antes de activar cookies no esenciales o personalizadas. Puedes desactivar los anuncios personalizados en',
      adSettingsLabel: 'Configuración de anuncios de Google',
      s4P2Middle: 'o en',
      naiLabel: 'exclusión de Network Advertising Initiative',
      s4P2Suffix: '. No vendemos datos personales ni almacenamos archivos de los usuarios.',
      s5Title: '5. Alojamiento estático y fuentes web',
      s5Body:
        'Los archivos estáticos y las fuentes tipográficas (Google Fonts) se cargan por HTTPS, por lo que la infraestructura de red o CDN puede registrar datos técnicos estándar como dirección IP y agente de usuario.',
    },
    terms: {
      breadcrumb: 'Términos de uso',
      title: 'Términos de uso — ImageCompressPlus',
      description:
        'Condiciones que rigen el uso gratuito de las herramientas locales de compresión y guías técnicas en ImageCompressPlus.',
      h1: 'Términos de uso',
      effectiveDate: 'Fecha de entrada en vigor: 1 de diciembre de 2026',
      sections: [
        {
          heading: '1. Aceptación de los términos',
          body: 'Al acceder y utilizar ImageCompressPlus aceptas estos Términos de uso. Si no estás de acuerdo, por favor deja de utilizar el sitio.',
        },
        {
          heading: '2. Uso permitido',
          body: 'ImageCompressPlus ofrece herramientas gratuitas en el navegador para uso personal, educativo y comercial. Conservas en todo momento la titularidad y los derechos de autor de las imágenes procesadas en tu equipo.',
        },
        {
          heading: '3. Sin garantía sobre tamaños finales exactos',
          body: 'Aunque el motor ajusta iterativamente la calidad y el escalado opcional para acercarse al tamaño solicitado, el peso exacto en bytes depende de la complejidad visual, el formato y el codificador del navegador. Revisa siempre la vista previa antes de subir archivos a portales externos.',
        },
        {
          heading: '4. Disponibilidad del servicio',
          body: 'Las herramientas y guías se ofrecen "tal cual", sin garantías implícitas, reservándonos la facultad de actualizar formatos admitidos o contenidos en cualquier momento.',
        },
      ],
    },
    disclaimer: {
      breadcrumb: 'Aviso legal',
      title: 'Aviso legal — ImageCompressPlus',
      description:
        'Limitaciones técnicas, responsabilidad sobre copias de seguridad y referencias a plataformas de terceros en ImageCompressPlus.',
      h1: 'Aviso legal',
      effectiveDate: 'Fecha de entrada en vigor: 1 de diciembre de 2026',
      sections: [
        {
          heading: '1. Calidad de imagen y copias de seguridad',
          body: 'La compresión con pérdida (JPG y WebP con pérdida) y el cambio de dimensiones descartan información de píxeles de forma permanente. Conserva siempre una copia original antes de sobrescribir archivos.',
        },
        {
          heading: '2. Requisitos de portales y plataformas',
          body: 'Los valores orientativos en KB y píxeles para trámites, comercios o sitios web son recomendaciones generales. Verifica siempre los requisitos vigentes en el portal de destino antes del envío definitivo.',
        },
        {
          heading: '3. Marcas de terceros',
          body: 'Las menciones a sistemas o plataformas (como WordPress, Shopify, WooCommerce, Windows, macOS, iPhone o Android) son meramente descriptivas. ImageCompressPlus es una utilidad independiente sin afiliación ni respaldo oficial de dichas marcas.',
        },
      ],
    },
  },
  pt: {
    homeLabel: 'Início',
    about: {
      breadcrumb: 'Sobre',
      title: 'Sobre o ImageCompressPlus — Compressão local no navegador',
      description:
        'Conheça o ImageCompressPlus, nossa ferramenta gratuita 100% no navegador para comprimir imagens em KB ou MB sem enviar arquivos a servidores.',
      h1: 'Sobre o ImageCompressPlus',
      intro:
        'O ImageCompressPlus foi criado para resolver um desafio prático do dia a dia: comprimir imagens para limites exatos em KB ou MB com transparência, nitidez e privacidade no próprio navegador.',
      whyHeading: 'Por que criamos uma ferramenta especializada',
      whyP1:
        'Muitos sites obrigam a chutar um controle de qualidade ou enviar documentos, fotos pessoais e arquivos comerciais a servidores externos só para atender um limite de 50 KB ou 100 KB.',
      whyP2: 'Estruturamos o ImageCompressPlus em três princípios de engenharia:',
      principles: [
        {
          label: 'Precisão no tamanho-alvo:',
          body: 'Em vez de aplicar uma única estimativa, nosso motor busca iterativamente a melhor nitidez visual que cabe no limite em KB ou MB.',
        },
        {
          label: 'Privacidade por arquitetura:',
          body: 'Todo processamento ocorre localmente via HTML5 Canvas, OffscreenCanvas e Web Workers. Nenhum servidor recebe suas imagens.',
        },
        {
          label: 'Transparência técnica:',
          body: 'Quando uma meta é inviável sem perda severa ou troca de formato (como um PNG 4K em 10 KB), explicamos claramente o motivo em vez de simular sucesso.',
        },
      ],
      archHeading: 'Formatos compatíveis e arquitetura',
      archP1:
        'O ImageCompressPlus oferece suporte a JPG/JPEG, PNG (com otimização opcional de paleta), WebP, AVIF (com alternativa WebP quando necessário), minificação local de SVG, conversão de BMP e GIF estático de quadro único. A validação por assinatura binária acontece no navegador e lotes usam Web Workers.',
      archP2:
        'Todas as referências de tamanho e comparativos publicados em nossos guias são verificados com testes reais de codificação e informam com precisão se a meta foi atingida com ou sem redimensionamento.',
      transparencyHeading: 'Operação independente e contato',
      transparencyP1:
        'O ImageCompressPlus é mantido como um utilitário web independente, sem cadastro, sem servidor de processamento de imagens e sem endereços ou personas fictícias. Dúvidas e sugestões podem ser enviadas para support@imagecompressplus.com.',
      links: {
        compressor: 'Abrir compressor →',
        guides: 'Ler guias de otimização →',
        benchmarks: 'Testes de compressão →',
        privacy: 'Ler Política de Privacidade →',
        contact: 'Fale conosco →',
      },
    },
    contact: {
      breadcrumb: 'Contato',
      title: 'Contato — Suporte e feedback | ImageCompressPlus',
      description:
        'Entre em contato com o ImageCompressPlus para relatar incompatibilidades, enviar feedback de acessibilidade ou tirar dúvidas.',
      h1: 'Contato',
      introPrefix:
        'Tem sugestões, encontrou algum erro em determinado navegador ou quer propor um guia? Preencha abaixo ou escreva diretamente para',
      introSuffix: '.',
      sectionHeading: 'Enviar mensagem direta',
      sectionLead:
        'Informe navegador, formato da imagem e meta em KB ou MB ao relatar problemas técnicos. Nunca anexe documentos nem imagens privadas.',
      nameLabel: 'Seu nome',
      namePlaceholder: 'João Silva',
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@exemplo.com',
      topicLabel: 'Assunto',
      topics: {
        bug: 'Relato de erro / Compatibilidade de navegador',
        feature: 'Sugestão de recurso',
        privacy: 'Privacidade / Assunto legal',
        general: 'Feedback geral',
      },
      messageLabel: 'Mensagem',
      messagePlaceholder:
        'Descreva sua dúvida ou ambiente do navegador (não envie dados confidenciais).',
      submitLabel: 'Preparar e-mail',
      clientNotePrefix:
        'Como o ImageCompressPlus não utiliza servidor de formulários, o envio valida os campos localmente e abre seu cliente de e-mail endereçado para',
      errorInvalid:
        'Informe seu nome, um endereço de e-mail válido e uma mensagem com pelo menos 10 caracteres.',
      successPrefix: 'Mensagem validada! Seu aplicativo de e-mail deve abrir para',
    },
    privacy: {
      breadcrumb: 'Política de Privacidade',
      title: 'Política de Privacidade — ImageCompressPlus',
      description:
        'Saiba como o ImageCompressPlus processa imagens 100% no navegador sem envio a servidores, além das informações sobre cookies, métricas e anúncios.',
      h1: 'Política de Privacidade',
      effectiveDate: 'Data de vigência: 1º de dezembro de 2026',
      s1Title: '1. Processamento local apenas no navegador',
      s1Body:
        'O ImageCompressPlus processa todas as imagens selecionadas exclusivamente no seu navegador usando APIs locais (Canvas API, OffscreenCanvas, Web Workers e File/Blob). Não mantemos servidor de processamento de arquivos; suas imagens, conteúdos e nomes de arquivo nunca são enviados ou armazenados por nós.',
      s2Title: '2. Dados pessoais e cadastro',
      s2BodyPrefix:
        'Não é necessário cadastro nem criação de conta para usar o ImageCompressPlus. Caso entre em contato voluntariamente por e-mail (',
      s2BodySuffix: '), utilizaremos seu endereço apenas para responder à sua solicitação.',
      s3Title: '3. Métricas e análise',
      s3Body:
        'Quando a medição sujeita a consentimento estiver ativa, apenas eventos agregados não pessoais (como categoria de formato ou sucesso da compressão) podem ser registrados. Nunca enviamos imagens, pré-visualizações ou nomes de arquivos.',
      s4Title: '4. Publicidade e cookies (Google AdSense)',
      s4P1:
        'O ImageCompressPlus pode exibir anúncios veiculados pelo Google AdSense quando ativo. Fornecedores terceiros, incluindo o Google, utilizam cookies para exibir anúncios com base em visitas anteriores do usuário.',
      s4P2Prefix:
        'Visitantes no EEE, Reino Unido, Suíça e regiões aplicáveis recebem opções de consentimento via Google Consent Mode antes da ativação de cookies não essenciais ou personalizados. Você pode gerenciar preferências nas',
      adSettingsLabel: 'Configurações de anúncios do Google',
      s4P2Middle: 'ou na',
      naiLabel: 'página de exclusão da NAI',
      s4P2Suffix: '. Não comercializamos dados pessoais nem armazenamos arquivos enviados pelos usuários.',
      s5Title: '5. Hospedagem estática e fontes',
      s5Body:
        'Arquivos estáticos e fontes tipográficas (Google Fonts) são carregados via HTTPS padrão, o que pode gerar registros técnicos habituais (como endereço IP e navegador) na camada de hospedagem ou CDN.',
    },
    terms: {
      breadcrumb: 'Termos de Uso',
      title: 'Termos de Uso — ImageCompressPlus',
      description:
        'Termos que regem o uso gratuito das ferramentas de compressão, redimensionamento e conteúdos educativos do ImageCompressPlus.',
      h1: 'Termos de Uso',
      effectiveDate: 'Data de vigência: 1º de dezembro de 2026',
      sections: [
        {
          heading: '1. Aceitação dos termos',
          body: 'Ao acessar ou usar o ImageCompressPlus, você concorda com estes Termos de Uso. Caso não concorde, interrompa o uso do site.',
        },
        {
          heading: '2. Uso permitido',
          body: 'O ImageCompressPlus oferece ferramentas gratuitas no navegador para fluxos pessoais, educacionais e comerciais. Você mantém integralmente a propriedade e os direitos autorais sobre todas as imagens processadas.',
        },
        {
          heading: '3. Sem garantia de tamanho exato',
          body: 'Embora o motor otimize iterativamente a qualidade e o redimensionamento opcional para se aproximar do alvo desejado, o tamanho exato em bytes depende da complexidade da imagem, do formato e do navegador. Confira sempre a prévia antes do envio final.',
        },
        {
          heading: '4. Disponibilidade',
          body: 'As ferramentas e os artigos são fornecidos "no estado em que se encontram", sem garantias de qualquer tipo, podendo ser atualizados a qualquer momento.',
        },
      ],
    },
    disclaimer: {
      breadcrumb: 'Aviso Legal',
      title: 'Aviso Legal — ImageCompressPlus',
      description:
        'Limitações técnicas, responsabilidade sobre cópias de segurança e notas sobre marcas de terceiros no ImageCompressPlus.',
      h1: 'Aviso Legal',
      effectiveDate: 'Data de vigência: 1º de dezembro de 2026',
      sections: [
        {
          heading: '1. Qualidade da imagem e backups',
          body: 'A compressão com perdas (JPG e WebP com perdas) e a redução de resolução descartam dados de pixels permanentemente. Mantenha sempre uma cópia de segurança dos arquivos originais.',
        },
        {
          heading: '2. Requisitos de portais e plataformas',
          body: 'As recomendações de peso em KB e dimensões em pixels para sites, lojas virtuais ou formulários são orientações gerais. Confirme sempre as exigências atualizadas do portal de destino.',
        },
        {
          heading: '3. Marcas de terceiros',
          body: 'Menções a plataformas ou sistemas (como WordPress, Shopify, WooCommerce, Windows, macOS, iPhone ou Android) têm caráter puramente descritivo. O ImageCompressPlus é um serviço independente e não possui vínculo ou endosso dessas empresas.',
        },
      ],
    },
  },
  fr: {
    homeLabel: 'Accueil',
    about: {
      breadcrumb: 'À propos',
      title: 'À propos d’ImageCompressPlus — Compression locale dans le navigateur',
      description:
        'Découvrez ImageCompressPlus, l’outil gratuit 100 % navigateur pour compresser vos images au poids exact en Ko ou Mo sans aucun envoi serveur.',
      h1: 'À propos d’ImageCompressPlus',
      intro:
        'ImageCompressPlus répond à un besoin concret : réduire le poids d’une image jusqu’à une limite précise en Ko ou en Mo, proprement, honnêtement et en toute confidentialité dans votre navigateur.',
      whyHeading: 'Pourquoi un outil spécialisé par poids cible',
      whyP1:
        'La plupart des utilitaires imposent un curseur de qualité approximatif ou transfèrent vos photos, pièces d’identité et visuels professionnels vers des serveurs distants pour respecter un seuil de 50 Ko ou 100 Ko.',
      whyP2: 'Nous avons conçu ImageCompressPlus autour de trois principes d’ingénierie :',
      principles: [
        {
          label: 'Précision du poids cible :',
          body: 'Au lieu d’un réglage figé, notre moteur recherche par itérations la meilleure netteté visuelle compatible avec votre plafond en Ko ou Mo.',
        },
        {
          label: 'Confidentialité par conception :',
          body: 'Chaque traitement s’exécute localement via les API du navigateur (HTML5 Canvas, OffscreenCanvas et Web Workers). Aucun serveur ne reçoit vos fichiers.',
        },
        {
          label: 'Transparence technique :',
          body: 'Lorsqu’un objectif est impossible sans dégradation excessive ou changement de format (comme réduire un PNG 4K à 10 Ko), l’outil l’explique clairement au lieu de masquer le compromis.',
        },
      ],
      archHeading: 'Formats pris en charge et architecture locale',
      archP1:
        'ImageCompressPlus prend en charge JPG/JPEG, PNG (avec quantification optionnelle de palette), WebP, AVIF (avec repli WebP sur les navigateurs non compatibles), minification SVG locale, conversion BMP et GIF statique à image unique. La vérification des octets d’en-tête et le traitement par lots s’exécutent localement.',
      archP2:
        'Les repères de poids et ratios publiés dans nos guides reposent sur des essais réels de compression, et chaque résultat indique fidèlement si le plafond a été atteint directement ou par mise à l’échelle.',
      transparencyHeading: 'Exploitation indépendante et contact direct',
      transparencyP1:
        'ImageCompressPlus est maintenu comme un service web indépendant sans création de compte, sans serveur de fichiers et sans adresse ni auteur fictif. Pour toute question technique ou légale, écrivez à support@imagecompressplus.com.',
      links: {
        compressor: 'Ouvrir le compresseur →',
        guides: 'Lire les guides d’optimisation →',
        benchmarks: 'Banc d’essai de compression →',
        privacy: 'Lire la politique de confidentialité →',
        contact: 'Nous contacter →',
      },
    },
    contact: {
      breadcrumb: 'Contact',
      title: 'Contact — Assistance et retours | ImageCompressPlus',
      description:
        'Contactez ImageCompressPlus pour signaler un problème d’encodage navigateur, proposer une amélioration ou poser une question juridique.',
      h1: 'Contact',
      introPrefix:
        'Une remarque, un comportement inattendu sur votre navigateur ou une suggestion de guide ? Écrivez-nous ci-dessous ou directement à',
      introSuffix: '.',
      sectionHeading: 'Envoyer un message',
      sectionLead:
        'Précisez votre navigateur, le format utilisé et le poids cible en Ko ou Mo lors d’un signalement. Ne joignez jamais d’images confidentielles.',
      nameLabel: 'Votre nom',
      namePlaceholder: 'Camille Laurent',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'vous@exemple.fr',
      topicLabel: 'Sujet',
      topics: {
        bug: 'Anomalie / Compatibilité navigateur',
        feature: 'Demande de fonctionnalité',
        privacy: 'Confidentialité / Question juridique',
        general: 'Retour général',
      },
      messageLabel: 'Message',
      messagePlaceholder:
        'Décrivez votre demande ou votre environnement navigateur (sans données sensibles).',
      submitLabel: 'Préparer l’e-mail',
      clientNotePrefix:
        'Comme ImageCompressPlus fonctionne sans serveur applicatif, la validation s’effectue localement et ouvre votre messagerie adressée à',
      errorInvalid:
        'Veuillez saisir votre nom, une adresse e-mail valide et un message d’au moins 10 caractères.',
      successPrefix: 'Message validé ! Votre client de messagerie va s’ouvrir vers',
    },
    privacy: {
      breadcrumb: 'Confidentialité',
      title: 'Politique de confidentialité — ImageCompressPlus',
      description:
        'Comment ImageCompressPlus traite vos images à 100 % dans votre navigateur sans transfert serveur, ainsi que les informations sur les cookies et la publicité.',
      h1: 'Politique de confidentialité',
      effectiveDate: 'Date d’entrée en vigueur : 1er décembre 2026',
      s1Title: '1. Traitement exclusivement local dans le navigateur',
      s1Body:
        'ImageCompressPlus traite toutes les images sélectionnées uniquement dans votre navigateur web grâce aux API locales (Canvas, OffscreenCanvas, Web Workers et File/Blob). Nous n’exploitons aucun serveur de traitement de fichiers ; vos images, leur contenu et leurs noms ne sont jamais envoyés ni stockés sur nos serveurs.',
      s2Title: '2. Données personnelles et comptes',
      s2BodyPrefix:
        'Aucune inscription ni création de compte n’est requise pour utiliser ImageCompressPlus. Si vous nous contactez volontairement par e-mail (',
      s2BodySuffix: '), votre adresse sert uniquement à vous répondre.',
      s3Title: '3. Mesure d’audience',
      s3Body:
        'Lorsque la mesure soumise au consentement est activée, seuls des événements agrégés anonymes (catégorie de format ou réussite du traitement) peuvent être enregistrés. Aucune image, aperçu ou nom de fichier n’est transmis.',
      s4Title: '4. Publicité et cookies (Google AdSense)',
      s4P1:
        'ImageCompressPlus peut afficher des annonces diffusées par Google AdSense lorsqu’il est actif. Des partenaires tiers, dont Google, utilisent des cookies pour adapter les annonces selon les visites antérieures.',
      s4P2Prefix:
        'Dans l’EEE, au Royaume-Uni, en Suisse et dans les régions concernées, un recueil de consentement via Google Consent Mode précède tout cookie non essentiel ou personnalisé. Vous pouvez désactiver la personnalisation via les',
      adSettingsLabel: 'paramètres des annonces Google',
      s4P2Middle: 'ou sur',
      naiLabel: 'Network Advertising Initiative',
      s4P2Suffix: '. Nous ne vendons aucune donnée personnelle et ne stockons aucun fichier utilisateur.',
      s5Title: '5. Hébergement statique et polices',
      s5Body:
        'Les ressources statiques et polices web (Google Fonts) sont récupérées en HTTPS standard, ce qui peut générer des journaux techniques courants (adresse IP, navigateur) au niveau du réseau ou du CDN.',
    },
    terms: {
      breadcrumb: 'Conditions d’utilisation',
      title: 'Conditions d’utilisation — ImageCompressPlus',
      description:
        'Conditions applicables aux outils gratuits de compression et de redimensionnement local proposés sur ImageCompressPlus.',
      h1: 'Conditions d’utilisation',
      effectiveDate: 'Date d’entrée en vigueur : 1er décembre 2026',
      sections: [
        {
          heading: '1. Acceptation des conditions',
          body: 'En utilisant ImageCompressPlus, vous acceptez les présentes conditions d’utilisation. En cas de désaccord, veuillez ne pas utiliser le site.',
        },
        {
          heading: '2. Usage autorisé',
          body: 'ImageCompressPlus met gratuitement à disposition des outils de compression et de redimensionnement dans le navigateur pour un usage personnel, éducatif ou professionnel. Vous conservez l’intégralité des droits sur vos images.',
        },
        {
          heading: '3. Absence de garantie sur le poids exact',
          body: 'Bien que le moteur optimise la qualité et le redimensionnement optionnel pour approcher le plafond demandé, la taille exacte en octets dépend du contenu visuel, du format et du navigateur. Vérifiez toujours l’aperçu avant tout dépôt sur un portail tiers.',
        },
        {
          heading: '4. Disponibilité du service',
          body: 'Les outils et guides sont fournis « en l’état », sans garantie, et peuvent évoluer à tout moment.',
        },
      ],
    },
    disclaimer: {
      breadcrumb: 'Mentions & Avertissement',
      title: 'Avertissement — ImageCompressPlus',
      description:
        'Limites techniques, sauvegarde des originaux et mentions relatives aux marques tierces sur ImageCompressPlus.',
      h1: 'Avertissement technique',
      effectiveDate: 'Date d’entrée en vigueur : 1er décembre 2026',
      sections: [
        {
          heading: '1. Qualité d’image et sauvegardes',
          body: 'La compression avec perte (JPG et WebP avec perte) et le redimensionnement suppriment définitivement des données de pixels. Conservez toujours une copie de sauvegarde de vos fichiers d’origine.',
        },
        {
          heading: '2. Exigences des portails tiers',
          body: 'Les recommandations de poids en Ko et de dimensions en pixels sont indicatives. Vérifiez systématiquement les critères officiels du service destinataire avant l’envoi final.',
        },
        {
          heading: '3. Marques tierces',
          body: 'Les références à des plateformes ou systèmes (WordPress, Shopify, WooCommerce, Windows, macOS, iPhone ou Android) sont purement informatives. ImageCompressPlus est un outil indépendant sans lien ni validation officielle de ces marques.',
        },
      ],
    },
  },
  de: {
    homeLabel: 'Startseite',
    about: {
      breadcrumb: 'Über uns',
      title: 'Über ImageCompressPlus — Lokale Bildkomprimierung im Browser',
      description:
        'Erfahren Sie, wie ImageCompressPlus Bilder direkt im Browser ohne Server-Upload präzise auf Zielgrößen in KB oder MB komprimiert.',
      h1: 'Über ImageCompressPlus',
      intro:
        'ImageCompressPlus löst eine alltägliche Aufgabe: Bilder direkt im eigenen Browser sauber, nachvollziehbar und privat auf feste KB- oder MB-Grenzen zu komprimieren.',
      whyHeading: 'Warum ein spezialisiertes Browser-Werkzeug',
      whyP1:
        'Viele Online-Dienste verlangen das Raten von Qualitätsreglern oder den Upload persönlicher Fotos, Ausweis-Scans und Firmengrafiken auf fremde Server, nur um ein 50-KB- oder 100-KB-Limit einzuhalten.',
      whyP2: 'ImageCompressPlus basiert auf drei klaren technischen Prinzipien:',
      principles: [
        {
          label: 'Zielgrößen-Präzision:',
          body: 'Statt einer einmaligen Schätzung sucht unsere Engine iterativ nach der höchsten Bildschärfe innerhalb Ihres KB- oder MB-Limits.',
        },
        {
          label: 'Datenschutz durch Architektur:',
          body: 'Jeder Verarbeitungsschritt läuft lokal über Browser-APIs (HTML5 Canvas, OffscreenCanvas, Web Workers). Kein Server empfängt Ihre Bilddaten.',
        },
        {
          label: 'Technische Ehrlichkeit:',
          body: 'Wenn ein Ziel ohne starken Qualitätsverlust oder Formatwechsel nicht erreichbar ist (etwa 4K-PNG auf 10 KB), weisen wir offen darauf hin.',
        },
      ],
      archHeading: 'Unterstützte Formate & Browser-Architektur',
      archP1:
        'Unterstützt werden JPG/JPEG, PNG (inklusive optionaler Farbpaletten-Optimierung), WebP, AVIF (mit WebP-Fallback in nicht unterstützten Browsern), lokale SVG-Minimierung, BMP-Konvertierung sowie statische Einzelbild-GIFs. Magic-Byte-Prüfungen erfolgen lokal und Stapel laufen in Web Workers.',
      archP2:
        'Größenrichtwerte und Vergleichsdaten in unseren Leitfäden stammen aus realen Kodierungstests und zeigen transparent, ob ein Ziel direkt oder erst mit Skalierung erreicht wurde.',
      transparencyHeading: 'Unabhängiger Betrieb & direkter Kontakt',
      transparencyP1:
        'ImageCompressPlus wird als unabhängiges Browser-Tool ohne Benutzerkonten, ohne Upload-Server und ohne erfundene Unternehmensadressen betrieben. Für Rückmeldungen erreichen Sie uns unter support@imagecompressplus.com.',
      links: {
        compressor: 'Kompressor öffnen →',
        guides: 'Ratgeber lesen →',
        benchmarks: 'Komprimierungs-Benchmarks →',
        privacy: 'Datenschutzerklärung →',
        contact: 'Kontakt aufnehmen →',
      },
    },
    contact: {
      breadcrumb: 'Kontakt',
      title: 'Kontakt — Support & Feedback | ImageCompressPlus',
      description:
        'Kontaktieren Sie ImageCompressPlus bei Browser-Fehlern, Barrierefreiheits-Feedback oder rechtlichen Fragen.',
      h1: 'Kontakt',
      introPrefix:
        'Haben Sie Feedback, ein Browser-Problem entdeckt oder einen Themenvorschlag? Schreiben Sie uns unten oder direkt an',
      introSuffix: '.',
      sectionHeading: 'Direkte Anfrage senden',
      sectionLead:
        'Nennen Sie bei technischen Meldungen bitte Browser, Bildformat und Zielgröße in KB oder MB. Senden Sie niemals private Dokumente mit.',
      nameLabel: 'Ihr Name',
      namePlaceholder: 'Lukas Weber',
      emailLabel: 'E-Mail-Adresse',
      emailPlaceholder: 'sie@beispiel.de',
      topicLabel: 'Thema',
      topics: {
        bug: 'Fehlerbericht / Browser-Kompatibilität',
        feature: 'Funktionswunsch',
        privacy: 'Datenschutz / Rechtliche Anfrage',
        general: 'Allgemeines Feedback',
      },
      messageLabel: 'Nachricht',
      messagePlaceholder:
        'Beschreiben Sie Ihr Anliegen oder Ihre Browser-Umgebung (keine privaten Bilder anhängen).',
      submitLabel: 'E-Mail vorbereiten',
      clientNotePrefix:
        'Da ImageCompressPlus keinen Backend-Server nutzt, prüft das Formular Ihre Angaben lokal und öffnet Ihr E-Mail-Programm mit Empfänger',
      errorInvalid:
        'Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse und eine Nachricht mit mindestens 10 Zeichen ein.',
      successPrefix: 'Eingaben geprüft! Ihr E-Mail-Programm sollte sich öffnen für',
    },
    privacy: {
      breadcrumb: 'Datenschutz',
      title: 'Datenschutzerklärung — ImageCompressPlus',
      description:
        'Wie ImageCompressPlus Bilder zu 100 % lokal im Browser ohne Server-Upload verarbeitet sowie Hinweise zu Cookies, Analyse und Werbung.',
      h1: 'Datenschutzerklärung',
      effectiveDate: 'Stand: 1. Dezember 2026',
      s1Title: '1. Ausschließliche Verarbeitung im Browser',
      s1Body:
        'ImageCompressPlus verarbeitet alle ausgewählten Bilder ausschließlich lokal in Ihrem Webbrowser über clientseitige Web-APIs (Canvas API, OffscreenCanvas, Web Workers, File/Blob). Wir betreiben keinen Server zur Bildverarbeitung; Ihre Bilder, Bildinhalte und Dateinamen werden niemals hochgeladen oder gespeichert.',
      s2Title: '2. Personenbezogene Daten & Konten',
      s2BodyPrefix:
        'Für die Nutzung ist keine Registrierung erforderlich. Wenn Sie uns freiwillig per E-Mail kontaktieren (',
      s2BodySuffix: '), nutzen wir Ihre Adresse ausschließlich zur Beantwortung Ihrer Anfrage.',
      s3Title: '3. Reichweitenmessung',
      s3Body:
        'Bei aktiver einwilligungsbasierter Analyse können lediglich aggregierte, nicht personenbezogene Ereignisse (z. B. Dateiformatgruppe oder Status) erfasst werden. Bilddaten, Vorschauen oder Dateinamen werden niemals übertragen.',
      s4Title: '4. Werbung & Cookies (Google AdSense)',
      s4P1:
        'Sofern aktiviert, kann ImageCompressPlus Anzeigen über Google AdSense ausspielen. Drittanbieter einschließlich Google verwenden Cookies zur Anzeigensteuerung auf Basis früherer Besuche.',
      s4P2Prefix:
        'Besucher im EWR, Vereinigten Königreich, in der Schweiz und relevanten Regionen erhalten vor nicht notwendigen Cookies eine Einwilligungsabfrage über Google Consent Mode. Personalisierte Werbung lässt sich jederzeit in den',
      adSettingsLabel: 'Google-Anzeigeneinstellungen',
      s4P2Middle: 'oder über',
      naiLabel: 'NAI Opt-Out',
      s4P2Suffix: ' deaktivieren. Wir verkaufen keine personenbezogenen Daten.',
      s5Title: '5. Statisches Hosting & Schriftarten',
      s5Body:
        'Statische Webdateien und Webfonts (Google Fonts) werden über HTTPS geladen; dabei können auf Hosting- oder CDN-Ebene übliche Zugriffsdaten wie IP-Adresse und User-Agent anfallen.',
    },
    terms: {
      breadcrumb: 'Nutzungsbedingungen',
      title: 'Nutzungsbedingungen — ImageCompressPlus',
      description:
        'Nutzungsbedingungen für die kostenlosen Browser-Werkzeuge zur Bildkomprimierung und Größenanpassung auf ImageCompressPlus.',
      h1: 'Nutzungsbedingungen',
      effectiveDate: 'Stand: 1. Dezember 2026',
      sections: [
        {
          heading: '1. Geltungsbereich',
          body: 'Mit dem Zugriff auf ImageCompressPlus akzeptieren Sie diese Nutzungsbedingungen. Wenn Sie nicht einverstanden sind, nutzen Sie die Website bitte nicht weiter.',
        },
        {
          heading: '2. Zulässige Nutzung',
          body: 'ImageCompressPlus bietet kostenlose Browser-Tools für private, schulische und gewerbliche Zwecke. Sämtliche Eigentums- und Urheberrechte an Ihren Bildern bleiben vollständig bei Ihnen.',
        },
        {
          heading: '3. Keine Garantie exakter Zielgrößen',
          body: 'Unsere Engine nähert sich der gewünschten Dateigröße iterativ an; das exakte Byte-Ergebnis hängt jedoch von Bilddetail, Format und Browser-Encoder ab. Prüfen Sie Ergebnisse vor dem Upload in Drittportalen stets anhand der Vorschau.',
        },
        {
          heading: '4. Verfügbarkeit',
          body: 'Werkzeuge und Fachartikel werden ohne Mängelgewähr bereitgestellt und können jederzeit angepasst werden.',
        },
      ],
    },
    disclaimer: {
      breadcrumb: 'Haftungsausschluss',
      title: 'Haftungsausschluss — ImageCompressPlus',
      description:
        'Technische Hinweise zu Qualitätsverlust, Datensicherung und Markenrechten bei ImageCompressPlus.',
      h1: 'Haftungsausschluss',
      effectiveDate: 'Stand: 1. Dezember 2026',
      sections: [
        {
          heading: '1. Bildqualität & Backups',
          body: 'Verlustbehaftete Komprimierung (JPG und verlustbehaftetes WebP) sowie Skalierung verwerfen Pixeldaten dauerhaft. Bewahren Sie stets eine Sicherungskopie Ihrer Originaldateien auf.',
        },
        {
          heading: '2. Anforderungen von Portalen',
          body: 'Empfehlungen zu KB-Limits und Pixelmaßen dienen als Orientierung. Prüfen Sie vor dem finalen Upload immer die aktuellen Vorgaben des jeweiligen Zielportals.',
        },
        {
          heading: '3. Marken Dritter',
          body: 'Nennungen wie WordPress, Shopify, WooCommerce, Windows, macOS, iPhone oder Android dienen ausschließlich der Beschreibung. ImageCompressPlus ist ein unabhängiges Angebot ohne Verbindung zu diesen Marken.',
        },
      ],
    },
  },
  ja: {
    homeLabel: 'ホーム',
    about: {
      breadcrumb: '運営情報',
      title: 'ImageCompressPlusについて — ブラウザ完結型の画像圧縮',
      description:
        'サーバー送信なしでKB・MBの目標サイズへ画像を圧縮できる、100%ブラウザ動作のImageCompressPlusについて紹介します。',
      h1: 'ImageCompressPlusについて',
      intro:
        'ImageCompressPlusは、指定されたKBやMBの上限に合わせて画像をきれいかつ安全に圧縮するという日常の課題を、すべてブラウザ内で完結させるために開発されました。',
      whyHeading: '専用ツールを開発した理由',
      whyP1:
        '多くのオンライン圧縮サイトでは品質スライダーを手探りで調整したり、50KBや100KBの申請用画像のために個人写真や身分証スキャンを外部サーバーへアップロードする必要がありました。',
      whyP2: '当ツールは次の3つの設計原則に基づいています。',
      principles: [
        {
          label: '目標サイズの精度：',
          body: '固定品質の1回圧縮ではなく、指定KB/MB内に収まる最も高い画質を反復探索します。',
        },
        {
          label: '設計段階からのプライバシー：',
          body: 'すべての画像処理はHTML5 Canvas、OffscreenCanvas、Web Workersを使って端末内のみで実行され、サーバーへ送信されません。',
        },
        {
          label: '技術的な正直さ：',
          body: '4K PNGを10KBにするなど大幅な劣化なしでは達成できない目標は、隠さず理由と代替手段を明示します。',
        },
      ],
      archHeading: '対応形式とブラウザ処理の仕組み',
      archP1:
        'JPG/JPEG、PNG（減色最適化対応）、WebP、AVIF（未対応ブラウザではWebPフォールバック）、ローカルSVG最適化、BMP変換、静止1フレームGIFに対応しています。マジックバイト判定と一括処理もローカルのWeb Workersで行います。',
      archP2:
        'ガイド内で紹介している容量目安や比率データは実エンコード試験に基づき、目標達成状況（解像度調整の有無を含む）を正直に表示します。',
      transparencyHeading: '独立運用とお問い合わせ窓口',
      transparencyP1:
        'ImageCompressPlusは会員登録不要・ファイル処理サーバー不要の独立したWebユーティリティとして運営されており、架空の所在地や架空の執筆者名は記載していません。お問い合わせは support@imagecompressplus.com までお送りください。',
      links: {
        compressor: '画像圧縮ツールを開く →',
        guides: '最適化ガイドを読む →',
        benchmarks: '実測圧縮ベンチマーク →',
        privacy: 'プライバシーポリシー →',
        contact: 'お問い合わせ →',
      },
    },
    contact: {
      breadcrumb: 'お問い合わせ',
      title: 'お問い合わせ — サポート・ご意見 | ImageCompressPlus',
      description:
        'ブラウザ互換性の不具合報告、アクセシビリティのご要望、法的事項に関するお問い合わせ窓口です。',
      h1: 'お問い合わせ',
      introPrefix:
        '不具合のご報告、機能のご要望、ガイドの提案などがございましたら、下記フォームまたは次のメールアドレスまでご連絡ください：',
      introSuffix: '。',
      sectionHeading: '直接メッセージを送信する',
      sectionLead:
        '不具合報告の際は、ご利用ブラウザ名・画像形式・指定KB/MBをお知らせください。個人情報を含む画像は添付しないでください。',
      nameLabel: 'お名前',
      namePlaceholder: '山田 太郎',
      emailLabel: 'メールアドレス',
      emailPlaceholder: 'you@example.jp',
      topicLabel: 'お問い合わせ種別',
      topics: {
        bug: '不具合報告 / ブラウザ互換性',
        feature: '機能リクエスト',
        privacy: 'プライバシー / 法的確認',
        general: '一般的なご意見',
      },
      messageLabel: '内容',
      messagePlaceholder: 'ご質問内容やご利用環境をご記入ください（機密画像は添付しないでください）。',
      submitLabel: 'メールを作成',
      clientNotePrefix:
        'ImageCompressPlusには送信サーバーがないため、入力内容をブラウザ上で確認したあと宛先が設定されたメールアプリが開きます：',
      errorInvalid: 'お名前、有効なメールアドレス、10文字以上のメッセージをご入力ください。',
      successPrefix: '入力内容を確認しました。次の宛先でメールアプリが開きます：',
    },
    privacy: {
      breadcrumb: 'プライバシーポリシー',
      title: 'プライバシーポリシー — ImageCompressPlus',
      description:
        '画像をサーバーへアップロードせずブラウザ内のみで処理する仕組みと、Cookie・アクセス解析・広告配信に関する方針です。',
      h1: 'プライバシーポリシー',
      effectiveDate: '発効日：2026年12月1日',
      s1Title: '1. ブラウザ内完結のローカル処理',
      s1Body:
        'ImageCompressPlusは選択されたすべての画像を、クライアント側Web API（Canvas API、OffscreenCanvas、Web Workers、File/Blob）のみで処理します。画像処理用バックエンドサーバーは存在せず、画像データやファイル名が外部へ送信・保存されることはありません。',
      s2Title: '2. 個人情報とアカウント',
      s2BodyPrefix:
        '本ツールの利用にあたり会員登録は不要です。メール（',
      s2BodySuffix: '）でご連絡いただいた場合、メールアドレスはご返信目的にのみ使用します。',
      s3Title: '3. アクセス解析と計測',
      s3Body:
        '同意設定に基づく解析が有効な場合でも、ファイル形式の種別や圧縮成否など個人を特定しない集計イベントのみを記録します。画像本体やプレビュー、ファイル名は送信されません。',
      s4Title: '4. 広告配信とCookie（Google AdSense）',
      s4P1:
        'ImageCompressPlusではGoogle AdSenseによる広告が表示される場合があります。Googleを含む第三者配信事業者は、過去のアクセス情報に基づき広告を配信するためにCookieを使用します。',
      s4P2Prefix:
        'EEA、英国、スイス等の対象地域ではGoogle Consent Modeによる同意画面を表示したうえで非必須Cookieを制御します。パーソナライズ広告は',
      adSettingsLabel: 'Google 広告設定',
      s4P2Middle: 'または',
      naiLabel: 'Network Advertising Initiative オプトアウト',
      s4P2Suffix: 'からいつでも無効化できます。当サイトは個人データの販売やユーザーファイルの保存を行いません。',
      s5Title: '5. 静的ホスティングとWebフォント',
      s5Body:
        '静的ファイルおよびWebフォント（Google Fonts）の取得時には通常のHTTPS通信が行われ、ホスティング基盤やCDNでIPアドレスやUser-Agent等の一般的な通信ログが記録される場合があります。',
    },
    terms: {
      breadcrumb: '利用規約',
      title: '利用規約 — ImageCompressPlus',
      description:
        'ImageCompressPlusが提供する無料のブラウザ画像圧縮ツールおよび解説コンテンツの利用条件です。',
      h1: '利用規約',
      effectiveDate: '発効日：2026年12月1日',
      sections: [
        {
          heading: '1. 規約への同意',
          body: 'ImageCompressPlusをご利用いただくことで本利用規約に同意したものとみなされます。同意いただけない場合は利用をお控えください。',
        },
        {
          heading: '2. 許可される利用範囲',
          body: '当サイトは個人・教育・商用目的を問わず無料でご利用いただけます。ブラウザ内で処理した画像の所有権および著作権はすべて利用者に帰属します。',
        },
        {
          heading: '3. 目標ファイルサイズの非保証',
          body: '反復品質調整や解像度調整により目標サイズへ近づけますが、最終的なバイト数は画像の複雑さやブラウザの実装に依存します。提出前には必ずプレビューをご確認ください。',
        },
        {
          heading: '4. サービスの提供条件',
          body: 'ツールおよび解説記事は現状有姿で提供され、予告なく機能・対応形式・内容を更新する場合があります。',
        },
      ],
    },
    disclaimer: {
      breadcrumb: '免責事項',
      title: '免責事項 — ImageCompressPlus',
      description:
        '非可逆圧縮時のバックアップ、各種申請先の最新要件確認、および第三者商標に関するご案内です。',
      h1: '免責事項',
      effectiveDate: '発効日：2026年12月1日',
      sections: [
        {
          heading: '1. 画質と元データのバックアップ',
          body: 'JPGや非可逆WebPによる圧縮およびリサイズは画素情報を恒久的に削減します。元ファイルの上書き・削除前に必ずバックアップを保管してください。',
        },
        {
          heading: '2. 各種ポータル・サービス要件',
          body: '記事内のKB容量やピクセル寸法は一般的な目安です。提出前には必ず利用先サービスの最新規定をご確認ください。',
        },
        {
          heading: '3. 第三者の商標について',
          body: '本文中のWordPress、Shopify、WooCommerce、Windows、macOS、iPhone、Android等の名称は説明目的の記述であり、当サイトは各社と提携・承認関係にありません。',
        },
      ],
    },
  },
  'zh-cn': {
    homeLabel: '首页',
    about: {
      breadcrumb: '关于我们',
      title: '关于 ImageCompressPlus — 本地浏览器图片压缩',
      description:
        '了解 ImageCompressPlus 如何完全在浏览器本地完成按 KB/MB 目标大小压缩图片，无需上传服务器且保持清晰画质。',
      h1: '关于 ImageCompressPlus',
      intro:
        'ImageCompressPlus 致力于解决一个常见难题：在您自己的浏览器内干净、透明且私密地把图片压缩到指定的 KB 或 MB 限制。',
      whyHeading: '为什么专注目标大小压缩',
      whyP1:
        '许多在线工具要求用户凭感觉拖动质量滑块，或把个人照片、证件扫描件和商业素材上传到远程服务器，仅仅为了满足 50 KB 或 100 KB 的表单限制。',
      whyP2: '我们围绕三项工程原则构建 ImageCompressPlus：',
      principles: [
        {
          label: '目标大小精确收敛：',
          body: '不同于单次猜质量参数，引擎会通过迭代搜索在 KB/MB 预算内寻找最高清晰度。',
        },
        {
          label: '架构级隐私保护：',
          body: '所有像素操作均通过浏览器 API（HTML5 Canvas、OffscreenCanvas 与 Web Workers）在本地运行，没有任何后端服务器接收您的图片。',
        },
        {
          label: '诚实的结果反馈：',
          body: '当目标体积在不严重失真或更换格式前无法达成（例如将 4K PNG 压到 10 KB），系统会明确提示原因，而不会悄悄破坏画面。',
        },
      ],
      archHeading: '支持格式与本地架构',
      archP1:
        '支持 JPG/JPEG、PNG（含可选调色板减色）、WebP、AVIF（在不支持的浏览器中自动回退至 WebP）、本地 SVG 精简、BMP 转换及静态单帧 GIF 转换。文件头魔数校验与批量队列均在本地 Web Workers 中完成。',
      archP2:
        '教程中的压缩比率与体积参考均来自真实编码测试结果，并明确标注目标大小是直接达成还是配合尺寸缩放达成。',
      transparencyHeading: '独立维护与直接联系',
      transparencyP1:
        'ImageCompressPlus 作为独立 Web 工具运行，无需注册账号、不设文件处理服务器，也不虚构公司地址或作者身份。如需反馈或咨询，请联系 support@imagecompressplus.com。',
      links: {
        compressor: '打开压缩工具 →',
        guides: '阅读优化指南 →',
        benchmarks: '实测压缩基准 →',
        privacy: '查看隐私政策 →',
        contact: '联系我们 →',
      },
    },
    contact: {
      breadcrumb: '联系我们',
      title: '联系我们 — 支持与反馈 | ImageCompressPlus',
      description:
        '就浏览器兼容性问题、功能建议、无障碍体验或合规问题联系 ImageCompressPlus。',
      h1: '联系我们',
      introPrefix:
        '如果您有功能建议、发现浏览器兼容问题或想推荐指南主题，请填写下方表单或直接发送邮件至',
      introSuffix: '。',
      sectionHeading: '发送反馈信息',
      sectionLead:
        '反馈编码问题时请说明所用浏览器、图片格式及目标 KB/MB 大小。请勿附加私人照片或敏感证件。',
      nameLabel: '您的称呼',
      namePlaceholder: '张明',
      emailLabel: '电子邮箱',
      emailPlaceholder: 'you@example.com',
      topicLabel: '主题',
      topics: {
        bug: '问题反馈 / 浏览器兼容性',
        feature: '功能建议',
        privacy: '隐私 / 法律咨询',
        general: '一般意见',
      },
      messageLabel: '留言内容',
      messagePlaceholder: '请描述您的问题或浏览器环境（切勿在此附带私人图片）。',
      submitLabel: '生成邮件内容',
      clientNotePrefix:
        '由于 ImageCompressPlus 不使用表单后端服务器，提交后会在本地校验内容并打开您的邮件客户端，收件人为',
      errorInvalid: '请填写您的姓名、有效邮箱地址以及不少于 10 个字符的留言内容。',
      successPrefix: '校验通过！系统将打开您的邮件应用发送至',
    },
    privacy: {
      breadcrumb: '隐私政策',
      title: '隐私政策 — ImageCompressPlus',
      description:
        '了解 ImageCompressPlus 如何在浏览器本地完成 100% 离线图片处理，以及 Cookie、统计与广告说明。',
      h1: '隐私政策',
      effectiveDate: '生效日期：2026年12月1日',
      s1Title: '1. 仅限浏览器本地处理',
      s1Body:
        'ImageCompressPlus 仅使用客户端 Web API（Canvas API、OffscreenCanvas、Web Workers 与 File/Blob 接口）在您的浏览器本地处理所有图片。我们不运营任何文件处理后端服务器，您的图片文件、画面内容及文件名均不会上传、存储或传输至我们的服务器。',
      s2Title: '2. 个人数据与账号',
      s2BodyPrefix: '使用 ImageCompressPlus 无需注册或登录。如果您主动通过邮件联系我们（',
      s2BodySuffix: '），您的邮箱地址仅用于回复您的咨询。',
      s3Title: '3. 统计与衡量',
      s3Body:
        '启用遵循同意机制的统计时，仅可能记录匿名汇总工具事件（例如格式类别或是否压缩成功）。我们绝不会向统计服务发送图片数据、预览图、文件名或个人元数据。',
      s4Title: '4. 广告与 Cookie（Google AdSense）',
      s4P1:
        '启用后，ImageCompressPlus 可能会展示由 Google AdSense 提供的广告。包括 Google 在内的第三方供应商会依据访客此前的浏览记录使用 Cookie 展示广告。',
      s4P2Prefix:
        '面向欧洲经济区、英国、瑞士及适用地区的访客，会在激活非必要或个性化 Cookie 前通过 Google Consent Mode 展示同意选项。您可随时通过 Google',
      adSettingsLabel: '广告设置',
      s4P2Middle: '或',
      naiLabel: 'Network Advertising Initiative 退出页面',
      s4P2Suffix: '关闭个性化广告。我们不出售个人数据，也不存储用户文件。',
      s5Title: '5. 静态托管与字体服务',
      s5Body:
        '静态网站资源与网页字体（Google Fonts）通过标准 HTTPS 连接加载，主机或 CDN 基础设施可能会记录常规 HTTP 访问信息（如 IP 地址和浏览器标识）。',
    },
    terms: {
      breadcrumb: '使用条款',
      title: '使用条款 — ImageCompressPlus',
      description: '适用于 ImageCompressPlus 免费浏览器图片压缩、尺寸调整与技术指南的使用条款。',
      h1: '使用条款',
      effectiveDate: '生效日期：2026年12月1日',
      sections: [
        {
          heading: '1. 条款接受',
          body: '访问或使用 ImageCompressPlus 即表示您同意本使用条款；如不同意，请停止使用本网站。',
        },
        {
          heading: '2. 允许用途',
          body: 'ImageCompressPlus 免费提供用于个人、教学与商业场景的浏览器端压缩与调整工具。您对自己处理的任何图片保留完整所有权与版权。',
        },
        {
          heading: '3. 不保证绝对精确字节大小',
          body: '虽然引擎会通过迭代质量和可选尺寸缩放尽量贴近目标文件大小，但最终字节数受画面复杂度、编码算法及浏览器实现影响。提交至第三方平台前请务必核查预览效果。',
        },
        {
          heading: '4. 服务可用性',
          body: '所有工具与技术文章均按“现状”提供，不作任何保证，我们保留随时更新功能与说明的权利。',
        },
      ],
    },
    disclaimer: {
      breadcrumb: '免责声明',
      title: '免责声明 — ImageCompressPlus',
      description: '关于有损压缩备份、目标平台最新规范核验及第三方商标的声明。',
      h1: '免责声明',
      effectiveDate: '生效日期：2026年12月1日',
      sections: [
        {
          heading: '1. 画质损耗与原始备份',
          body: '有损压缩（JPG 与有损 WebP）及分辨率缩小会永久丢弃像素信息。覆盖或删除原图前，请务必保留原始文件备份。',
        },
        {
          heading: '2. 平台与表单要求',
          body: '文章中提及的网站、电商或申报系统的 KB 大小与像素尺寸属于通用参考，实际提交前请以目标平台的最新官方规定为准。',
        },
        {
          heading: '3. 第三方商标声明',
          body: '提及 WordPress、Shopify、WooCommerce、Windows、macOS、iPhone 或 Android 等名称仅用于说明用途。ImageCompressPlus 为独立工具，与上述公司无隶属或背书关系。',
        },
      ],
    },
  },
  hi: {
    homeLabel: 'होम',
    about: {
      breadcrumb: 'हमारे बारे में',
      title: 'ImageCompressPlus के बारे में — ब्राउज़र-आधारित इमेज कम्प्रेशन',
      description:
        'जानें कि ImageCompressPlus बिना किसी सर्वर अपलोड के आपके ब्राउज़र में ही इमेज को सटीक KB या MB सीमा तक कैसे कम्प्रेस करता है।',
      h1: 'ImageCompressPlus के बारे में',
      intro:
        'ImageCompressPlus एक व्यावहारिक ज़रूरत को हल करने के लिए बनाया गया है: आपकी इमेज को साफ़ क्वालिटी और पूरी गोपनीयता के साथ ब्राउज़र के भीतर ही तय KB या MB सीमा तक लाना।',
      whyHeading: 'हमने यह विशेषज्ञ टूल क्यों बनाया',
      whyP1:
        'ज़्यादातर ऑनलाइन टूल्स में या तो क्वालिटी स्लाइडर का अंदाज़ा लगाना पड़ता है या 50 KB / 100 KB फॉर्म लिमिट पूरी करने के लिए पासपोर्ट फोटो व दस्तावेज़ बाहरी सर्वर पर अपलोड करने पड़ते हैं।',
      whyP2: 'हमने ImageCompressPlus को तीन इंजीनियरिंग सिद्धांतों पर बनाया है:',
      principles: [
        {
          label: 'टारगेट-साइज़ सटीकता:',
          body: 'अंदाज़ा लगाने के बजाय हमारा इंजन बार-बार परीक्षण करके आपकी KB/MB सीमा के भीतर सबसे अच्छी स्पष्टता खोजता है।',
        },
        {
          label: 'आर्किटेक्चर द्वारा गोपनीयता:',
          body: 'हर प्रोसेसिंग HTML5 Canvas, OffscreenCanvas और Web Workers के ज़रिए सीधे आपके ब्राउज़र में होती है। कोई भी सर्वर आपकी फाइलें नहीं पाता।',
        },
        {
          label: 'तकनीकी पारदर्शिता:',
          body: 'जब किसी फाइल को अत्यधिक नुकसान के बिना छोटे आकार (जैसे 4K PNG से 10 KB) में लाना संभव न हो, तो टूल झूठे नतीजे दिखाने के बजाय स्पष्ट कारण बताता है।',
        },
      ],
      archHeading: 'समर्थित फ़ॉर्मेट और ब्राउज़र आर्किटेक्चर',
      archP1:
        'ImageCompressPlus JPG/JPEG, PNG (वैकल्पिक पैलेट ऑप्टिमाइज़ेशन सहित), WebP, AVIF (WebP फ़ॉलबैक के साथ), लोकल SVG मिनिफिकेशन, BMP और स्टैटिक सिंगल-फ़्रेम GIF का समर्थन करता है। फ़ाइल जाँच और बैच प्रोसेसिंग लोकल Web Workers में चलती है।',
      archP2:
        'हमारे गाइड्स में दिए गए साइज व रेशियो आँकड़े वास्तविक एन्कोडर परीक्षणों पर आधारित हैं और स्पष्ट बताते हैं कि लक्ष्य सीधे पूरा हुआ या रिज़ॉल्यूशन स्केल करना पड़ा।',
      transparencyHeading: 'स्वतंत्र संचालन व सीधा संपर्क',
      transparencyP1:
        'ImageCompressPlus बिना किसी अकाउंट सिस्टम, बिना अपलोड सर्वर और बिना किसी काल्पनिक कार्यालय पते के एक स्वतंत्र वेब यूटिलिटी के रूप में संचालित होता है। सहायता के लिए support@imagecompressplus.com पर संपर्क करें।',
      links: {
        compressor: 'कम्प्रेसर खोलें →',
        guides: 'गाइड पढ़ें →',
        benchmarks: 'कम्प्रेशन बेंचमार्क →',
        privacy: 'गोपनीयता नीति पढ़ें →',
        contact: 'संपर्क करें →',
      },
    },
    contact: {
      breadcrumb: 'संपर्क',
      title: 'संपर्क करें — सहायता और सुझाव | ImageCompressPlus',
      description:
        'ब्राउज़र संगतता, तकनीकी त्रुटि रिपोर्ट, एक्सेसिबिलिटी सुझाव या सामान्य प्रश्नों के लिए ImageCompressPlus से संपर्क करें।',
      h1: 'संपर्क करें',
      introPrefix:
        'यदि आपके पास सुझाव हैं, किसी ब्राउज़र में समस्या दिखी है या नया गाइड सुझाना चाहते हैं, तो नीचे संदेश तैयार करें या सीधे ईमेल करें:',
      introSuffix: '।',
      sectionHeading: 'सीधा संदेश भेजें',
      sectionLead:
        'किसी तकनीकी समस्या की रिपोर्ट करते समय ब्राउज़र नाम, इमेज फ़ॉर्मेट और लक्ष्य KB/MB मान लिखें। निजी दस्तावेज़ या फोटो संलग्न न करें।',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'रोहित शर्मा',
      emailLabel: 'ईमेल पता',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'विषय',
      topics: {
        bug: 'बग रिपोर्ट / ब्राउज़र संगतता',
        feature: 'फीचर अनुरोध',
        privacy: 'गोपनीयता / कानूनी प्रश्न',
        general: 'सामान्य प्रतिक्रिया',
      },
      messageLabel: 'संदेश',
      messagePlaceholder:
        'अपना प्रश्न या ब्राउज़र विवरण लिखें (कृपया निजी इमेज न जोड़ें)।',
      submitLabel: 'ईमेल संदेश तैयार करें',
      clientNotePrefix:
        'चूँकि ImageCompressPlus बिना बैकएंड सर्वर के चलता है, सबमिट करने पर संदेश लोकल स्तर पर जाँचकर आपका ईमेल ऐप इस पते के लिए खुलता है:',
      errorInvalid: 'कृपया अपना नाम, मान्य ईमेल पता और कम से कम 10 अक्षरों का संदेश दर्ज करें।',
      successPrefix: 'संदेश सत्यापित हो गया! आपका मेल ऐप इस पते के लिए खुलना चाहिए:',
    },
    privacy: {
      breadcrumb: 'गोपनीयता नीति',
      title: 'गोपनीयता नीति — ImageCompressPlus',
      description:
        'जानें कि ImageCompressPlus बिना सर्वर अपलोड के आपके ब्राउज़र में 100% लोकल रूप से इमेज कैसे प्रोसेस करता है, तथा कुकी व विज्ञापन नीति।',
      h1: 'गोपनीयता नीति',
      effectiveDate: 'प्रभावी तिथि: 1 दिसंबर 2026',
      s1Title: '1. केवल लोकल ब्राउज़र प्रोसेसिंग',
      s1Body:
        'ImageCompressPlus सभी चुनी गई इमेज को केवल आपके वेब ब्राउज़र के भीतर क्लाइंट-साइड Web APIs (Canvas API, OffscreenCanvas, Web Workers और File/Blob) से प्रोसेस करता है। हमारे पास कोई फ़ाइल-प्रोसेसिंग सर्वर नहीं है; आपकी इमेज, उनकी सामग्री और फ़ाइल नाम कभी अपलोड या संग्रहीत नहीं होते।',
      s2Title: '2. व्यक्तिगत डेटा और खाते',
      s2BodyPrefix:
        'टूल उपयोग करने के लिए किसी पंजीकरण की आवश्यकता नहीं है। यदि आप स्वेच्छा से हमें ईमेल (',
      s2BodySuffix: ') करते हैं, तो आपके पते का उपयोग केवल उत्तर देने के लिए किया जाता है।',
      s3Title: '3. एनालिटिक्स और मापन',
      s3Body:
        'सहमति-आधारित एनालिटिक्स सक्रिय होने पर केवल समग्र गैर-व्यक्तिगत उपयोग घटनाएँ (जैसे फ़ॉर्मेट श्रेणी या कम्प्रेशन सफलता) दर्ज हो सकती हैं। इमेज डेटा, प्रीव्यू या फ़ाइल नाम कभी नहीं भेजे जाते।',
      s4Title: '4. विज्ञापन और कुकीज़ (Google AdSense)',
      s4P1:
        'सक्रिय होने पर ImageCompressPlus Google AdSense के विज्ञापन दिखा सकता है। Google सहित तृतीय-पक्ष विक्रेता पिछली विज़िट के आधार पर विज्ञापन दिखाने हेतु कुकीज़ का उपयोग कर सकते हैं।',
      s4P2Prefix:
        'EEA, UK, स्विट्ज़रलैंड और लागू क्षेत्रों में गैर-आवश्यक या व्यक्तिगत विज्ञापन कुकीज़ से पहले Google Consent Mode के तहत सहमति ली जाती है। आप व्यक्तिगत विज्ञापन को Google की',
      adSettingsLabel: 'विज्ञापन सेटिंग्स',
      s4P2Middle: 'या',
      naiLabel: 'Network Advertising Initiative ऑप्ट-आउट',
      s4P2Suffix: ' से बंद कर सकते हैं। हम व्यक्तिगत डेटा नहीं बेचते और न ही उपयोगकर्ता फाइलें सहेजते हैं।',
      s5Title: '5. स्टैटिक होस्टिंग और वेब फ़ॉन्ट्स',
      s5Body:
        'स्टैटिक वेबसाइट संसाधन और वेब फ़ॉन्ट्स (Google Fonts) मानक HTTPS के माध्यम से लोड होते हैं, जहाँ होस्टिंग या CDN स्तर पर IP पता व ब्राउज़र विवरण जैसे सामान्य एक्सेस लॉग दर्ज हो सकते हैं।',
    },
    terms: {
      breadcrumb: 'उपयोग की शर्तें',
      title: 'उपयोग की शर्तें — ImageCompressPlus',
      description:
        'ImageCompressPlus पर उपलब्ध निःशुल्क ब्राउज़र इमेज कम्प्रेशन, रीसाइज़िंग और गाइड्स के उपयोग संबंधी शर्तें।',
      h1: 'उपयोग की शर्तें',
      effectiveDate: 'प्रभावी तिथि: 1 दिसंबर 2026',
      sections: [
        {
          heading: '1. शर्तों की स्वीकृति',
          body: 'ImageCompressPlus का उपयोग करके आप इन शर्तों से सहमत होते हैं। यदि आप सहमत नहीं हैं, तो कृपया वेबसाइट का उपयोग बंद करें।',
        },
        {
          heading: '2. अनुमत उपयोग',
          body: 'यह सेवा व्यक्तिगत, शैक्षणिक और व्यावसायिक उपयोग के लिए निःशुल्क ब्राउज़र टूल प्रदान करती है। आपके द्वारा प्रोसेस की गई इमेज का स्वामित्व और कॉपीराइट पूरी तरह आपका रहता है।',
        },
        {
          heading: '3. सटीक बाइट आकार की कोई गारंटी नहीं',
          body: 'इंजन बार-बार क्वालिटी व स्केलिंग आज़माकर लक्ष्य आकार के करीब पहुँचता है, लेकिन अंतिम बाइट आकार इमेज की जटिलता और ब्राउज़र एन्कोडर पर निर्भर करता है। किसी पोर्टल पर अपलोड से पहले प्रीव्यू अवश्य जांचें।',
        },
        {
          heading: '4. सेवा उपलब्धता',
          body: 'सभी टूल्स और लेख "जैसा है" आधार पर बिना किसी वारंटी के प्रदान किए जाते हैं और इन्हें कभी भी अद्यतन किया जा सकता है।',
        },
      ],
    },
    disclaimer: {
      breadcrumb: 'अस्वीकरण',
      title: 'अस्वीकरण — ImageCompressPlus',
      description:
        'इमेज क्वालिटी बैकअप, आवेदन पोर्टल नियमों और तृतीय-पक्ष ट्रेडमार्क से संबंधित महत्वपूर्ण तकनीकी अस्वीकरण।',
      h1: 'अस्वीकरण',
      effectiveDate: 'प्रभावी तिथि: 1 दिसंबर 2026',
      sections: [
        {
          heading: '1. इमेज क्वालिटी और बैकअप',
          body: 'लॉसी कम्प्रेशन (JPG और लॉसी WebP) तथा रिज़ॉल्यूशन बदलने से पिक्सेल जानकारी स्थायी रूप से घटती है। मूल फाइलों को बदलने या हटाने से पहले हमेशा बैकअप रखें।',
        },
        {
          heading: '2. पोर्टल और प्लेटफ़ॉर्म नियम',
          body: 'KB आकार और पिक्सेल आयाम से जुड़े सुझाव सामान्य मार्गदर्शन हैं। अंतिम जमा करने से पहले संबंधित वेबसाइट या भर्ती पोर्टल के वर्तमान नियम अवश्य सत्यापित करें।',
        },
        {
          heading: '3. तृतीय-पक्ष ट्रेडमार्क',
          body: 'WordPress, Shopify, WooCommerce, Windows, macOS, iPhone या Android जैसे नाम केवल विवरण हेतु हैं। ImageCompressPlus एक स्वतंत्र सेवा है और इन कंपनियों से संबद्ध नहीं है।',
        },
      ],
    },
  },
  ar: {
    homeLabel: 'الرئيسية',
    about: {
      breadcrumb: 'حول الموقع',
      title: 'حول ImageCompressPlus — ضغط الصور محليًا في المتصفح',
      description:
        'تعرّف على ImageCompressPlus، أداتنا المجانية التي تعمل 100% داخل المتصفح لضغط الصور إلى حجم محدد بالكيلوبايت أو الميجابايت دون رفع ملفات.',
      h1: 'حول ImageCompressPlus',
      intro:
        'صُمم ImageCompressPlus لحل مشكلة يومية عملية: ضغط الصور إلى حدود محددة بالكيلوبايت أو الميجابايت بوضوح وصدق وخصوصية كاملة داخل متصفحك.',
      whyHeading: 'لماذا أنشأنا أداة متخصصة للحجم المستهدف',
      whyP1:
        'تطلب معظم المواقع تخمين نسبة جودة عشوائية أو رفع صورك الشخصية ووثائقك إلى خوادم خارجية لمجرد الالتزام بحد 50 كيلوبايت أو 100 كيلوبايت.',
      whyP2: 'اعتمدنا في بناء ImageCompressPlus على ثلاثة مبادئ هندسية أساسية:',
      principles: [
        {
          label: 'دقة الحجم المستهدف:',
          body: 'بدلاً من تجربة جودة واحدة، يبحث محرك الضغط تكراريًا عن أعلى وضوح بصري يناسب الحد المطلوب بالكيلوبايت أو الميجابايت.',
        },
        {
          label: 'خصوصية مدمجة في البنية:',
          body: 'تتم كل عملية معالجة محليًا عبر واجهات المتصفح (HTML5 Canvas وOffscreenCanvas وWeb Workers)، ولا يستقبل أي خادم صورك إطلاقًا.',
        },
        {
          label: 'شفافية تقنية واضحة:',
          body: 'عندما يستحيل بلوغ حجم معين دون تشويه حاد أو تغيير الصيغة (مثل ضغط صورة PNG بدقة 4K إلى 10 كيلوبايت)، نوضح السبب بدلاً من إظهار نتائج مضللة.',
        },
      ],
      archHeading: 'الصيغ المدعومة وبنية التشغيل المحلي',
      archP1:
        'يدعم الموقع صيغ JPG وJPEG وPNG (مع تحسين اختياري للوحة الألوان) وWebP وAVIF (مع بديل WebP عند عدم الدعم) وتصغير SVG محليًا وتحويل BMP وصور GIF الثابتة. يتم فحص التوقيعات الثنائية ومعالجة الدفعات محليًا.',
      archP2:
        'تعتمد جداول الحجم ونسب الضغط المنشورة في الأدلة على اختبارات ترميز فعلية وتوضح بصدق ما إذا كان الهدف قد تحقق مباشرة أو تطلب تصغير الأبعاد.',
      transparencyHeading: 'تشغيل مستقل وتواصل مباشر',
      transparencyP1:
        'يُدار ImageCompressPlus كأداة ويب مستقلة دون حسابات مستخدمين ودون خوادم لرفع الملفات ودون عناوين شركات وهمية. للاستفسارات والدعم راسلنا عبر support@imagecompressplus.com.',
      links: {
        compressor: 'فتح أداة الضغط ←',
        guides: 'قراءة الأدلة التقنية ←',
        benchmarks: 'اختبارات قياس الضغط ←',
        privacy: 'سياسة الخصوصية ←',
        contact: 'اتصل بنا ←',
      },
    },
    contact: {
      breadcrumb: 'اتصل بنا',
      title: 'اتصل بنا — الدعم والملاحظات | ImageCompressPlus',
      description:
        'تواصل مع ImageCompressPlus للإبلاغ عن مشكلات المتصفح أو إرسال مقترحات الميزات أو الاستفسارات القانونية.',
      h1: 'اتصل بنا',
      introPrefix:
        'هل لديك ملاحظة أو واجهت مشكلة ترميز في متصفح محدد أو ترغب في اقتراح دليل؟ أرسل رسالة أدناه أو راسلنا مباشرة على',
      introSuffix: '.',
      sectionHeading: 'إرسال استفسار مباشر',
      sectionLead:
        'يرجى ذكر اسم المتصفح وصيغة الصورة والحجم المطلوب عند الإبلاغ عن خطأ تقني، وتجنب إرفاق أي صور أو مستندات خاصة.',
      nameLabel: 'الاسم',
      namePlaceholder: 'أحمد حسن',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'الموضوع',
      topics: {
        bug: 'الإبلاغ عن خطأ / توافق المتصفح',
        feature: 'طلب ميزة جديدة',
        privacy: 'الخصوصية / استفسار قانوني',
        general: 'ملاحظات عامة',
      },
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اشرح سؤالك أو بيئة المتصفح لديك (لا ترفق صورًا خاصة هنا).',
      submitLabel: 'تجهيز رسالة البريد',
      clientNotePrefix:
        'لأن ImageCompressPlus يعمل دون خادم خلفي، يتحقق النموذج من الرسالة محليًا ثم يفتح تطبيق البريد موجّهًا إلى',
      errorInvalid: 'يرجى إدخال الاسم وبريد إلكتروني صحيح ورسالة لا تقل عن 10 أحرف.',
      successPrefix: 'تم التحقق من الرسالة! سيُفتح تطبيق البريد موجّهًا إلى',
    },
    privacy: {
      breadcrumb: 'سياسة الخصوصية',
      title: 'سياسة الخصوصية — ImageCompressPlus',
      description:
        'كيف يعالج ImageCompressPlus الصور محليًا بنسبة 100% دون رفعها إلى أي خادم، إضافة إلى تفاصيل ملفات الارتباط والقياس والإعلانات.',
      h1: 'سياسة الخصوصية',
      effectiveDate: 'تاريخ السريان: 1 ديسمبر 2026',
      s1Title: '1. معالجة محلية بالكامل داخل المتصفح',
      s1Body:
        'يعالج ImageCompressPlus جميع الصور المختارة حصرًا داخل متصفحك باستخدام واجهات الويب المحلية (Canvas API وOffscreenCanvas وWeb Workers وFile/Blob). لا نُشغّل أي خادم لمعالجة الملفات، ولا تُرفع صورك أو محتواها أو أسماء ملفاتها إلى خوادمنا أو تُخزَّن عليها.',
      s2Title: '2. البيانات الشخصية والحسابات',
      s2BodyPrefix: 'لا يلزم إنشاء حساب لاستخدام ImageCompressPlus. إذا تواصلت معنا طوعًا عبر البريد (',
      s2BodySuffix: ') فإننا نستخدم عنوانك للرد على رسالتك فقط.',
      s3Title: '3. الإحصاءات والقياس',
      s3Body:
        'عند تفعيل القياس المعتمد على الموافقة، قد تُسجَّل أحداث مجمعة غير شخصية فقط (مثل نوع الصيغة أو نجاح الضغط). لا نرسل أبدًا بيانات الصور أو المعاينات أو أسماء الملفات.',
      s4Title: '4. الإعلانات وملفات الارتباط (Google AdSense)',
      s4P1:
        'قد يعرض الموقع إعلانات من Google AdSense عند تفعيله. تستخدم جهات خارجية، بما فيها Google، ملفات ارتباط لعرض الإعلانات استنادًا إلى الزيارات السابقة.',
      s4P2Prefix:
        'تُعرض خيارات الموافقة للزوار في المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا والمناطق المشمولة عبر Google Consent Mode قبل تفعيل ملفات الارتباط غير الأساسية. يمكنك إيقاف الإعلانات المخصصة عبر',
      adSettingsLabel: 'إعدادات إعلانات Google',
      s4P2Middle: 'أو',
      naiLabel: 'صفحة إلغاء الاشتراك في NAI',
      s4P2Suffix: '. نحن لا نبيع بيانات شخصية ولا نخزن ملفات المستخدمين.',
      s5Title: '5. الاستضافة الثابتة والخطوط',
      s5Body:
        'تُحمَّل ملفات الموقع الثابتة وخطوط الويب (Google Fonts) عبر اتصال HTTPS قياسي، ما قد ينتج عنه تسجيل معلومات تقنية اعتيادية مثل عنوان IP ومُعرّف المتصفح على مستوى الاستضافة أو شبكة التوزيع.',
    },
    terms: {
      breadcrumb: 'شروط الاستخدام',
      title: 'شروط الاستخدام — ImageCompressPlus',
      description:
        'الشروط المنظمة لاستخدام أدوات ضغط الصور وتغيير أبعادها والموارد التعليمية المجانية على ImageCompressPlus.',
      h1: 'شروط الاستخدام',
      effectiveDate: 'تاريخ السريان: 1 ديسمبر 2026',
      sections: [
        {
          heading: '1. قبول الشروط',
          body: 'بدخولك إلى ImageCompressPlus أو استخدامه فإنك توافق على شروط الاستخدام هذه. إذا لم توافق، يُرجى التوقف عن استخدام الموقع.',
        },
        {
          heading: '2. الاستخدام المسموح',
          body: 'يوفر الموقع أدوات مجانية في المتصفح للأغراض الشخصية والتعليمية والتجارية، وتحتفظ بكامل ملكيتك وحقوق النشر لصورك التي تعالجها.',
        },
        {
          heading: '3. عدم ضمان حجم بايت مطابق تمامًا',
          body: 'يسعى المحرك عبر التحسين التكراري والتصغير الاختياري للاقتراب من الحجم المطلوب، غير أن النتيجة الدقيقة تعتمد على تعقيد الصورة والصيغة وتنفيذ المتصفح. راجع المعاينة دائمًا قبل رفع الملفات لأي منصة.',
        },
        {
          heading: '4. توفر الخدمة',
          body: 'تُقدَّم الأدوات والمقالات «كما هي» دون ضمانات، ونحتفظ بحق تحديث الميزات أو الصيغ المدعومة في أي وقت.',
        },
      ],
    },
    disclaimer: {
      breadcrumb: 'إخلاء المسؤولية',
      title: 'إخلاء المسؤولية — ImageCompressPlus',
      description:
        'ملاحظات تقنية حول النسخ الاحتياطي للصور ومتطلبات البوابات الإلكترونية والعلامات التجارية لأطراف ثالثة.',
      h1: 'إخلاء المسؤولية',
      effectiveDate: 'تاريخ السريان: 1 ديسمبر 2026',
      sections: [
        {
          heading: '1. جودة الصورة والنسخ الاحتياطية',
          body: 'يؤدي الضغط الفاقد للبيانات (JPG وWebP الفاقد) وتقليل الأبعاد إلى إزالة بيانات بكسلات بشكل دائم. احتفظ دائمًا بنسخة احتياطية من ملفاتك الأصلية.',
        },
        {
          heading: '2. متطلبات البوابات والمنصات',
          body: 'الإرشادات المتعلقة بحدود الكيلوبايت والأبعاد للمواقع والمتاجر وبوابات التقديم عامة؛ تحقق دائمًا من المتطلبات الحالية للجهة المستقبلة قبل الإرسال النهائي.',
        },
        {
          heading: '3. العلامات التجارية للغير',
          body: 'ترد أسماء مثل WordPress وShopify وWooCommerce وWindows وmacOS وiPhone وAndroid لأغراض التوضيح فقط. ImageCompressPlus أداة مستقلة غير تابعة لتلك الشركات.',
        },
      ],
    },
  },
  id: {
    homeLabel: 'Beranda',
    about: {
      breadcrumb: 'Tentang Kami',
      title: 'Tentang ImageCompressPlus — Kompresi Gambar Lokal di Browser',
      description:
        'Kenali ImageCompressPlus, alat gratis 100% berbasis browser untuk mengompres gambar ke ukuran KB atau MB tertentu tanpa unggah ke server.',
      h1: 'Tentang ImageCompressPlus',
      intro:
        'ImageCompressPlus dibuat untuk menyelesaikan kebutuhan praktis sehari-hari: mengecilkan gambar ke batas KB atau MB secara bersih, jujur, dan privat langsung di browser Anda.',
      whyHeading: 'Mengapa Kami Membangun Alat Khusus Ukuran Target',
      whyP1:
        'Sebagian besar situs mengharuskan pengguna menebak slider kualitas atau mengunggah foto pribadi, pindaian paspor, dan aset bisnis ke server jauh hanya demi batas formulir 50 KB atau 100 KB.',
      whyP2: 'Kami merancang ImageCompressPlus di atas tiga prinsip teknis:',
      principles: [
        {
          label: 'Presisi Ukuran Target:',
          body: 'Alih-alih sekali tebak, mesin kami mencari secara iteratif ketajaman visual tertinggi yang muat dalam batas KB/MB pilihan Anda.',
        },
        {
          label: 'Privasi Lewat Arsitektur:',
          body: 'Semua pemrosesan piksel berjalan lokal memakai API browser (HTML5 Canvas, OffscreenCanvas, dan Web Workers). Tidak ada server backend yang menerima gambar Anda.',
        },
        {
          label: 'Kejujuran Teknis:',
          body: 'Bila target tidak bisa dicapai tanpa penurunan mutu ekstrem atau konversi format (seperti PNG 4K ke 10 KB), kami jelaskan alasannya secara jujur.',
        },
      ],
      archHeading: 'Format yang Didukung & Arsitektur Browser',
      archP1:
        'ImageCompressPlus mendukung JPG/JPEG, PNG (termasuk optimasi palet warna opsional), WebP, AVIF (dengan fallback WebP di browser yang belum mendukung), minifikasi SVG lokal, konversi BMP, serta GIF statis satu frame. Pemeriksaan magic-byte dan antrean batch berjalan lokal.',
      archP2:
        'Patokan ukuran dan rasio dalam panduan kami diverifikasi dari pengujian encoder nyata serta selalu menampilkan status pencapaian target secara transparan.',
      transparencyHeading: 'Pengelolaan Independen & Dukungan Langsung',
      transparencyP1:
        'ImageCompressPlus dikelola sebagai utilitas web independen tanpa akun pengguna, tanpa server unggahan, dan tanpa alamat kantor maupun profil penulis rekaan. Hubungi kami di support@imagecompressplus.com.',
      links: {
        compressor: 'Buka Kompresor →',
        guides: 'Baca Panduan Optimasi →',
        benchmarks: 'Benchmark Kompresi →',
        privacy: 'Baca Kebijakan Privasi →',
        contact: 'Hubungi Kami →',
      },
    },
    contact: {
      breadcrumb: 'Kontak',
      title: 'Hubungi ImageCompressPlus — Dukungan & Masukan',
      description:
        'Hubungi ImageCompressPlus untuk laporan kendala browser, masukan aksesibilitas, permintaan fitur, atau pertanyaan umum.',
      h1: 'Hubungi Kami',
      introPrefix:
        'Punya masukan, menemukan kendala di browser tertentu, atau ingin mengusulkan panduan? Kirim pesan di bawah atau hubungi langsung ke',
      introSuffix: '.',
      sectionHeading: 'Kirim Pertanyaan Langsung',
      sectionLead:
        'Sertakan nama browser, format gambar, dan target KB/MB saat melaporkan kendala teknis. Jangan pernah melampirkan dokumen atau foto pribadi.',
      nameLabel: 'Nama Anda',
      namePlaceholder: 'Budi Santoso',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'anda@contoh.com',
      topicLabel: 'Topik',
      topics: {
        bug: 'Laporan Bug / Kompatibilitas Browser',
        feature: 'Permintaan Fitur',
        privacy: 'Privasi / Pertanyaan Hukum',
        general: 'Masukan Umum',
      },
      messageLabel: 'Pesan',
      messagePlaceholder:
        'Jelaskan pertanyaan atau lingkungan browser Anda (jangan lampirkan gambar pribadi).',
      submitLabel: 'Siapkan Pesan Email',
      clientNotePrefix:
        'Karena ImageCompressPlus berjalan tanpa server backend, pengiriman memvalidasi pesan secara lokal dan membuka aplikasi email Anda menuju',
      errorInvalid: 'Masukkan nama, alamat email yang valid, serta pesan minimal 10 karakter.',
      successPrefix: 'Pesan tervalidasi! Aplikasi email Anda akan terbuka menuju',
    },
    privacy: {
      breadcrumb: 'Kebijakan Privasi',
      title: 'Kebijakan Privasi — ImageCompressPlus',
      description:
        'Penjelasan bagaimana ImageCompressPlus memproses gambar 100% lokal di browser tanpa unggah server, beserta info cookie, analitik, dan iklan.',
      h1: 'Kebijakan Privasi',
      effectiveDate: 'Berlaku sejak: 1 Desember 2026',
      s1Title: '1. Pemrosesan Lokal Khusus di Browser',
      s1Body:
        'ImageCompressPlus memproses semua gambar yang dipilih secara eksklusif di dalam browser Anda memakai Web API sisi klien (Canvas API, OffscreenCanvas, Web Workers, dan File/Blob). Kami tidak mengoperasikan server pemrosesan file; gambar, isi visual, dan nama file Anda tidak pernah diunggah atau disimpan di server kami.',
      s2Title: '2. Data Pribadi & Akun',
      s2BodyPrefix:
        'Anda tidak perlu mendaftar atau membuat akun untuk menggunakan ImageCompressPlus. Jika Anda menghubungi kami melalui email (',
      s2BodySuffix: '), alamat email hanya dipakai untuk membalas pertanyaan Anda.',
      s3Title: '3. Analitik & Pengukuran',
      s3Body:
        'Bila analitik berbasis persetujuan aktif, hanya peristiwa agregat non-pribadi (seperti kategori format atau status keberhasilan kompresi) yang dapat dicatat. Kami tidak pernah mengirim data gambar, pratinjau, atau nama file.',
      s4Title: '4. Iklan & Cookie (Google AdSense)',
      s4P1:
        'ImageCompressPlus dapat menampilkan iklan dari Google AdSense saat aktif. Vendor pihak ketiga, termasuk Google, memakai cookie untuk menayangkan iklan berdasarkan kunjungan sebelumnya.',
      s4P2Prefix:
        'Pengunjung di EEA, Inggris, Swiss, dan wilayah terkait memperoleh pilihan persetujuan Google Consent Mode sebelum cookie non-esensial diaktifkan. Anda dapat menonaktifkan iklan terpersonalisasi melalui',
      adSettingsLabel: 'Pengaturan Iklan Google',
      s4P2Middle: 'atau',
      naiLabel: 'Opt-Out Network Advertising Initiative',
      s4P2Suffix: '. Kami tidak menjual data pribadi maupun menyimpan file pengguna.',
      s5Title: '5. Hosting Statis & Font Web',
      s5Body:
        'Aset situs statis dan font web (Google Fonts) dimuat melalui HTTPS standar, yang dapat mencatat informasi akses teknis umum seperti alamat IP dan user-agent di lapisan hosting atau CDN.',
    },
    terms: {
      breadcrumb: 'Ketentuan Penggunaan',
      title: 'Ketentuan Penggunaan — ImageCompressPlus',
      description:
        'Ketentuan penggunaan untuk alat kompresi gambar, ubah ukuran, dan materi edukasi gratis di ImageCompressPlus.',
      h1: 'Ketentuan Penggunaan',
      effectiveDate: 'Berlaku sejak: 1 Desember 2026',
      sections: [
        {
          heading: '1. Penerimaan Ketentuan',
          body: 'Dengan mengakses atau menggunakan ImageCompressPlus, Anda menyetujui Ketentuan Penggunaan ini. Jika tidak setuju, silakan hentikan penggunaan situs.',
        },
        {
          heading: '2. Penggunaan yang Diizinkan',
          body: 'ImageCompressPlus menyediakan alat kompresi dan ubah ukuran gratis di browser untuk kebutuhan pribadi, pendidikan, dan komersial. Anda tetap memegang penuh kepemilikan dan hak cipta gambar Anda.',
        },
        {
          heading: '3. Tanpa Jaminan Ukuran Byte Persis',
          body: 'Meskipun mesin mengoptimalkan kualitas dan penskalaan opsional untuk mendekati ukuran target, hasil byte pasti bergantung pada detail gambar, format, dan encoder browser. Selalu periksa pratinjau sebelum mengunggah ke portal lain.',
        },
        {
          heading: '4. Ketersediaan Layanan',
          body: 'Seluruh alat dan artikel disediakan "sebagaimana adanya" tanpa jaminan apa pun dan dapat diperbarui sewaktu-waktu.',
        },
      ],
    },
    disclaimer: {
      breadcrumb: 'Penafian',
      title: 'Penafian — ImageCompressPlus',
      description:
        'Informasi mengenai cadangan file asli, batas portal pendaftaran, dan merek dagang pihak ketiga di ImageCompressPlus.',
      h1: 'Penafian',
      effectiveDate: 'Berlaku sejak: 1 Desember 2026',
      sections: [
        {
          heading: '1. Kualitas Gambar & Cadangan',
          body: 'Kompresi lossy (JPG dan WebP lossy) serta perubahan dimensi menghapus data piksel secara permanen. Selalu simpan salinan cadangan file asli sebelum menimpa atau menghapusnya.',
        },
        {
          heading: '2. Persyaratan Portal & Platform',
          body: 'Panduan ukuran KB dan dimensi piksel untuk situs web, toko online, atau formulir pendaftaran bersifat umum. Pastikan selalu mengecek aturan terbaru di portal tujuan.',
        },
        {
          heading: '3. Merek Dagang Pihak Ketiga',
          body: 'Penyebutan platform atau sistem seperti WordPress, Shopify, WooCommerce, Windows, macOS, iPhone, atau Android semata-mata untuk referensi edukasi. ImageCompressPlus adalah utilitas independen tanpa afiliasi resmi.',
        },
      ],
    },
  },
};

export function getTrustPagesCopy(locale: LocaleCode): TrustPagesLocaleCopy {
  return TRUST_PAGES_I18N[locale] ?? TRUST_PAGES_I18N.en;
}
