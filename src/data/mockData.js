// Mock Data para Auna. Dashboard Demo Comercial
// Datos simulados realistas para captación de afiliaciones a planes de salud en Lima

// ============================================================================
// MOCK GA4 DATA - Google Analytics 4 simulado para auna.org/pe
// ============================================================================
export const MOCK_GA4_DATA = {
  sessions: {
    total: 96000,
    new_users: 66000,
    returning: 30000,
    avg_session_duration: '2:54',
    pages_per_session: 3.6,
    bounce_rate: 34.5,
  },

  top_pages: [
    {
      page: '/',
      title: 'Auna. Una nueva forma de cuidar tu salud',
      views: 34000,
      bounce_rate: 29,
      avg_time: '2:58',
    },
    {
      page: '/planes-de-salud',
      title: 'Planes de salud Auna para tu familia',
      views: 21000,
      bounce_rate: 21,
      avg_time: '3:32',
    },
    {
      page: '/oncosalud',
      title: 'Oncosalud. Respaldo y prevención oncológica',
      views: 16000,
      bounce_rate: 25,
      avg_time: '3:18',
    },
    {
      page: '/dr-auna',
      title: 'Dr. Auna. Teleconsultas desde tu celular',
      views: 13000,
      bounce_rate: 27,
      avg_time: '2:46',
    },
    {
      page: '/sedes',
      title: 'Red de clínicas y centros Auna',
      views: 9500,
      bounce_rate: 31,
      avg_time: '2:40',
    },
  ],

  conversions: {
    solicitudes_afiliacion: 4500,
    afiliaciones_calificadas: 2925,
    afiliaciones_completadas: 540,
    clic_a_whatsapp: 9400,
    teleconsultas_dr_auna: 5200,
    consultas_atencion: 1680,
  },

  traffic_sources: {
    paid_search: { percentage: 35, sessions: 33600, label: 'Google Ads' },
    social_media: { percentage: 30, sessions: 28800, label: 'Meta Ads' },
    organic_search: { percentage: 22, sessions: 21120, label: 'Búsqueda Orgánica' },
    direct: { percentage: 9, sessions: 8640, label: 'Directo' },
    referral: { percentage: 4, sessions: 3840, label: 'Referidos' },
  },

  devices: {
    mobile: { percentage: 80, sessions: 76800, label: 'Mobile' },
    desktop: { percentage: 16, sessions: 15360, label: 'Desktop' },
    tablet: { percentage: 4, sessions: 3840, label: 'Tablet' },
  },

  locations: [
    { distrito: 'Lima Moderna', sessions: 33600, conversions: 1575, percentage: 35 },
    { distrito: 'Lima Top', sessions: 19200, conversions: 900, percentage: 20 },
    { distrito: 'Lima Norte', sessions: 13440, conversions: 630, percentage: 14 },
    { distrito: 'Lima Este', sessions: 12480, conversions: 585, percentage: 13 },
    { distrito: 'Lima Sur y otros', sessions: 10560, conversions: 495, percentage: 11 },
    { distrito: 'Callao', sessions: 6720, conversions: 315, percentage: 7 },
  ],
};

// ============================================================================
// PERFORMANCE KPIs - Métricas principales del dashboard (leads + tráfico web)
// Las claves del objeto se mantienen como históricas; cambia label y description.
// ============================================================================
export const PERFORMANCE_KPIS = {
  nuevos_miembros: {
    current: 540,
    previous: 415,
    change: '+30.1',
    trend: 'up',
    label: 'Afiliaciones Cerradas',
    description: 'Afiliaciones a planes de salud completadas este mes',
  },

  leads: {
    qualified: 2925,
    total: 4500,
    qualification_rate: 65.0,
    cost_per_lead: 7.80,
    trend: '+18.2%',
    trend_value: 18.2,
  },

  alcance: {
    current: 7200000,
    previous: 5900000,
    change: '+22.0',
    trend: 'up',
    label: 'Alcance Único',
    description: 'Personas únicas impactadas por la campaña este mes',
  },

  reach: {
    unique_reach: 7200000,
    impressions: 12600000,
    frequency: 1.75,
    trend: '+22.0%',
    trend_value: 22.0,
  },

  engagement: {
    total_interactions: 248000,
    engagement_rate: 3.2,
    shares: 21000,
    trend: '+19.6%',
    trend_value: 19.6,
  },

  budget: {
    total_budget: 45000,
    total_spent: 35100,
    spent_percentage: 78.0,
    cost_per_click: 0.36,
    trend: 'on-track',
  },

  cpl: {
    current: 7.80,
    previous: 9.50,
    change: '-17.9',
    trend: 'down',
    label: 'Costo por Lead',
    description: 'Costo promedio por solicitud de afiliación generada',
    currency: '$',
  },

  trials: {
    current: 248000,
    previous: 207400,
    change: '+19.6',
    trend: 'up',
    label: 'Interacciones',
    description: 'Likes, comentarios, saves y compartidos en la campaña',
  },

  whatsapp: {
    current: 2.79,
    previous: 3.40,
    change: '-17.9',
    trend: 'down',
    label: 'CPM Promedio',
    description: 'Costo por mil impresiones servidas',
    currency: '$',
  },

  retention: {
    current: 0.14,
    previous: 0.17,
    change: '-17.6',
    trend: 'down',
    label: 'CPI Promedio',
    description: 'Costo por interacción (likes, comentarios, saves, clics)',
    currency: '$',
  },
};

// ============================================================================
// AUNA OPPORTUNITY SCORE - Índice de oportunidad de afiliación en salud
// ============================================================================
export const OPPORTUNITY_SCORE = {
  current_score: 78,
  trend: '+5.2%',
  components: {
    search_interest: {
      score: 82,
      weight: 0.25,
      contribution: 20.5,
      insight: 'Las búsquedas de "plan de salud" y "seguro médico familiar" sostienen niveles altos en Lima, con repuntes durante el invierno y la temporada de enfermedades respiratorias',
    },
    social_engagement: {
      score: 76,
      weight: 0.20,
      contribution: 15.2,
      insight: '#prevención y #saludfamiliar muestran engagement creciente en Reels, con testimonios orgánicos de pacientes y contenido de bienestar',
    },
    competitor_gap: {
      score: 72,
      weight: 0.20,
      contribution: 14.4,
      insight: 'Sanna y Clínica Internacional concentran share of voice apoyados en sus grupos económicos; se observa espacio para reforzar el respaldo oncológico de Oncosalud y la red integrada como diferenciales',
    },
    seasonal_index: {
      score: 80,
      weight: 0.15,
      contribution: 12.0,
      insight: 'La ventana de invierno (mayo a agosto) y enero (post gratificación) muestra el pico estacional del sector con incremento de búsquedas y consultas de afiliación',
    },
    conversion_efficiency: {
      score: 78,
      weight: 0.20,
      contribution: 15.6,
      insight: 'El CPL blended de $7,80 se ubica dentro del rango sugerido para salud en Perú ($6 a $12) y mantiene margen de mejora vía Meta lead ads y campañas de Dr. Auna como gancho de bajo ticket',
    },
  },
  recommendation: {
    message: 'Se observa una ventana favorable para reforzar Meta lead ads y Google Search orientados a Familia Joven Lima y Adulto Prevención Lima durante los próximos sesenta días. Las keywords de marca y categoría sostienen volumen, y los distritos de Lima Moderna y Lima Top presentan mayor intención de afiliación con tasas de calificación más altas.',
    confidence: '84%',
    priority: 'high',
    actions: [
      'Se sugiere reforzar Meta Reels con creatividades enfocadas en prevención familiar y atención digital con Dr. Auna',
      'Se recomienda evaluar una capa de YouTube TrueView para amplificar recordación en distritos de Lima Top y Moderna',
      'Se propone explorar piezas dedicadas al respaldo oncológico de Oncosalud para el segmento de prevención',
      'Se observa la conveniencia de pilotar Spark Ads en TikTok con creadores de bienestar y salud',
    ],
  },
};

// ============================================================================
// PRODUCTOS PERFORMANCE - Rendimiento por línea de afiliación Auna
// ============================================================================
export const SERVICIOS_PERFORMANCE = [
  {
    id: 1,
    nombre: 'Planes Auna Salud',
    demanda: 'Muy Alta',
    leads: 1260,
    conversiones: 78,
    conversion_rate: '6.2%',
    cpl: 8.00,
    revenue: 226800,
    trend: '+18%',
    precio: 'desde S/ 89/mes',
    leadAds: { formularios: 1510, conversion_rate: 34, cpl: 7.40 },
    whatsapp: { conversaciones: 620, respondidas: 512, tasa_respuesta: 83 },
  },
  {
    id: 2,
    nombre: 'Oncosalud Planes Oncológicos',
    demanda: 'Muy Alta',
    leads: 1170,
    conversiones: 68,
    conversion_rate: '5.8%',
    cpl: 9.00,
    revenue: 210600,
    trend: '+15%',
    precio: 'desde S/ 79/mes',
    leadAds: { formularios: 1400, conversion_rate: 32, cpl: 8.20 },
    whatsapp: { conversaciones: 560, respondidas: 454, tasa_respuesta: 81 },
  },
  {
    id: 3,
    nombre: 'Dr. Auna Telemedicina',
    demanda: 'Alta',
    leads: 540,
    conversiones: 46,
    conversion_rate: '8.5%',
    cpl: 5.00,
    revenue: 48600,
    trend: '+27%',
    precio: 'desde S/ 4,90/mes',
    leadAds: { formularios: 650, conversion_rate: 38, cpl: 4.40 },
    whatsapp: { conversaciones: 290, respondidas: 246, tasa_respuesta: 85 },
  },
  {
    id: 4,
    nombre: 'Chequeos Preventivos y Bienestar',
    demanda: 'Alta',
    leads: 630,
    conversiones: 44,
    conversion_rate: '7.0%',
    cpl: 7.00,
    revenue: 88200,
    trend: '+14%',
    precio: 'desde S/ 120',
    leadAds: { formularios: 760, conversion_rate: 30, cpl: 6.40 },
    whatsapp: { conversaciones: 320, respondidas: 256, tasa_respuesta: 80 },
  },
  {
    id: 5,
    nombre: 'Maternidad y Auna Mujer',
    demanda: 'Media Alta',
    leads: 540,
    conversiones: 35,
    conversion_rate: '6.5%',
    cpl: 8.00,
    revenue: 75600,
    trend: '+12%',
    precio: 'desde S/ 99/mes',
    leadAds: { formularios: 650, conversion_rate: 29, cpl: 7.20 },
    whatsapp: { conversaciones: 270, respondidas: 216, tasa_respuesta: 80 },
  },
  {
    id: 6,
    nombre: 'Consultas y Emergencias 24h',
    demanda: 'Media',
    leads: 360,
    conversiones: 27,
    conversion_rate: '7.4%',
    cpl: 7.00,
    revenue: 50400,
    trend: '+9%',
    precio: 'desde S/ 69/mes',
    leadAds: { formularios: 430, conversion_rate: 31, cpl: 6.60 },
    whatsapp: { conversaciones: 180, respondidas: 148, tasa_respuesta: 82 },
  },
];

// ============================================================================
// SEDES PERFORMANCE - Rendimiento por sede de la red Auna
// ("miembros" representa afiliados o pacientes activos atendidos en la sede;
// "nuevos" son afiliaciones captadas el mes; "ocupacion" es ocupación estimada)
// ============================================================================
export const SEDES_PERFORMANCE = [
  { id: 1, nombre: 'Clínica Delgado Auna', miembros: 9800, nuevos: 96, ocupacion: 82.0, revenue: 312000, trend: 'up' },
  { id: 2, nombre: 'Clínica Auna Bellavista', miembros: 7200, nuevos: 78, ocupacion: 76.0, revenue: 228000, trend: 'up' },
  { id: 3, nombre: 'Auna Guardia Civil', miembros: 6100, nuevos: 64, ocupacion: 74.0, revenue: 194000, trend: 'up' },
  { id: 4, nombre: 'Oncosalud San Borja', miembros: 8400, nuevos: 71, ocupacion: 80.0, revenue: 268000, trend: 'up' },
  { id: 5, nombre: 'Oncosalud San Isidro', miembros: 6800, nuevos: 58, ocupacion: 78.0, revenue: 214000, trend: 'up' },
  { id: 6, nombre: 'Centro de Bienestar Auna', miembros: 3600, nuevos: 42, ocupacion: 68.0, revenue: 96000, trend: 'up' },
  { id: 7, nombre: 'Centro de Endocrinología y Metabolismo', miembros: 2900, nuevos: 34, ocupacion: 66.0, revenue: 82000, trend: 'stable' },
  { id: 8, nombre: 'Red Oncológica Detección Temprana', miembros: 3200, nuevos: 51, ocupacion: 70.0, revenue: 104000, trend: 'up' },
  { id: 9, nombre: 'Radioncología Auna', miembros: 2400, nuevos: 28, ocupacion: 72.0, revenue: 118000, trend: 'stable' },
];

// ============================================================================
// COMPETENCIA - Clínicas y redes de salud privada con planes en Lima
// ============================================================================
export const COMPETENCIA = [
  {
    name: 'Auna',
    full_name: 'Auna (red de clínicas y Oncosalud)',
    market_share: 28,
    sedes: 9,
    rank: 1,
    type: 'Red integrada de salud con planes propios',
    precio: 'planes desde S/ 79 a S/ 89/mes, Dr. Auna desde S/ 4,90/mes',
    fortalezas: ['Respaldo oncológico de Oncosalud con más de un millón de afiliados', 'Red integrada de clínicas y centros en Lima', 'Atención digital con Dr. Auna como puerta de entrada de bajo ticket', 'Marca de calidad asociada a Clínica Delgado'],
    debilidades: ['Oportunidad de reforzar la recordación del plan ambulatorio frente a la marca oncológica', 'Espacio para comunicar mejor la cobertura sin carencia'],
  },
  {
    name: 'Sanna',
    full_name: 'Sanna (Grupo Pacífico, Credicorp)',
    market_share: 20,
    sedes: 0,
    rank: 2,
    type: 'Red de clínicas con respaldo asegurador',
    precio: 'planes y EPS según cotización',
    fortalezas: ['Integración con Pacífico Seguros y EPS', 'Red de clínicas en Lima y provincias', 'Respaldo financiero del grupo Credicorp'],
    debilidades: ['Oferta percibida como ligada al seguro corporativo', 'Espacio para fortalecer la propuesta directa al consumidor'],
  },
  {
    name: 'Clínica Internacional',
    full_name: 'Clínica Internacional (Grupo Breca, Rímac)',
    market_share: 17,
    sedes: 0,
    rank: 3,
    type: 'Red de clínicas con respaldo asegurador',
    precio: 'planes y EPS según cotización',
    fortalezas: ['Trayectoria y reconocimiento de marca en Lima', 'Integración con Rímac Seguros', 'Amplia red de sedes y especialidades'],
    debilidades: ['Comunicación enfocada en el canal asegurador', 'Oportunidad de ampliar planes de entrada de bajo ticket'],
  },
  {
    name: 'Clínica Ricardo Palma',
    full_name: 'Clínica Ricardo Palma (Av. Javier Prado)',
    market_share: 12,
    sedes: 0,
    rank: 4,
    type: 'Clínica con plan de salud propio',
    precio: 'PlanSalud según cotización',
    fortalezas: ['Posicionamiento premium en San Isidro', 'Plan de salud propio (PlanSalud)', 'Reconocimiento en especialidades de alta complejidad'],
    debilidades: ['Cobertura concentrada en Lima Top', 'Menor presencia digital en captación masiva'],
  },
  {
    name: 'Clínica Anglo Americana',
    full_name: 'Clínica Anglo Americana (San Isidro)',
    market_share: 9,
    sedes: 0,
    rank: 5,
    type: 'Clínica con plan de salud propio',
    precio: 'Anglo Salud según cotización',
    fortalezas: ['Marca premium y trayectoria', 'Plan de salud propio (Anglo Salud)', 'Experiencia de atención diferenciada'],
    debilidades: ['Enfoque en segmento NSE A', 'Menor escala frente a redes integradas'],
  },
  {
    name: 'Clínica San Felipe',
    full_name: 'Clínica San Felipe (Jesús María)',
    market_share: 8,
    sedes: 0,
    rank: 6,
    type: 'Clínica con plan de salud propio',
    precio: 'planes según cotización',
    fortalezas: ['Ubicación central en Lima Moderna', 'Plan de salud propio', 'Reconocimiento en maternidad y pediatría'],
    debilidades: ['Red de sedes acotada', 'Oportunidad de fortalecer la comunicación digital'],
  },
  {
    name: 'Clínica Aviva',
    full_name: 'Clínica Aviva (Intercorp)',
    market_share: 6,
    sedes: 0,
    rank: 7,
    type: 'Clínica de modelo accesible con respaldo de grupo',
    precio: 'planes accesibles según cotización',
    fortalezas: ['Propuesta de precio accesible', 'Respaldo del grupo Intercorp', 'Modelo de atención ágil y digital'],
    debilidades: ['Marca aún en consolidación', 'Red de sedes en expansión'],
  },
];

// ============================================================================
// CRM MOCKUP - Datos simulados de campañas activas Auna
// ============================================================================
export const CRM_MOCKUP = {
  campaigns: [
    {
      id: 'camp_001',
      name: 'Meta Lead Ads Familia Joven Lima',
      status: 'active',
      budget: 18000,
      spent: 15200,
      leads: 2050,
      cpl: 7.41,
      alert_status: 'normal',
      platform: 'Meta Ads',
      audience: 'Familia Joven Lima',
    },
    {
      id: 'camp_002',
      name: 'Google Search Categoría y Brand',
      status: 'active',
      budget: 13000,
      spent: 10400,
      leads: 1150,
      cpl: 9.04,
      alert_status: 'warning',
      platform: 'Google Search',
      audience: 'Mixta familia y prevención',
    },
    {
      id: 'camp_003',
      name: 'Meta Oncosalud Prevención Adulto Lima',
      status: 'active',
      budget: 7000,
      spent: 5800,
      leads: 770,
      cpl: 7.53,
      alert_status: 'normal',
      platform: 'Meta Ads',
      audience: 'Adulto Prevención Lima',
    },
    {
      id: 'camp_004',
      name: 'TikTok Spark Bienestar y Dr. Auna',
      status: 'active',
      budget: 4000,
      spent: 3700,
      leads: 530,
      cpl: 6.98,
      alert_status: 'normal',
      platform: 'TikTok Ads',
      audience: 'Familia Joven Lima',
    },
  ],
  alerts: [
    {
      type: 'success',
      message: 'Meta Lead Ads Familia Joven Lima se mantiene bajo el objetivo con CPL $7,41 frente a $7 propuesto y un volumen sostenido de 2.050 leads',
      campaign_id: 'camp_001',
      timestamp: '2026-05-04T14:30:00',
    },
    {
      type: 'warning',
      message: 'Google Search Categoría muestra CPL $9,04 algo por encima del blended; se sugiere revisar términos de baja intención y ajustar pujas',
      campaign_id: 'camp_002',
      timestamp: '2026-05-04T11:15:00',
    },
  ],
  lead_quality: {
    avg_score: 72,
    distribution: {
      hot: 30,
      warm: 45,
      cold: 25,
    },
  },
};

// ============================================================================
// BUDGET ALLOCATION - Distribución de presupuesto por canal
// ============================================================================
export const BUDGET_ALLOCATION = {
  total_budget: 45000,
  currency: 'USD',
  period: 'monthly',
  distribution: {
    meta_ads: {
      amount: 18900,
      percentage: 42,
      status: 'overperforming',
      kpi: 'CPL y volumen de afiliaciones',
      target: 'CPL $7 o menos',
      current_performance: 'CPL $7,41 con 2.050 leads',
      platforms: ['Instagram', 'Facebook'],
    },
    google_search: {
      amount: 13500,
      percentage: 30,
      status: 'performing',
      kpi: 'CPL alta intención',
      target: 'CPL $9 o menos',
      current_performance: 'CPL $9,04',
    },
    tiktok_ads: {
      amount: 5400,
      percentage: 12,
      status: 'ontrack',
      kpi: 'Alcance segmento 28 a 45',
      target: 'CPM $4 o menos',
      current_performance: 'CPM $3,40',
    },
    youtube: {
      amount: 3600,
      percentage: 8,
      status: 'performing',
      kpi: 'Recordación y VTR',
      target: 'VTR 25% o más',
      current_performance: 'VTR 27,4%',
    },
    google_display: {
      amount: 3600,
      percentage: 8,
      status: 'ontrack',
      kpi: 'Remarketing',
      target: 'CPM $3 o menos',
      current_performance: 'CPM $2,80',
    },
  },
  recommendations: [
    {
      type: 'increase',
      channel: 'meta_ads',
      from: 42,
      to: 46,
      reason: 'Meta Lead Ads sostiene CPL $7,41 con volumen creciente; el canal absorbe escalado adicional sin saturación inmediata',
      impact: 'Subida sugerida de aproximadamente 220 afiliaciones mensuales',
    },
    {
      type: 'maintain',
      channel: 'youtube',
      reason: 'YouTube aporta lift incremental al search con VTR 27,4%; el canal funciona como capa de awareness con frecuencia controlada',
      impact: 'Sin cambios en la asignación actual',
    },
    {
      type: 'decrease',
      channel: 'google_search',
      from: 30,
      to: 26,
      reason: 'Search se ubica algo por encima del CPL blended; se sugiere optimizar pujas en keywords competitivas y reasignar parte del presupuesto hacia Meta',
      impact: 'Bajada sugerida con redistribución hacia canales más eficientes',
    },
  ],
};

// ============================================================================
// CONTENT PILLARS - Pilares de contenido Auna
// ============================================================================
export const CONTENT_PILLARS = [
  {
    id: 1,
    title: 'Educación en prevención y bienestar',
    description: 'Hábitos saludables, chequeos preventivos y por qué importa detectar a tiempo, con respaldo de especialistas',
    status: 'performing',
    performance: {
      engagement_rate: 5.4,
      reach: 980000,
      conversions: 195,
    },
    recommended_budget: 0.20,
    formats: ['Reels educativos', 'Carruseles explicativos', 'Stories de preguntas', 'Lives con especialistas'],
  },
  {
    id: 2,
    title: 'Estacionalidad y momentos clave',
    description: 'Activaciones por invierno y enfermedades respiratorias, campañas de vacunación y propósitos de inicio de año',
    status: 'overperforming',
    performance: {
      engagement_rate: 8.1,
      reach: 1340000,
      conversions: 380,
    },
    recommended_budget: 0.30,
    formats: ['Reels estacionales', 'Stories de prevención', 'Spark Ads', 'Bumpers YouTube'],
  },
  {
    id: 3,
    title: 'Historias y testimonios de pacientes',
    description: 'Experiencias reales de familias y pacientes atendidos en la red Auna, con foco en cuidado cercano',
    status: 'performing',
    performance: {
      engagement_rate: 6.8,
      reach: 720000,
      conversions: 235,
    },
    recommended_budget: 0.20,
    formats: ['Reels testimoniales', 'Carruseles narrativos', 'Videos verticales largos'],
  },
  {
    id: 4,
    title: 'Diferenciadores Auna',
    description: 'Respaldo oncológico de Oncosalud, red integrada de clínicas, atención digital con Dr. Auna y cobertura sin carencia',
    status: 'ontrack',
    performance: {
      engagement_rate: 4.6,
      reach: 540000,
      conversions: 124,
    },
    recommended_budget: 0.15,
    formats: ['Carruseles comparativos', 'Reels demostrativos', 'Posts informativos'],
  },
  {
    id: 5,
    title: 'Cercanía y red de sedes',
    description: 'Red de clínicas y centros en Lima, especialidades disponibles por sede y facilidad de acceso a la atención',
    status: 'performing',
    performance: {
      engagement_rate: 5.9,
      reach: 610000,
      conversions: 168,
    },
    recommended_budget: 0.15,
    formats: ['Posts por sede', 'Stories de especialidades', 'Reels de la red de clínicas'],
  },
];

// ============================================================================
// ALERTS - Alertas automáticas del sistema
// ============================================================================
export const ALERTS = [
  {
    id: 1,
    severity: 'high',
    title: 'Pico estacional de invierno',
    message: 'Las búsquedas de "plan de salud" y "seguro médico familiar" subieron 22% esta semana y los topics de prevención crecieron 18% en Meta. La ventana de mayo a julio se acerca.',
    action: 'Se sugiere reforzar Meta Lead Ads y Google Search durante los próximos quince días, priorizando creatividades sobre prevención familiar y cobertura sin carencia.',
    timestamp: '2026-05-04T09:00:00',
  },
  {
    id: 2,
    severity: 'medium',
    title: 'Movimiento competitivo en Sanna',
    message: 'Sanna lanzó una nueva tanda de creatividades en Meta con foco en planes familiares, sosteniendo inversión apoyada por la integración con Pacífico Seguros.',
    action: 'Se recomienda revisar el mensaje diferenciador de Auna en torno al respaldo oncológico de Oncosalud y la red integrada de clínicas.',
    timestamp: '2026-05-03T15:30:00',
  },
  {
    id: 3,
    severity: 'low',
    title: 'Oportunidad en Lima Moderna y Top',
    message: 'El tráfico desde Surco, San Miguel, Jesús María y San Isidro creció 26% en el último mes con CPL promedio de $7, por debajo del target del canal.',
    action: 'Se sugiere evaluar segmentación geo dedicada con foco en familias jóvenes para escalar volumen de afiliaciones.',
    timestamp: '2026-05-03T11:45:00',
  },
  {
    id: 4,
    severity: 'high',
    title: 'Contenido viral con creador de bienestar',
    message: 'Un Reel orgánico de un creador de salud sobre "chequeos que toda familia debería hacerse" alcanzó 540K vistas y 12.800 saves en una semana.',
    action: 'Se sugiere amplificar la pieza con Spark Ads y abrir conversación de colaboración pagada coherente con el tono de marca.',
    timestamp: '2026-05-02T18:00:00',
  },
];

// ============================================================================
// COMPETITOR INSIGHTS - Análisis de competencia salud Lima
// ============================================================================
export const COMPETITOR_INSIGHTS = [
  {
    brand: 'Auna',
    full_name: 'Auna (red de clínicas y Oncosalud)',
    location: 'Lima Metropolitana y provincias',
    share_of_voice: 28,
    sentiment: 80,
    threat_level: null,
    trending_topics: ['Oncosalud', 'planes de salud', 'Dr. Auna', 'red de clínicas'],
    description: 'Red integrada de salud con respaldo oncológico de Oncosalud, clínicas en Lima y atención digital con Dr. Auna',
    opportunity: 'Se sugiere reforzar la recordación del plan ambulatorio asociándolo al respaldo oncológico y a la cobertura sin carencia',
  },
  {
    brand: 'Sanna',
    full_name: 'Sanna (Grupo Pacífico, Credicorp)',
    location: 'Lima y provincias',
    share_of_voice: 20,
    sentiment: 72,
    threat_level: 'high',
    trending_topics: ['planes familiares', 'EPS Pacífico', 'red de clínicas', 'cobertura nacional'],
    description: 'Red de clínicas con integración a Pacífico Seguros y respaldo del grupo Credicorp',
    opportunity: 'Se observa la oportunidad de comunicar el respaldo oncológico de Oncosalud como capa diferencial frente a la oferta ligada al seguro',
  },
  {
    brand: 'Clínica Internacional',
    full_name: 'Clínica Internacional (Grupo Breca, Rímac)',
    location: 'Lima y provincias',
    share_of_voice: 17,
    sentiment: 70,
    threat_level: 'high',
    trending_topics: ['especialidades', 'EPS Rímac', 'chequeos', 'trayectoria'],
    description: 'Red de clínicas con amplia trayectoria e integración con Rímac Seguros',
    opportunity: 'Se observa la oportunidad de capturar familias jóvenes con planes de entrada y atención digital de bajo ticket',
  },
  {
    brand: 'Clínica Ricardo Palma',
    full_name: 'Clínica Ricardo Palma (Av. Javier Prado)',
    location: 'San Isidro, Lima',
    share_of_voice: 12,
    sentiment: 68,
    threat_level: 'medium',
    trending_topics: ['PlanSalud', 'alta complejidad', 'premium', 'especialidades'],
    description: 'Clínica premium en San Isidro con plan de salud propio y foco en alta complejidad',
    opportunity: 'Se sugiere comunicar la red integrada y la cercanía de sedes frente a una propuesta concentrada en Lima Top',
  },
  {
    brand: 'Clínica Anglo Americana',
    full_name: 'Clínica Anglo Americana (San Isidro)',
    location: 'San Isidro, Lima',
    share_of_voice: 9,
    sentiment: 70,
    threat_level: 'medium',
    trending_topics: ['Anglo Salud', 'experiencia premium', 'trayectoria', 'atención diferenciada'],
    description: 'Clínica premium con plan de salud propio y experiencia de atención diferenciada en NSE A',
    opportunity: 'Se observa la oportunidad de atender al segmento B y C+ con planes accesibles y atención digital',
  },
  {
    brand: 'Clínica San Felipe',
    full_name: 'Clínica San Felipe (Jesús María)',
    location: 'Jesús María, Lima',
    share_of_voice: 8,
    sentiment: 67,
    threat_level: 'low',
    trending_topics: ['maternidad', 'pediatría', 'plan propio', 'Lima Moderna'],
    description: 'Clínica con ubicación central, plan de salud propio y reconocimiento en maternidad y pediatría',
    opportunity: 'Se sugiere apalancar la red de sedes y el respaldo oncológico como capas complementarias a una oferta acotada',
  },
  {
    brand: 'Clínica Aviva',
    full_name: 'Clínica Aviva (Intercorp)',
    location: 'Lima Metropolitana',
    share_of_voice: 6,
    sentiment: 65,
    threat_level: 'low',
    trending_topics: ['precio accesible', 'atención ágil', 'modelo digital', 'respaldo Intercorp'],
    description: 'Clínica de modelo accesible y atención ágil con respaldo del grupo Intercorp',
    opportunity: 'Se observa la oportunidad de comunicar la trayectoria y el respaldo oncológico frente a una marca en consolidación',
  },
];

// ============================================================================
// TRENDING SOUNDS - Sonidos relevantes para contenido (TikTok / Reels)
// ============================================================================
export const TRENDING_SOUNDS = [
  { name: 'Las Limeñitas (orgullo limeño)', type: 'Local PE', usage: 'Piezas con foco geo y cercanía de la red de sedes', popularity: 88 },
  { name: 'Audio calmado de bienestar (lo-fi)', type: 'Bienestar', usage: 'Contenido de prevención, chequeos y autocuidado', popularity: 84 },
  { name: 'Pelotero a la Bola (reedición)', type: 'Familia', usage: 'Storytelling familiar y cuidado de la salud en casa', popularity: 75 },
  { name: 'Voiceover narrativo PE (creadores de salud)', type: 'Storytime', usage: 'Educación sobre prevención y testimonios de pacientes', popularity: 72 },
  { name: 'Audio motivacional cotidiano', type: 'Motivación', usage: 'Hábitos saludables y propósitos de inicio de año', popularity: 68 },
];

// ============================================================================
// EXPORTS
// ============================================================================
export default {
  MOCK_GA4_DATA,
  PERFORMANCE_KPIS,
  OPPORTUNITY_SCORE,
  SERVICIOS_PERFORMANCE,
  SEDES_PERFORMANCE,
  COMPETENCIA,
  CRM_MOCKUP,
  BUDGET_ALLOCATION,
  CONTENT_PILLARS,
  ALERTS,
  COMPETITOR_INSIGHTS,
  TRENDING_SOUNDS,
};
