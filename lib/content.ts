/**
 * Contenido institucional extraído del audit (HTML en socecol-content-audit/data/raw-html/).
 * Fuentes auditadas: historia.html, mision-y-vision.html, directiva.html, contacto.html
 */

/** Rutas internas del sitio — sin redirección al WordPress legacy. */
export const ROUTES = {
  home: "/",
  historia: "/historia",
  directiva: "/directiva",
  nosotros: "/#nosotros",
  investigacion: "/#investigacion",
  documentos: "/documentos",
  noticias: "/noticias",
  contacto: "/contacto",
} as const;

/** Copy de la subpágina del explorador de documentos. */
export const documentosPage = {
  eyebrow: "Archivo digital",
  title: "Explorador de documentos PDF",
  intro:
    "Consulta actas de reuniones, materiales de congresos y documentos estatutarios extraídos del sitio institucional. Los datos provienen del inventario auditado del sitio.",
} as const;

export const historia = {
  title: "Historia",
  subtitle:
    "Desde una sección de la Sociedad de Biología de Chile hasta una comunidad científica nacional de más de 200 socios.",
  paragraphs: [
    "La Sociedad de Ecología de Chile (SOCECOL) es una sociedad científica sin fines de lucro, cuyo nacimiento se remonta al año 1978 como una Sección de la Sociedad de Biología de Chile. En octubre de 1994 se establece legalmente como la Sociedad de Ecología de Chile, siendo su primer presidente el Dr. Carlos Moreno, de la Universidad Austral de Chile. Desde entonces, SOCECOL ha existido de manera ininterrumpida trabajando para el cumplimiento de su misión.",
    "En los últimos veinticinco años, las ciencias ecológicas han experimentado un gran desarrollo en nuestro país, ganando cada vez mayor reconocimiento dentro de la comunidad científica e incorporando un número creciente de investigadores. La creciente preocupación pública por los problemas ambientales y temas ecológicos en Chile plantea nuevos retos para SOCECOL. Asimismo, las políticas ambientales y de conservación de la biodiversidad requieren de la aplicación rigurosa del conocimiento científico. En consecuencia, SOCECOL también busca contribuir al desarrollo de los aspectos más profesionales de la ecología y a la educación ambiental.",
    "SOCECOL es una sociedad diversa, compuesta por investigadores, académicos, estudiantes y un gran número de profesionales, tanto del área ambiental como ONGs y otras organizaciones. Está conformada por un Directorio que se renueva cada dos años por votación de Socios y que consta de: un Presidente, un Vice-Presidente, un ex Presidente, un Secretario, un Tesorero y al menos 6 Directores. En la actualidad, consta de más de 200 socios, la mayoría de los cuales son ecólogos profesionales, pertenecientes al mundo académico, público o privado, nacional o internacional.",
  ],
  timeline: [
    {
      year: "1978",
      title: "Nacimiento como sección científica",
      description:
        "SOCECOL surge como Sección de Ecología dentro de la Sociedad de Biología de Chile, iniciando un camino de articulación de la disciplina en el país.",
    },
    {
      year: "1994",
      title: "Constitución legal",
      description:
        "Se establece legalmente como la Sociedad de Ecología de Chile. El Dr. Carlos Moreno, de la Universidad Austral de Chile, asume como primer presidente.",
    },
    {
      year: "2008",
      title: "Reuniones anuales",
      description:
        "A partir de este año, las Reuniones Anuales se consolidan también como una fuente de financiamiento institucional para la sociedad.",
    },
    {
      year: "Hoy",
      title: "Comunidad vigente",
      description:
        "Más de 200 socios ecólogos del ámbito académico, público y privado, con un directorio renovado bianualmente por votación de socios.",
    },
  ],
  estructuraDirectorio:
    "Presidente, Vice-Presidente, ex Presidente, Secretario, Tesorero y al menos 6 Directores, elegidos cada dos años por la asamblea de socios.",
  bannerImage: "/images/historia-banner.jpg",
  auditSource: "socecol-content-audit/data/raw-html/historia.html",
} as const;

export const misionVision = {
  mision:
    "Promover y estimular el desarrollo de las ciencias ecológicas en Chile, a través de investigaciones teóricas y experimentales, y en otras actividades que beneficien distintos intereses públicos, tales como protección del medio ambiente y educación.",
  vision:
    "Posicionar a SOCECOL en Chile y Latinoamérica, representando la voz corporativa de los ecólogos chilenos y promocionando activamente el desarrollo de las ciencias ecológicas de calidad e integradas tanto a nivel nacional como internacional.",
  metasFuturas: {
    intro:
      "SOCECOL, en conjunto con aliados estratégicos nacionales e internacionales, tanto públicos como privados espera:",
    items: [
      "establecer vínculos de cooperación con el mundo público y privado nacional, generando espacios de discusión de temas de interés común;",
      "fomentar la integración regional, a través de la realización de Reuniones de Ecología Tri-nacionales: Chile, Argentina y Brasil;",
      "fomentar el conocimiento de la disciplina a través de la difusión e integración de actividades societarias al resto de la sociedad civil.",
    ],
  },
  financiamiento: [
    "Cuotas societarias",
    "Donaciones de la Fundación Otero-Vizcarrondo, gestionados por la Fundación Neruda",
    "Donaciones de empresas a eventos específicos o permanentes",
    "De sus Reuniones Anuales (sólo a partir del año 2008)",
  ],
} as const;

export const contacto = {
  email: "secretariasocecol@gmail.com",
  emailLegacy: "contacto@socecol.cl",
} as const;

/** Canales oficiales de comunicación en redes sociales. */
export const socialLinks = {
  facebook: "https://web.facebook.com/p/SOCECOL-100068973891169/",
  x: "https://x.com/socecol",
} as const;

export type DirectivaTier = "principal" | "consejo" | "director";

export type DirectivaMiembro = {
  id: string;
  nombre: string;
  cargo: string;
  institucion: string;
  bio: string;
  imagen: string;
  email?: string;
  tier: DirectivaTier;
};

export const directivaMiembros: DirectivaMiembro[] = [
  {
    id: "leonel-sierralta",
    nombre: "Leonel Sierralta",
    cargo: "Presidente",
    institucion: "Pontificia Universidad Católica de Chile",
    bio: "Profesor de Biología y Ciencias Naturales, PUC. Master of Science, Instituto Agronómico Mediterráneo (IAMZ), Zaragoza, España. Estudios de doctorado en Ecología, PUC.",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2023/05/Leonel-Sierralta-1.jpg",
    tier: "principal",
  },
  {
    id: "aurora-gaxiola",
    nombre: "Aurora Gaxiola",
    cargo: "Vicepresidente",
    institucion:
      "Facultad de Ciencias Biológicas, Pontificia Universidad Católica de Chile",
    bio: "Doctora en Ecología de la Universidad de Cambridge. Actualmente es Profesora asistente de la Facultad de Ciencias Biológicas de la Pontificia Universidad Católica de Chile.",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2023/05/Aurora-Gaxiola.jpeg",
    tier: "principal",
  },
  {
    id: "angelica-casanova-katny",
    nombre: "Angélica Casanova-Katny",
    cargo: "Presidente Anterior",
    institucion: "Pontificia Universidad Católica de Chile",
    bio: "Profesora de CCNN y Biología de la Universidad Católica de Chile, Magister en Ciencias, con M. en Botánica y doctorada en la Universidad de Giessen, Alemania. Beca de Postdoctorado MECESUP (2004-2007).",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2023/05/angelica-casanova.jpg",
    tier: "consejo",
  },
  {
    id: "mauricio-soto",
    nombre: "Mauricio Soto",
    cargo: "Secretario – Director",
    institucion:
      "Universidad de Chile · Pontificia Universidad Católica de Chile",
    bio: "Magíster en Ciencias mención Zoología de la Universidad de Chile y Doctor en Ciencias Biológicas con mención en Ecología de la Pontificia Universidad Católica de Chile. Su línea de investigación se ha centrado en la Ecología Conductual.",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2025/04/mauricio-soto.jpg",
    tier: "consejo",
  },
  {
    id: "rafael-garcia",
    nombre: "Rafael García",
    cargo: "Director",
    institucion:
      "Universidad de Concepción · Laboratorio de Invasiones Biológicas (LIB)",
    bio: "Ingeniero Forestal y Doctor en Ciencias Forestales de la Universidad de Concepción. Actualmente es Director del Laboratorio de Invasiones Biológicas (LIB).",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2023/05/Rafael-Garcia-1024x925.jpg",
    tier: "director",
  },
  {
    id: "sara-rodriguez-san-martin",
    nombre: "Sara Rodríguez San Martín",
    cargo: "Directora",
    institucion: "Academia · Ecología marina",
    bio: "Bióloga marina y doctora en biología marina. Dicta clases para pre y post grado en temáticas de ecología marina y organismos parásitos.",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2025/04/Sara-M.-Rodriguez_sepia-1024x1024.jpg",
    tier: "director",
  },
  {
    id: "bernardo-broitman",
    nombre: "Bernardo Broitman",
    cargo: "Director",
    institucion: "Pontificia Universidad Católica de Chile",
    bio: "Licenciado en Ciencias Biológicas de la PUC y PhD en Ecología, Evolución y Biología Marina de la Universidad de California, Santa Barbara.",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2023/05/Bernardo-Broitman-807x1024.jpeg",
    tier: "director",
  },
  {
    id: "monica-ortiz",
    nombre: "Mónica Ortiz",
    cargo: "Directora",
    institucion:
      "University of Oregon · University of Copenhagen · Universität für Bodenkultur Wien",
    bio: "Bióloga (University of Oregon), Magister en Ciencias medioambientales y Agricultura (University of Copenhagen y Universität für Bodenkultur Wien).",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2025/04/Monica-Ortiz.png",
    tier: "director",
  },
  {
    id: "marco-lardies",
    nombre: "Marco Lardies",
    cargo: "Director",
    institucion:
      "Universidad Austral de Chile · Pontificia Universidad Católica de Chile",
    bio: "Biólogo marino de la Universidad Austral de Chile y Doctor en Ciencias Biológicas con mención en Ecología por la Pontificia Universidad Católica de Chile.",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2025/06/marco-antonio-lardies.jpg",
    tier: "director",
  },
  {
    id: "gisela-stotz",
    nombre: "Gisela Stotz",
    cargo: "Directora",
    institucion:
      "Instituto One Health, Universidad Andrés Bello",
    bio: "Bióloga de la Universidad de Concepción y Doctora en Ecología de la Universidad de Alberta, Canadá. Actualmente es académica del Instituto One Health de la Universidad Andrés Bello.",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2025/04/CIS-Gisela-Stotz-0576-2000x1333-1-1024x682.jpg",
    tier: "director",
  },
  {
    id: "sergio-navarrete",
    nombre: "Sergio Navarrete",
    cargo: "Director",
    institucion: "Ecología de comunidades marinas costeras",
    bio: "Dedicado al estudio de la dinámica y diversidad de comunidades marinas costeras y su influencia en los ecosistemas.",
    imagen:
      "https://www.socecol.cl/wp-content/uploads/2025/04/Captura-de-pantalla-2025-04-22-164157.png",
    tier: "director",
  },
];

export const directiva = {
  periodo: "2025-2026",
  intro:
    "El Comité Directivo para el período 2025-2026, está integrado por:",
  miembros: directivaMiembros,
  /** Nota: el HTML auditado no lista cargo de Tesorero para este período. */
  contactoSecretaria: contacto.email,
  get principales() {
    return directivaMiembros.filter((m) => m.tier === "principal");
  },
  get consejo() {
    return directivaMiembros.filter((m) => m.tier === "consejo");
  },
  get directores() {
    return directivaMiembros.filter((m) => m.tier === "director");
  },
  presidente: {
    nombre: "Leonel Sierralta",
    cargo: "Presidente",
  },
  vicepresidente: {
    nombre: "Aurora Gaxiola",
    cargo: "Vicepresidente",
  },
};

/** Ámbitos temáticos derivados del contenido auditado (misión, historia y perfiles de directiva). */
export const lineasInvestigacion = [
  {
    title: "Investigación teórica y experimental",
    description:
      "Promover y estimular el desarrollo de las ciencias ecológicas en Chile, a través de investigaciones teóricas y experimentales.",
    source: ROUTES.nosotros,
  },
  {
    title: "Protección del medio ambiente",
    description:
      "Actividades que beneficien distintos intereses públicos, tales como protección del medio ambiente, vinculadas al desarrollo riguroso del conocimiento científico.",
    source: ROUTES.nosotros,
  },
  {
    title: "Conservación de la biodiversidad",
    description:
      "Las políticas ambientales y de conservación de la biodiversidad requieren de la aplicación rigurosa del conocimiento científico, un desafío central para la sociedad.",
    source: ROUTES.historia,
  },
  {
    title: "Educación ambiental",
    description:
      "SOCECOL busca contribuir al desarrollo de los aspectos más profesionales de la ecología y a la educación ambiental, integrando actividades societarias a la sociedad civil.",
    source: ROUTES.historia,
  },
  {
    title: "Ecología marina y costera",
    description:
      "Estudio de la dinámica y diversidad de comunidades marinas costeras, ecología de organismos marinos y parásitos, ámbitos representados en la directiva vigente.",
    source: ROUTES.directiva,
  },
  {
    title: "Ecología conductual e invasiones biológicas",
    description:
      "Líneas de investigación en ecología conductual, invasiones biológicas y ecología de ecosistemas, presentes en la composición actual del directorio.",
    source: ROUTES.directiva,
  },
] as const;

export const SITE = {
  name: "SOCECOL - Sociedad de Ecología de Chile",
  shortName: "SOCECOL",
  description:
    "Sociedad científica sin fines de lucro dedicada al desarrollo de las ciencias ecológicas en Chile desde 1978. Reuniones anuales, membresía y documentos institucionales.",
  logoPath: "/logo/socecol-logo.png",
  /** Base URL para metadatos OG (configurable en producción). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
