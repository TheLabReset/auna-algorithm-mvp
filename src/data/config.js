// Configuración general de The Algorithm by Reset
// Textos, mensajes, secciones y configuración de UI

// ============================================================================
// BRAND CONFIGURATION - Configuración de producto y cliente
// ============================================================================
export const BRAND_CONFIG = {
  name: 'The Algorithm by Reset',
  tagline: 'Auna Health Intelligence Platform',
  subtitle: 'Optimización de inversión digital para Auna en afiliación a planes de salud',
  product: 'Campaña Auna Perú 2026',
  market: 'Perú (foco Lima Metropolitana)',
  client: 'Auna',
  agency: 'Reset Agency',
  isTemplate: false,
  version: '1.0.0',
  slogan: 'Una nueva forma de cuidar tu salud',
  founded: 1989,
};

// ============================================================================
// LAYER TITLES - Títulos y descripciones de las 4 capas
// ============================================================================
export const LAYER_CONFIG = {
  data: {
    id: 'data',
    name: 'Captura de Señales',
    subtitle: 'Monitoreo en tiempo real del ecosistema digital del sector salud y planes médicos',
    description: 'Búsqueda, Tendencia, Intención, Engagement',
    icon: 'Search',
    color: 'from-fitzone-orange to-fitzone-darkOrange',
  },
  decision: {
    id: 'decision',
    name: 'Inteligencia de Mercado',
    subtitle: 'Insights automáticos para optimizar la captación de afiliaciones y el tráfico web',
    description: 'Análisis y definición de estrategia',
    icon: 'Target',
    color: 'from-fitzone-darkOrange to-fitzone-electric',
  },
  execution: {
    id: 'execution',
    name: 'Activación Estratégica',
    subtitle: 'Distribución sugerida de presupuesto, red de sedes y contenido',
    description: 'Implementación en tiempo real',
    icon: 'Zap',
    color: 'from-fitzone-electric to-fitzone-lime',
  },
  optimization: {
    id: 'optimization',
    name: 'Performance & Optimización',
    subtitle: 'Resultados de afiliaciones en tiempo real y ajustes propuestos',
    description: 'Evaluación y redistribución',
    icon: 'TrendingUp',
    color: 'from-fitzone-lime to-fitzone-orange',
  },
};

// ============================================================================
// KEY MESSAGES - 5 pilares de comunicación Auna
// ============================================================================
export const KEY_MESSAGES = {
  red_integrada: {
    title: 'Red integrada de salud',
    message: 'Clínicas, centros médicos y especialistas conectados en una sola red de atención en Lima',
    description: 'Continuidad del cuidado en cada etapa de la vida',
  },
  prevencion_oncologica: {
    title: 'Respaldo oncológico con Oncosalud',
    message: 'Más de tres décadas de experiencia en prevención, detección temprana y tratamiento del cáncer',
    description: 'Tranquilidad ante el diagnóstico más sensible para las familias',
  },
  telemedicina: {
    title: 'Atención digital con Dr. Auna',
    message: 'Teleconsultas con médicos desde el celular, sin filas y con seguimiento en línea',
    description: 'Acceso ágil a la salud sin depender de la presencialidad',
  },
  cobertura_amplia: {
    title: 'Acceso amplio sin carencia',
    message: 'Cobertura en consultas, emergencias y especialidades disponible a las pocas horas de afiliarse',
    description: 'Respaldo desde el primer momento, sin largas esperas',
  },
  experiencia_humana: {
    title: 'Calidad Auna, cuidado cercano',
    message: 'Equipos de primer nivel con una experiencia centrada en la persona y su tiempo',
    description: 'Confianza y trato humano en cada punto de contacto',
  },
};

// ============================================================================
// DATA SOURCES - Configuración de fuentes de datos
// ============================================================================
export const DATA_SOURCES_CONFIG = {
  googleTrends: {
    enabled: true,
    name: 'Google Trends',
    description: 'Tendencias de búsqueda de planes de salud, clínicas y seguros médicos en tiempo real',
    icon: 'TrendingUp',
    color: 'text-fitzone-electric',
    bgColor: 'bg-fitzone-slate',
    region: 'PE',
    category: 'Health > Health Insurance',
    interval: 'hourly',
    status: 'active',
    geo: ['Lima', 'Callao', 'Lima Norte', 'Lima Sur'],
  },
  tiktok: {
    enabled: true,
    name: 'TikTok',
    description: 'Contenido viral de prevención, bienestar y testimonios de pacientes',
    icon: 'Video',
    color: 'text-fitzone-lime',
    bgColor: 'bg-fitzone-slate',
    scraping: 'public',
    status: 'active',
  },
  meta: {
    enabled: true,
    name: 'Meta Platforms',
    description: 'Facebook e Instagram insights del sector salud para familias y prevención',
    icon: 'Share2',
    color: 'text-fitzone-electric',
    bgColor: 'bg-fitzone-slate',
    platforms: ['Facebook', 'Instagram'],
    status: 'active',
  },
  youtube: {
    enabled: true,
    name: 'YouTube',
    description: 'Testimonios de pacientes, charlas médicas y contenido de prevención y bienestar',
    icon: 'Youtube',
    color: 'text-fitzone-orange',
    bgColor: 'bg-fitzone-slate',
    status: 'active',
  },
  sector: {
    enabled: true,
    name: 'Portales del Sector',
    description: 'INEI, SUSALUD, MINSA y reportes sectoriales de salud privada y aseguramiento',
    icon: 'Globe',
    color: 'text-fitzone-lime',
    bgColor: 'bg-fitzone-slate',
    sources: ['INEI ENAHO', 'SUSALUD', 'MINSA', 'APEIM'],
    status: 'active',
  },
  ga4: {
    enabled: false,
    name: 'Google Analytics 4',
    description: 'Tráfico web y solicitudes de afiliación en auna.org/pe',
    icon: 'BarChart3',
    color: 'text-fitzone-orange',
    bgColor: 'bg-fitzone-slate',
    mock_data: true,
    status: 'active',
  },
};

// ============================================================================
// CHANNELS - Canales de activación pagada
// ============================================================================
export const CHANNELS_CONFIG = {
  meta_ads: {
    name: 'Meta Ads',
    icon: 'Share2',
    color: 'text-fitzone-electric',
    bgColor: 'bg-fitzone-slate',
    primary_kpi: 'Afiliaciones y tráfico web',
    description: 'Facebook e Instagram con lead ads y Reels de prevención y bienestar',
    subchannels: ['Lead campaigns', 'Click to WhatsApp', 'Reels Ads'],
  },
  google_search: {
    name: 'Google Search',
    icon: 'Search',
    color: 'text-fitzone-lime',
    bgColor: 'bg-fitzone-slate',
    primary_kpi: 'Leads de alta intención',
    description: 'Campañas brand y categoría con keywords de planes de salud y clínicas',
  },
  google_display: {
    name: 'Google Display',
    icon: 'Monitor',
    color: 'text-fitzone-orange',
    bgColor: 'bg-fitzone-slate',
    primary_kpi: 'Remarketing y refuerzo',
    description: 'Red display contextual y remarketing de cierre de embudo',
  },
  youtube: {
    name: 'YouTube',
    icon: 'Youtube',
    color: 'text-fitzone-orange',
    bgColor: 'bg-fitzone-slate',
    primary_kpi: 'Awareness y consideración',
    description: 'TrueView for Action y Bumper Ads con piezas de testimonios y prevención',
  },
  tiktok_ads: {
    name: 'TikTok Ads',
    icon: 'Video',
    color: 'text-fitzone-lime',
    bgColor: 'bg-fitzone-slate',
    primary_kpi: 'Alcance segmento 28 a 45',
    description: 'Spark Ads y formato testimonial con creadores de bienestar y salud',
  },
};

// ============================================================================
// SEDES - Red de sedes y centros de Auna en Lima Metropolitana y Callao
// (clínicas, clínicas oncológicas Oncosalud y centros ambulatorios)
// ============================================================================
export const SEDES_CONFIG = [
  { id: 1, nombre: 'Clínica Delgado Auna', distrito: 'Miraflores', nse: 'A', size: 'Insignia', type: 'Clínica alta complejidad' },
  { id: 2, nombre: 'Clínica Auna Bellavista', distrito: 'Bellavista (Callao)', nse: 'B', size: 'Mayor', type: 'Clínica multiespecialidad' },
  { id: 3, nombre: 'Auna Guardia Civil', distrito: 'San Borja', nse: 'A/B', size: 'Mayor', type: 'Clínica multiespecialidad' },
  { id: 4, nombre: 'Oncosalud San Borja', distrito: 'San Borja', nse: 'A/B', size: 'Especializada', type: 'Clínica oncológica' },
  { id: 5, nombre: 'Oncosalud San Isidro', distrito: 'San Isidro', nse: 'A', size: 'Especializada', type: 'Clínica oncológica' },
  { id: 6, nombre: 'Centro de Bienestar Auna', distrito: 'Miraflores', nse: 'A/B', size: 'Ambulatorio', type: 'Centro preventivo' },
  { id: 7, nombre: 'Centro de Endocrinología y Metabolismo', distrito: 'Miraflores', nse: 'A/B', size: 'Ambulatorio', type: 'Centro especializado' },
  { id: 8, nombre: 'Red Oncológica Detección Temprana', distrito: 'Miraflores', nse: 'A/B', size: 'Ambulatorio', type: 'Centro de prevención' },
  { id: 9, nombre: 'Radioncología Auna', distrito: 'San Isidro', nse: 'A', size: 'Especializada', type: 'Centro de radioterapia' },
];

// ============================================================================
// AUDIENCES - Audiencias objetivo (exactamente 2 perfiles principales)
// ============================================================================
export const TARGET_AUDIENCES = [
  {
    id: 'familia_joven_lima',
    name: 'Familia Joven Lima',
    description: '28 a 42 años, NSE B/C+, jefas y jefes de hogar con hijos pequeños en Lima Moderna, decisión en pareja',
    size: '~520.000',
    age_range: '28 a 42',
    priority: 'high',
    segments: [
      {
        name: 'Padres primerizos que se aseguran por primera vez',
        size: '~300.000',
        age: '28 a 36',
        characteristics: ['Detonante por maternidad o nacimiento de un hijo', 'Búsqueda iniciada por la madre, cierre en pareja', 'Sensibles a pediatría, maternidad y emergencias'],
      },
      {
        name: 'Familias consolidadas que buscan cobertura amplia',
        size: '~220.000',
        age: '37 a 42',
        characteristics: ['Buscan respaldo ante imprevistos médicos', 'Valoran la red de clínicas y la calidad Auna', 'Influenciados por referidos y reseñas en línea'],
      },
    ],
    interests: ['Crianza y familia', 'Bienestar y prevención', 'Telemedicina', 'Cuidado de la salud'],
    message: 'Cobertura amplia para toda la familia con acceso a la red de clínicas Auna y atención digital con Dr. Auna',
    channels: {
      'Meta Ads': 45,
      'Google Search': 30,
      'YouTube': 14,
      'TikTok Ads': 11,
    },
    engagement_rate: 3.4,
    cpl_target: 7,
    conversion_funnel: {
      alcance: 4400000,
      visitas_landing: 66000,
      formularios: 2700,
      trials: 0,
      miembros: 320,
    },
  },
  {
    id: 'adulto_prevencion_lima',
    name: 'Adulto Prevención Lima',
    description: '45 a 65+ años, NSE A/B, distritos de Lima Top, foco en prevención oncológica y planes para la familia',
    size: '~360.000',
    age_range: '45 a 65+',
    priority: 'medium',
    segments: [
      {
        name: 'Adultos enfocados en prevención y chequeos',
        size: '~210.000',
        age: '45 a 58',
        characteristics: ['Detonante por antecedentes familiares o un chequeo', 'Decisión informada y comparativa', 'Sensibles a prevención oncológica con Oncosalud'],
      },
      {
        name: 'Decisores que afilian a sus padres',
        size: '~150.000',
        age: '59 a 65+',
        characteristics: ['Buscan tranquilidad para sus padres', 'Valoran trayectoria y respaldo oncológico', 'Influenciados por el médico de cabecera y referidos'],
      },
    ],
    interests: ['Prevención y chequeos', 'Oncología y salud', 'Planes para la familia', 'Calidad de vida'],
    message: 'Respaldo oncológico con Oncosalud y chequeos preventivos en una red integrada de especialistas',
    channels: {
      'Meta Ads': 38,
      'Google Search': 37,
      'YouTube': 15,
      'TikTok Ads': 10,
    },
    engagement_rate: 2.8,
    cpl_target: 9,
    conversion_funnel: {
      alcance: 2800000,
      visitas_landing: 38000,
      formularios: 1800,
      trials: 0,
      miembros: 220,
    },
  },
];

// ============================================================================
// TIMING - Mejores momentos para pauta (sector salud Lima)
// ============================================================================
export const OPTIMAL_TIMING = {
  dayparts: [
    { name: 'Mañana', hours: '7:00 a 10:00', performance: 'medium', multiplier: 1.1, audience: 'Inicio de jornada, búsqueda de citas y consultas' },
    { name: 'Mediodía', hours: '12:00 a 14:00', performance: 'high', multiplier: 1.3, audience: 'Pausa laboral, consumo móvil y comparación de planes' },
    { name: 'Tarde noche', hours: '18:00 a 22:00', performance: 'very_high', multiplier: 1.8, audience: 'Hogar conectado, decisión familiar de afiliación' },
    { name: 'Madrugada', hours: '22:00 a 00:00', performance: 'medium', multiplier: 1.1, audience: 'Consultas de salud y dudas de cobertura antes de dormir' },
  ],
  weekdays: [
    { name: 'Lunes', performance: 'high', recommended: true, note: 'Retoma de consultas y decisiones de salud del fin de semana' },
    { name: 'Martes', performance: 'high', recommended: true, note: 'Picos de tráfico web del sector salud' },
    { name: 'Miércoles', performance: 'high', recommended: true, note: 'Engagement sostenido a media semana' },
    { name: 'Jueves', performance: 'very_high', recommended: true, note: 'Alta consideración antes del fin de semana' },
    { name: 'Viernes', performance: 'medium', recommended: true, note: 'Cierre de semana, baja relativa en decisiones de afiliación' },
    { name: 'Sábado', performance: 'high', recommended: true, note: 'Consumo familiar y comparación de planes' },
    { name: 'Domingo', performance: 'very_high', recommended: true, note: 'Investigación y decisión familiar de afiliación' },
  ],
  seasonality: [
    { month: 'Enero', demand: 'very_high', note: 'Propósitos de año y gratificación de diciembre, alta intención de afiliación' },
    { month: 'Febrero', demand: 'medium', note: 'Mes de verano, valle relativo tras el pico de enero' },
    { month: 'Marzo', demand: 'high', note: 'Vuelta a la rutina y aseguramiento familiar tras vacaciones' },
    { month: 'Abril', demand: 'medium', note: 'Demanda sostenida sin picos estacionales' },
    { month: 'Mayo', demand: 'high', note: 'Inicio del invierno, aumento de enfermedades respiratorias' },
    { month: 'Junio', demand: 'very_high', note: 'Campañas de vacunación y pico respiratorio, alta sensibilidad a la prevención' },
    { month: 'Julio', demand: 'very_high', note: 'Pico de invierno sumado a la gratificación de julio' },
    { month: 'Agosto', demand: 'high', note: 'Continuidad de la demanda por enfermedades respiratorias' },
    { month: 'Septiembre', demand: 'medium', note: 'Estabilización tras el invierno' },
    { month: 'Octubre', demand: 'medium', note: 'Demanda sostenida, refuerzo de prevención' },
    { month: 'Noviembre', demand: 'high', note: 'Preparación de cierre de año y chequeos preventivos' },
    { month: 'Diciembre', demand: 'medium', note: 'Estacionalidad comercial, foco en propósitos para el año siguiente' },
  ],
};

// ============================================================================
// SERVICIOS - Líneas de afiliación Auna monitoreadas (6 entradas)
// ============================================================================
export const SERVICIOS_CONFIG = [
  { id: 1, nombre: 'Planes Auna Salud', revenue_pct: 28, cpl_target: 8, conversion: 6.2 },
  { id: 2, nombre: 'Oncosalud Planes Oncológicos', revenue_pct: 26, cpl_target: 9, conversion: 5.8 },
  { id: 3, nombre: 'Dr. Auna Telemedicina', revenue_pct: 12, cpl_target: 5, conversion: 8.5 },
  { id: 4, nombre: 'Chequeos Preventivos y Bienestar', revenue_pct: 14, cpl_target: 7, conversion: 7.0 },
  { id: 5, nombre: 'Maternidad y Auna Mujer', revenue_pct: 12, cpl_target: 8, conversion: 6.5 },
  { id: 6, nombre: 'Consultas y Emergencias 24h', revenue_pct: 8, cpl_target: 7, conversion: 7.4 },
];

// ============================================================================
// METRIC CARDS - Configuración de tarjetas métricas principales
// ============================================================================
export const METRIC_CARDS_CONFIG = [
  {
    id: 'reach',
    title: 'Alcance Único',
    description: 'Personas únicas impactadas por la campaña este mes',
    icon: 'Eye',
    color: 'fitzone-orange',
    gradient: 'from-fitzone-orange to-fitzone-darkOrange',
  },
  {
    id: 'cpm',
    title: 'CPL Promedio',
    description: 'Costo promedio por lead generado en el mes',
    icon: 'DollarSign',
    color: 'fitzone-electric',
    gradient: 'from-fitzone-electric to-fitzone-cyan',
  },
  {
    id: 'engagement',
    title: 'Interacciones',
    description: 'Likes, comentarios, saves y compartidos',
    icon: 'ThumbsUp',
    color: 'fitzone-lime',
    gradient: 'from-fitzone-lime to-fitzone-green',
  },
  {
    id: 'opportunity',
    title: 'Score de Oportunidad Auna',
    description: 'Índice de oportunidad de afiliación en el sector salud',
    icon: 'HeartPulse',
    color: 'fitzone-orange',
    gradient: 'from-fitzone-orange to-fitzone-lime',
  },
];

// ============================================================================
// CRM INTEGRATION - Umbrales de CPL por audiencia (USD)
// ============================================================================
export const CRM_CONFIG = {
  enabled: false,
  api_key: null,
  cpl_thresholds: {
    familia_joven_lima: {
      cpl_target: 7,
      cpl_alert: 11,
      cpl_pause: 16,
      max_cpl: 13,
    },
    adulto_prevencion_lima: {
      cpl_target: 9,
      cpl_alert: 14,
      cpl_pause: 19,
      max_cpl: 16,
    },
  },
  conversion_tracking: {
    reach_unique: true,
    interactions: true,
    landing_page_visits: true,
    leads_formularios: true,
    afiliaciones: true,
  },
  alerts: {
    email: true,
    webhook: false,
    dashboard: true,
  },
};

// ============================================================================
// UI TEXT - Textos de interfaz
// ============================================================================
export const UI_TEXT = {
  loading: 'Cargando Auna Algorithm...',
  lastUpdate: 'Última actualización',
  systemActive: 'Sistema activo',
  noData: 'No hay datos disponibles',
  error: 'Error al cargar datos',
  retry: 'Reintentar',

  footer: {
    copyright: '2026 Auna Algorithm. Una nueva forma de cuidar tu salud',
    version: 'v1.0.0',
  },

  buttons: {
    viewDetails: 'Ver detalles',
    export: 'Exportar',
    refresh: 'Actualizar',
    filter: 'Filtrar',
    expandAll: 'Mostrar todas las categorías',
    collapseAll: 'Mostrar solo top 5',
  },
};

// ============================================================================
// EXPORT ALL
// ============================================================================
export default {
  BRAND_CONFIG,
  LAYER_CONFIG,
  KEY_MESSAGES,
  DATA_SOURCES_CONFIG,
  CHANNELS_CONFIG,
  SEDES_CONFIG,
  TARGET_AUDIENCES,
  OPTIMAL_TIMING,
  SERVICIOS_CONFIG,
  METRIC_CARDS_CONFIG,
  CRM_CONFIG,
  UI_TEXT,
};
