import { Target, Users, MessageSquare, TrendingUp, Lightbulb, Zap, Network, HeartPulse, Video, CheckCircle, Heart, Flame, BarChart3, FlaskConical, Calendar } from 'lucide-react';
import { OPPORTUNITY_SCORE } from '../data/mockData';
import { LAYER_CONFIG, KEY_MESSAGES, TARGET_AUDIENCES } from '../data/config';
import { formatMoney, formatPercent } from '../utils/format';

export default function DecisionLayer() {
  const getMonthlyPeriod = () => {
    const now = new Date();
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    return `1 al ${now.getDate()} de ${monthNames[now.getMonth()]} ${now.getFullYear()}`;
  };

  const monthlyPeriod = getMonthlyPeriod();

  const recommendations = [
    {
      priority: 'high',
      category: 'Meta Lead Ads',
      action: 'Se sugiere reforzar Meta Lead Ads con creatividades sobre prevención familiar y cobertura sin carencia, sosteniendo el CPL cerca de $7,41 en Familia Joven Lima',
      impact: 'Subida sugerida de aproximadamente 180 solicitudes de afiliación mensuales en la ventana de invierno',
      confidence: 88
    },
    {
      priority: 'high',
      category: 'Google Search',
      action: 'Se recomienda escalar la cobertura SEM en keywords de categoría y marca (plan de salud, seguro médico familiar, planes Oncosalud) durante el pico estacional respiratorio',
      impact: 'CPL acercándose al target de $9 con leads de mayor calificación',
      confidence: 86
    },
    {
      priority: 'medium',
      category: 'Mensaje',
      action: 'Se sugiere posicionar el respaldo oncológico de Oncosalud y la red integrada de clínicas como capas diferenciales frente a las propuestas ligadas al canal asegurador',
      impact: 'Mayor consideración en la audiencia Adulto Prevención Lima',
      confidence: 84
    },
    {
      priority: 'medium',
      category: 'TikTok',
      action: 'Se observa una oportunidad de pilotar Spark Ads con creadores de bienestar y salud para amplificar testimonios de pacientes en el subsegmento 28 a 45',
      impact: 'Apertura de un canal adicional con CPL exploratorio en Lima',
      confidence: 78
    },
    {
      priority: 'low',
      category: 'Geo Lima',
      action: 'Se sugiere evaluar segmentación geo dedicada en Lima Moderna (Surco, Jesús María, San Miguel) y Lima Top (San Isidro) con foco en familias jóvenes y adultos en prevención',
      impact: 'Captura adicional de afiliaciones en los distritos de mayor intención',
      confidence: 74
    }
  ];

  const audiences = TARGET_AUDIENCES.map(aud => ({
    name: aud.name,
    size: aud.size,
    engagement: formatPercent(aud.engagement_rate),
    status: 'active',
    description: aud.description + `. Intereses: ${aud.interests.slice(0, 3).join(', ')}`,
    message: aud.message,
    age_range: aud.age_range,
    cpl_target: aud.cpl_target
  }));

  const getScoreGrade = (score) => {
    if (score >= 85) return 'A+';
    if (score >= 75) return 'A';
    if (score >= 65) return 'B+';
    if (score >= 55) return 'B';
    return 'C';
  };

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="bg-fitzone-slate rounded-xl sm:rounded-2xl shadow-lg p-3 sm:p-4 lg:p-6 border border-fitzone-purple/10">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-fitzone-charcoal mb-1 sm:mb-2">
              {LAYER_CONFIG.decision.name}
            </h2>
            <p className="text-sm sm:text-base text-fitzone-textGray">
              {LAYER_CONFIG.decision.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            <div className="flex items-center gap-1.5 sm:gap-2 bg-fitzone-purple/20 text-fitzone-lightPurple px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg">
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-medium">{monthlyPeriod}</span>
            </div>
            <span className="px-2 sm:px-3 py-1 bg-fitzone-purple text-white rounded-full text-xs sm:text-sm font-medium">
              IA Activa
            </span>
          </div>
        </div>
      </div>

      {/* Score de Oportunidad Auna */}
      <div className="bg-fitzone-purple text-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6 mb-4 sm:mb-6 lg:mb-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-white/20 rounded-xl sm:rounded-2xl flex items-center justify-center">
              <Zap className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold">Score de Oportunidad Auna</h3>
              <p className="text-white/90 mt-0.5 sm:mt-1 text-xs sm:text-sm">Índice de oportunidad de afiliación en el sector salud</p>
            </div>
          </div>

          <div className="text-left sm:text-center lg:text-right w-full sm:w-auto">
            <div className="flex items-baseline gap-1 sm:gap-2">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold">{OPPORTUNITY_SCORE.current_score}</span>
              <span className="text-base sm:text-lg lg:text-xl text-white/80">/100</span>
            </div>
            <div className="flex flex-wrap items-center justify-start sm:justify-center lg:justify-end gap-2 sm:gap-3 mt-2">
              <span className={`px-2 sm:px-3 lg:px-4 py-1 sm:py-1.5 lg:py-2 rounded-lg text-sm sm:text-base font-bold ${
                OPPORTUNITY_SCORE.current_score >= 75 ? 'bg-fitzone-emerald text-fitzone-charcoal' :
                OPPORTUNITY_SCORE.current_score >= 60 ? 'bg-fitzone-amber text-fitzone-charcoal' : 'bg-fitzone-red'
              }`}>
                Grado {getScoreGrade(OPPORTUNITY_SCORE.current_score)}
              </span>
              <span className="text-fitzone-emerald font-semibold text-xs sm:text-sm">
                {OPPORTUNITY_SCORE.trend} vs. período anterior
              </span>
            </div>
          </div>
        </div>

        {/* Score Components */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {Object.entries(OPPORTUNITY_SCORE.components).map(([key, component]) => (
            <div key={key} className="bg-white/10 rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5">
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <h4 className="font-semibold text-xs sm:text-sm text-white/90">
                  {key === 'search_interest' ? 'Interés de Búsqueda' :
                   key === 'social_engagement' ? 'Engagement Social' :
                   key === 'competitor_gap' ? 'Gap Competitivo' :
                   key === 'seasonal_index' ? 'Índice Estacional' :
                   key === 'conversion_efficiency' ? 'Eficiencia de CPL' : key}
                </h4>
                <span className="text-xs bg-white/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                  {(component.weight * 100).toFixed(0)}% peso
                </span>
              </div>
              <div className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">{component.score}</div>
              <div className="text-xs text-white/90">
                {component.insight}
              </div>
            </div>
          ))}
        </div>

        {/* Main Recommendation */}
        <div className="mt-4 sm:mt-6 p-3 sm:p-4 lg:p-5 bg-white/20 rounded-lg sm:rounded-xl border-2 border-white/30">
          <div className="flex items-start gap-2 sm:gap-3">
            <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 mt-0.5 sm:mt-1" />
            <div className="min-w-0">
              <p className="font-semibold mb-1 sm:mb-2 text-xs sm:text-sm">Recomendación automática:</p>
              <p className="text-sm sm:text-base">{OPPORTUNITY_SCORE.recommendation.message}</p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-2 sm:mt-3">
                {OPPORTUNITY_SCORE.recommendation.actions.map((action, idx) => (
                  <span key={idx} className="px-2 sm:px-3 py-0.5 sm:py-1 bg-white/20 rounded-lg text-xs font-medium">
                    {action}
                  </span>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-white/90 mt-2 sm:mt-3">
                Confianza: {OPPORTUNITY_SCORE.recommendation.confidence} |
                Prioridad: {OPPORTUNITY_SCORE.recommendation.priority === 'high' ? 'ALTA' :
                            OPPORTUNITY_SCORE.recommendation.priority === 'medium' ? 'MEDIA' : 'BAJA'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Strategic Recommendations */}
      <div className="bg-fitzone-slate rounded-xl sm:rounded-2xl shadow-lg p-3 sm:p-4 lg:p-6 border border-fitzone-purple/10">
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-fitzone-purple rounded-lg sm:rounded-xl flex items-center justify-center">
            <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-fitzone-charcoal">Recomendaciones Estratégicas</h3>
            <p className="text-xs sm:text-sm text-fitzone-textGray">Acciones sugeridas a partir de señales del sector salud</p>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {recommendations.map((rec, idx) => (
            <div key={idx} className={`p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl border-2 ${
              rec.priority === 'high'
                ? 'bg-fitzone-purple/10 border-fitzone-purple/30'
                : rec.priority === 'medium'
                ? 'bg-fitzone-amber/10 border-fitzone-amber/30'
                : 'bg-fitzone-cyan/10 border-fitzone-cyan/30'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3 mb-2 sm:mb-3">
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                    rec.priority === 'high'
                      ? 'bg-fitzone-purple/20 text-fitzone-lightPurple'
                      : rec.priority === 'medium'
                      ? 'bg-fitzone-amber/20 text-fitzone-orange'
                      : 'bg-fitzone-cyan/20 text-fitzone-lightPurple'
                  }`}>
                    {rec.priority === 'high' ? <><Flame className="w-3 h-3" /> ALTA</> :
                     rec.priority === 'medium' ? <><Zap className="w-3 h-3" /> MEDIA</> : <><BarChart3 className="w-3 h-3" /> BAJA</>}
                  </span>
                  <span className="text-xs font-semibold text-fitzone-textGray uppercase">{rec.category}</span>
                </div>
                <div className="text-left sm:text-right flex sm:flex-col items-center sm:items-end gap-2 sm:gap-0">
                  <p className="text-xs text-fitzone-textGray">Confianza</p>
                  <p className="text-sm sm:text-base font-bold text-fitzone-charcoal">{rec.confidence}%</p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-fitzone-charcoal font-medium mb-1 sm:mb-2">{rec.action}</p>
              <p className="text-xs sm:text-sm text-fitzone-emerald font-semibold flex items-center gap-1">
                <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {rec.impact}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Target Audiences */}
      <div className="bg-fitzone-slate rounded-xl sm:rounded-2xl shadow-lg p-3 sm:p-4 lg:p-6 border border-fitzone-purple/10">
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-fitzone-purple rounded-lg sm:rounded-xl flex items-center justify-center">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-fitzone-charcoal">Audiencias Objetivo Auna</h3>
            <p className="text-xs sm:text-sm text-fitzone-textGray">Segmentación sugerida para captación de afiliaciones 2026</p>
          </div>
        </div>

        <div className="grid gap-3 sm:gap-4">
          {audiences.map((aud, idx) => (
            <div key={idx} className="p-3 sm:p-4 lg:p-5 bg-fitzone-darkSlate rounded-lg sm:rounded-xl border border-fitzone-mediumGray/40 hover:border-fitzone-purple/30 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3 mb-2 sm:mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                    <h4 className="font-bold text-fitzone-charcoal text-sm sm:text-base">{aud.name}</h4>
                    <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                      aud.status === 'active' ? 'bg-fitzone-emerald/20 text-fitzone-emerald' : 'bg-fitzone-amber/20 text-fitzone-orange'
                    }`}>
                      {aud.status === 'active' ? <><CheckCircle className="w-3 h-3" /> ACTIVA</> : <><FlaskConical className="w-3 h-3" /> EN PRUEBA</>}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-fitzone-textGray">{aud.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 sm:gap-4 lg:gap-6 mt-3 sm:mt-4 pb-3 sm:pb-4 border-b border-fitzone-mediumGray/40">
                <div>
                  <p className="text-xs text-fitzone-textGray">Tamaño Potencial</p>
                  <p className="text-lg sm:text-xl font-bold text-fitzone-charcoal">{aud.size}</p>
                </div>
                <div>
                  <p className="text-xs text-fitzone-textGray">Tasa de Interacción</p>
                  <p className="text-lg sm:text-xl font-bold text-fitzone-darkPurple">{aud.engagement}</p>
                </div>
                <div>
                  <p className="text-xs text-fitzone-textGray">CPL Objetivo</p>
                  <p className="text-lg sm:text-xl font-bold text-fitzone-purple">{formatMoney(aud.cpl_target)}</p>
                </div>
              </div>

              <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-fitzone-slate rounded-lg border border-fitzone-mediumGray/40">
                <p className="text-xs text-fitzone-textGray mb-0.5 sm:mb-1">Mensaje recomendado:</p>
                <p className="text-xs sm:text-sm font-semibold text-fitzone-charcoal">{aud.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Pillars */}
      <div className="bg-fitzone-charcoal text-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-fitzone-purple/20">
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-fitzone-darkPurple" />
          <h3 className="text-base sm:text-lg font-bold">Pilares de Contenido Sugeridos</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-fitzone-slate rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 border border-fitzone-purple/20">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
              <Network className="w-4 h-4 sm:w-5 sm:h-5 text-fitzone-purple" />
              <p className="text-fitzone-textGray text-xs sm:text-sm font-semibold">Pilar 1: {KEY_MESSAGES.red_integrada.title}</p>
            </div>
            <p className="text-sm sm:text-base font-bold mb-1 sm:mb-2 text-fitzone-charcoal">"{KEY_MESSAGES.red_integrada.message}"</p>
            <p className="text-fitzone-textGray text-xs sm:text-sm mb-2 sm:mb-3">{KEY_MESSAGES.red_integrada.description}</p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Clínicas y centros</span>
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Especialistas conectados</span>
            </div>
          </div>

          <div className="bg-fitzone-slate rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 border border-fitzone-purple/20">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
              <HeartPulse className="w-4 h-4 sm:w-5 sm:h-5 text-fitzone-purple" />
              <p className="text-fitzone-textGray text-xs sm:text-sm font-semibold">Pilar 2: {KEY_MESSAGES.prevencion_oncologica.title}</p>
            </div>
            <p className="text-sm sm:text-base font-bold mb-1 sm:mb-2 text-fitzone-charcoal">"{KEY_MESSAGES.prevencion_oncologica.message}"</p>
            <p className="text-fitzone-textGray text-xs sm:text-sm mb-2 sm:mb-3">{KEY_MESSAGES.prevencion_oncologica.description}</p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Oncosalud</span>
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Detección temprana</span>
            </div>
          </div>

          <div className="bg-fitzone-slate rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 border border-fitzone-purple/20">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
              <Video className="w-4 h-4 sm:w-5 sm:h-5 text-fitzone-purple" />
              <p className="text-fitzone-textGray text-xs sm:text-sm font-semibold">Pilar 3: {KEY_MESSAGES.telemedicina.title}</p>
            </div>
            <p className="text-sm sm:text-base font-bold mb-1 sm:mb-2 text-fitzone-charcoal">"{KEY_MESSAGES.telemedicina.message}"</p>
            <p className="text-fitzone-textGray text-xs sm:text-sm mb-2 sm:mb-3">{KEY_MESSAGES.telemedicina.description}</p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Dr. Auna</span>
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Teleconsulta</span>
            </div>
          </div>

          <div className="bg-fitzone-slate rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 border border-fitzone-purple/20">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-fitzone-purple" />
              <p className="text-fitzone-textGray text-xs sm:text-sm font-semibold">Pilar 4: {KEY_MESSAGES.cobertura_amplia.title}</p>
            </div>
            <p className="text-sm sm:text-base font-bold mb-1 sm:mb-2 text-fitzone-charcoal">"{KEY_MESSAGES.cobertura_amplia.message}"</p>
            <p className="text-fitzone-textGray text-xs sm:text-sm mb-2 sm:mb-3">{KEY_MESSAGES.cobertura_amplia.description}</p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Sin carencia</span>
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Emergencias</span>
            </div>
          </div>

          <div className="bg-fitzone-slate rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 border border-fitzone-purple/20 sm:col-span-2">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-fitzone-purple" />
              <p className="text-fitzone-textGray text-xs sm:text-sm font-semibold">Pilar 5: {KEY_MESSAGES.experiencia_humana.title}</p>
            </div>
            <p className="text-sm sm:text-base font-bold mb-1 sm:mb-2 text-fitzone-charcoal">"{KEY_MESSAGES.experiencia_humana.message}"</p>
            <p className="text-fitzone-textGray text-xs sm:text-sm mb-2 sm:mb-3">{KEY_MESSAGES.experiencia_humana.description}</p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Cuidado cercano</span>
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Calidad Auna</span>
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fitzone-purple/20 text-fitzone-lightPurple rounded text-xs">Trato humano</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
