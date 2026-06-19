/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Auna Brand Colors — Teal y lima Auna sobre tema CLARO
        // (nombres de tokens históricos; solo cambian los valores hex)
        fitzone: {
          // Primarios — Teal Auna
          purple: '#0096AD',        // Teal Auna principal (accent): bordes, fills, gráficos
          darkPurple: '#007A8C',    // Teal oscuro: botones/headers con texto blanco (≥4,5:1) y hovers
          lightPurple: '#006B7A',   // Teal oscuro para texto sobre tints claros del accent

          // Superficies — Tema claro (navy para heros/header/texto)
          charcoal: '#0D1436',      // Navy Auna: texto principal + heros/header/footer oscuros
          slate: '#FFFFFF',         // Fondo de tarjetas (blanco)
          darkSlate: '#F5F7FA',     // Fondo de página + superficies/tracks claras

          // Acentos tech/datos
          cyan: '#00B0CA',          // Cian brillante Auna (datos)
          electric: '#33C3D9',      // Cian secundario (gráficos)

          // Éxito/Positivo
          emerald: '#008428',       // Verde éxito Auna
          green: '#22A745',         // Verde (positivo)
          lime: '#C2DF0A',          // Lima Auna (acento secundario)

          // Alerta/Advertencia
          red: '#E42525',           // Rojo alerta Auna
          amber: '#FF6900',         // Naranja Auna warning / CTA warm

          // Alias accent warm
          orange: '#FF6900',        // Acento CTA warm secundario (naranja Auna)
          darkOrange: '#CC5400',    // Hover acento warm

          // Neutros — invertidos para tema claro
          white: '#FFFFFF',
          lightGray: '#475569',     // Texto sobre claro (slate gris medio-oscuro)
          textGray: '#5B6472',      // Texto muted (≥4,5:1 sobre blanco/#F5F7FA)
          mediumGray: '#A7AFBE',    // Decorativo / bordes claros
        },
        // Colores oficiales de plataformas — NO modificar
        platform: {
          google:     '#1A73E8',    // Google Trends, Google Search
          tiktok:     '#010101',    // TikTok oficial (negro)
          meta:       '#1877F2',    // Meta / Facebook brand blue
          ga4:        '#E37400',    // Google Analytics 4 oficial
          youtube:    '#FF0000',    // YouTube oficial
          instagram:  '#E4405F',    // Instagram oficial
        },
        // Semantic colors
        success: '#008428',
        warning: '#FF6900',
        error: '#E42525',
        info: '#00B0CA',
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Inter', 'Helvetica Neue', 'sans-serif'],
      },
      backgroundImage: {
        // Gradientes Auna — teal y navy
        'gradient-fitzone': 'linear-gradient(135deg, #0096AD 0%, #007A8C 100%)',
        'gradient-fitzone-dark': 'linear-gradient(135deg, #0D1436 0%, #0096AD 100%)',
        'gradient-fitzone-energy': 'linear-gradient(135deg, #0096AD 0%, #C2DF0A 100%)',
        'gradient-fitzone-tech': 'linear-gradient(135deg, #00B0CA 0%, #33C3D9 100%)',
        'gradient-fitzone-premium': 'linear-gradient(135deg, #0D1436 0%, #007A8C 50%, #0096AD 100%)',
        'gradient-hero': 'linear-gradient(180deg, #0D1436 0%, #102047 100%)',
      },
      boxShadow: {
        'fitzone': '0 12px 32px rgba(0, 150, 173, 0.12)',
        'fitzone-lg': '0 20px 45px rgba(13, 20, 54, 0.12)',
        'fitzone-glow': '0 0 24px rgba(0, 150, 173, 0.25)',
        'card': '0 4px 18px rgba(13, 20, 54, 0.08)',
        'card-hover': '0 8px 28px rgba(0, 150, 173, 0.15)',
      },
      animation: {
        'fadeIn': 'fadeIn 0.5s ease-in-out',
        'slideIn': 'slideIn 0.4s ease-out',
        'slideUp': 'slideUp 0.5s ease-out',
        'pulse-glow': 'pulseGlow 2s infinite',
        'bounce-subtle': 'bounceSubtle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 16px rgba(0, 150, 173, 0.25)' },
          '50%': { boxShadow: '0 0 32px rgba(0, 150, 173, 0.45)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
}
