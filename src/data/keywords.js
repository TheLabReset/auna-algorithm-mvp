// Keywords y hashtags para Auna. Planes de salud y red de clínicas Lima
// Configuración completa para búsquedas y monitoreo social
// Nota: nombres de exports (KEYWORDS_FITZONE, HASHTAGS_FITZONE, FITNESS_SOURCES,
// SEDES_FITZONE) son históricos del template y se mantienen por compatibilidad.

export const KEYWORDS_FITZONE = {
  // Marca Auna
  marca: [
    'auna',
    'auna salud',
    'auna peru',
    'auna planes de salud',
    'oncosalud',
    'oncosalud planes',
    'clinica delgado',
    'dr auna',
    'auna afiliacion',
    'auna opiniones',
  ],

  // Keywords de categoría (planes de salud y aseguramiento)
  categoria: [
    'plan de salud',
    'seguro de salud',
    'seguro medico familiar',
    'plan de salud familiar',
    'clinica en lima',
    'plan oncologico',
    'seguro contra cancer',
    'plan de salud precio',
    'afiliarse a un plan de salud',
    'eps en peru',
  ],

  // Intención de compra alta
  intencion: [
    'afiliarse a oncosalud',
    'cotizar plan de salud',
    'mejor plan de salud familiar lima',
    'precio plan de salud auna',
    'plan de salud con maternidad',
    'plan de salud sin carencia',
    'contratar seguro medico',
    'plan oncologico precio',
    'telemedicina precio peru',
    'plan de salud para mis padres',
  ],

  // Keywords de producto/uso
  servicios: [
    'planes auna salud',
    'oncosalud plan oncologico',
    'dr auna telemedicina',
    'chequeo preventivo',
    'plan maternidad clinica',
    'consulta por especialidad',
    'emergencia 24 horas clinica',
    'teleconsulta medica',
    'plan de salud senior',
    'cobertura ambulatoria',
  ],

  // Competencia
  competidores: [
    'sanna',
    'clinica internacional',
    'clinica ricardo palma',
    'clinica anglo americana',
    'clinica san felipe',
    'clinica aviva',
    'pacifico eps',
    'rimac eps',
    'plansalud ricardo palma',
    'anglo salud',
  ],

  // Categorías de uso
  disciplinas: [
    'plan de salud para la familia',
    'seguro de salud individual',
    'plan de salud para empresas',
    'plan oncologico familiar',
    'plan de salud para adulto mayor',
    'chequeo ejecutivo',
    'plan maternidad y pediatria',
    'cobertura de emergencias',
    'telemedicina familiar',
    'prevencion y bienestar',
  ],

  // Resultados / educación
  resultados: [
    'como funciona un plan de salud',
    'que cubre oncosalud',
    'que es periodo de carencia',
    'diferencia eps y plan de salud',
    'como afiliarme a auna',
    'que incluye dr auna',
    'chequeos preventivos recomendados',
    'detección temprana de cancer',
    'comparativa planes de salud peru',
    'beneficios de un plan de salud',
  ],

  // Geografías Lima
  geografias: [
    'clinica miraflores',
    'clinica san isidro',
    'clinica san borja',
    'clinica bellavista callao',
    'plan de salud surco',
    'clinica jesus maria',
    'clinica la molina',
    'plan de salud san miguel',
    'oncosalud san borja',
    'clinica lima',
  ],
};

export const HASHTAGS_FITZONE = {
  // Core (usar siempre)
  core: [
    '#Auna',
    '#AunaSalud',
    '#Oncosalud',
    '#DrAuna',
    '#CuidarTuSalud',
    '#PrevenciónAuna',
    '#SaludParaTuFamilia',
  ],

  // Engagement (rotar)
  engagement: [
    '#fyp',
    '#parati',
    '#viralperu',
    '#trendingperu',
    '#fypシ',
    '#xyzbca',
  ],

  // Nicho salud / bienestar (subkey histórico fitness, no renombrar)
  fitness: [
    '#Salud',
    '#Prevención',
    '#SaludFamiliar',
    '#Bienestar',
    '#Oncología',
    '#Telemedicina',
    '#ChequeoPreventivo',
    '#CuidaTuSalud',
    '#SaludPeru',
    '#VidaSana',
  ],

  // Local Perú
  local: [
    '#Peru',
    '#Lima',
    '#LimaPeru',
    '#Miraflores',
    '#SanIsidro',
    '#SanBorja',
    '#LimaSalud',
    '#PeruSaludable',
  ],

  // Categorías de uso
  disciplinas: [
    '#PlanDeSalud',
    '#SeguroDeSalud',
    '#PlanOncológico',
    '#SaludDeLaMujer',
    '#Maternidad',
    '#Pediatría',
    '#AdultoMayor',
    '#EmergenciasSalud',
    '#ChequeoMédico',
    '#SaludDigital',
  ],

  // Casos de uso / situaciones
  transformaciones: [
    '#TestimonioAuna',
    '#StoryTime',
    '#MiHistoriaDeSalud',
    '#PacientesAuna',
    '#PrevenirEsCuidar',
    '#SaludEnInvierno',
    '#PropósitosSaludables',
    '#TranquilidadParaTuFamilia',
  ],

  // Motivación / lifestyle de salud
  motivacion: [
    '#TuSaludPrimero',
    '#FamiliaSaludable',
    '#CuidadoCercano',
    '#VivirSano',
    '#PrevenciónEsSalud',
    '#PazMental',
    '#SaludInteligente',
    '#TecnologíaQueCuida',
  ],

  // Competencia (monitoreo)
  competencia: [
    '#Sanna',
    '#ClínicaInternacional',
    '#ClínicaRicardoPalma',
    '#AngloAmericana',
    '#ClínicaSanFelipe',
    '#ClínicaAviva',
    '#Pacífico',
  ],
};

// Combinar todos los hashtags
export const ALL_HASHTAGS = [
  ...HASHTAGS_FITZONE.core,
  ...HASHTAGS_FITZONE.fitness,
  ...HASHTAGS_FITZONE.local,
  ...HASHTAGS_FITZONE.disciplinas,
  ...HASHTAGS_FITZONE.transformaciones,
];

// Combinar keywords para Google Trends
export const ALL_KEYWORDS = [
  ...KEYWORDS_FITZONE.marca,
  ...KEYWORDS_FITZONE.categoria,
  ...KEYWORDS_FITZONE.intencion,
  ...KEYWORDS_FITZONE.servicios,
];

// Keywords de alta intención
export const HIGH_INTENT_KEYWORDS = [
  ...KEYWORDS_FITZONE.intencion,
  'cotizar plan de salud auna lima',
  'afiliarse a oncosalud hoy',
  'mejor plan de salud familiar peru',
  'plan de salud sin periodo de carencia',
  'cambiar de eps a plan de salud',
  'plan de salud con cobertura oncológica',
];

// Configuración para Google Trends
export const GOOGLE_TRENDS_CONFIG = {
  keywords: ALL_KEYWORDS.slice(0, 15),
  region: 'PE',
  geo: {
    lima: 'PE-LIM',
  },
  category: 45, // Health > Health Conditions / Insurance
  timeframe: 'now 7-d',
  refreshInterval: 3600000,
};

// Configuración para TikTok
export const TIKTOK_CONFIG = {
  hashtags: [
    ...HASHTAGS_FITZONE.core,
    ...HASHTAGS_FITZONE.fitness.slice(0, 5),
    ...HASHTAGS_FITZONE.local.slice(0, 3),
  ],
  region: 'PE',
  metrics: ['views', 'likes', 'shares', 'comments'],
  trending_threshold: 10000,
  sounds: [
    { name: 'Las Limeñitas (orgullo limeño)', category: 'Local Perú' },
    { name: 'Audio calmado de bienestar (lo-fi)', category: 'Bienestar y prevención' },
    { name: 'Pelotero a la Bola (reedición)', category: 'Familia y salud' },
    { name: 'Voiceover narrativo PE salud', category: 'Storytime educativo' },
    { name: 'Audio motivacional cotidiano', category: 'Hábitos saludables' },
  ],
};

// Configuración para Meta (Facebook/Instagram)
export const META_CONFIG = {
  hashtags: [
    ...HASHTAGS_FITZONE.core,
    ...HASHTAGS_FITZONE.fitness,
    ...HASHTAGS_FITZONE.local,
  ],
  pages: [
    'Auna',
    'Oncosalud',
    'Sanna',
    'Clínica Internacional',
    'Clínica Ricardo Palma',
  ],
  groups: [
    'Mamás y papás primerizos Lima',
    'Salud y prevención Perú',
    'Familias saludables Lima',
    'Bienestar y vida sana Perú',
  ],
  interests: [
    'Health insurance',
    'Preventive healthcare',
    'Family health',
    'Wellness',
    'Telemedicine',
  ],
};

// Fuentes de información del sector salud Perú
export const FITNESS_SOURCES = [
  {
    name: 'INEI ENAHO - Estadísticas de salud y aseguramiento',
    url: 'https://www.gob.pe/inei',
    type: 'government',
    scraping: false,
  },
  {
    name: 'SUSALUD - Superintendencia Nacional de Salud',
    url: 'https://www.gob.pe/susalud',
    type: 'government',
    scraping: false,
  },
  {
    name: 'MINSA - Ministerio de Salud',
    url: 'https://www.gob.pe/minsa',
    type: 'government',
    scraping: true,
  },
  {
    name: 'Gestión - Sector salud y seguros',
    url: 'https://gestion.pe/economia/empresas',
    type: 'news',
    scraping: true,
  },
  {
    name: 'El Comercio - Salud y bienestar',
    url: 'https://elcomercio.pe/lima',
    type: 'news',
    scraping: true,
  },
];

// Sedes de la red Auna en Lima para monitoreo individual
export const SEDES_FITZONE = [
  {
    id: 1,
    nombre: 'Clínica Delgado Auna',
    slug: 'clinica-delgado-auna',
    distrito: 'Miraflores',
    keywords: ['clinica delgado', 'clinica miraflores', 'plan de salud miraflores'],
    hashtags: ['#ClínicaDelgado', '#Miraflores', '#Auna'],
  },
  {
    id: 2,
    nombre: 'Clínica Auna Bellavista',
    slug: 'clinica-auna-bellavista',
    distrito: 'Bellavista (Callao)',
    keywords: ['clinica bellavista', 'clinica callao', 'plan de salud callao'],
    hashtags: ['#Bellavista', '#Callao', '#Auna'],
  },
  {
    id: 3,
    nombre: 'Auna Guardia Civil',
    slug: 'auna-guardia-civil',
    distrito: 'San Borja',
    keywords: ['clinica san borja', 'auna guardia civil', 'plan de salud san borja'],
    hashtags: ['#SanBorja', '#Auna', '#Salud'],
  },
  {
    id: 4,
    nombre: 'Oncosalud San Borja',
    slug: 'oncosalud-san-borja',
    distrito: 'San Borja',
    keywords: ['oncosalud san borja', 'plan oncologico lima', 'prevencion cancer san borja'],
    hashtags: ['#Oncosalud', '#SanBorja', '#Prevención'],
  },
  {
    id: 5,
    nombre: 'Oncosalud San Isidro',
    slug: 'oncosalud-san-isidro',
    distrito: 'San Isidro',
    keywords: ['oncosalud san isidro', 'clinica oncologica san isidro', 'plan oncologico'],
    hashtags: ['#Oncosalud', '#SanIsidro', '#Oncología'],
  },
  {
    id: 6,
    nombre: 'Centro de Bienestar Auna',
    slug: 'centro-bienestar-auna',
    distrito: 'Miraflores',
    keywords: ['chequeo preventivo miraflores', 'centro de bienestar', 'vacunas adulto'],
    hashtags: ['#Bienestar', '#Prevención', '#Auna'],
  },
  {
    id: 7,
    nombre: 'Centro de Endocrinología y Metabolismo',
    slug: 'centro-endocrinologia-metabolismo',
    distrito: 'Miraflores',
    keywords: ['endocrinologia lima', 'metabolismo y diabetes', 'consulta endocrino'],
    hashtags: ['#Endocrinología', '#Salud', '#Auna'],
  },
  {
    id: 8,
    nombre: 'Red Oncológica Detección Temprana',
    slug: 'red-oncologica-deteccion-temprana',
    distrito: 'Miraflores',
    keywords: ['deteccion temprana cancer', 'despistaje oncologico', 'prevencion oncologica'],
    hashtags: ['#DetecciónTemprana', '#Prevención', '#Oncosalud'],
  },
  {
    id: 9,
    nombre: 'Radioncología Auna',
    slug: 'radioncologia-auna',
    distrito: 'San Isidro',
    keywords: ['radioterapia lima', 'radioncologia', 'tratamiento oncologico san isidro'],
    hashtags: ['#Radioncología', '#Oncología', '#Auna'],
  },
];

export default {
  KEYWORDS_FITZONE,
  HASHTAGS_FITZONE,
  ALL_HASHTAGS,
  ALL_KEYWORDS,
  HIGH_INTENT_KEYWORDS,
  GOOGLE_TRENDS_CONFIG,
  TIKTOK_CONFIG,
  META_CONFIG,
  FITNESS_SOURCES,
  SEDES_FITZONE,
};
