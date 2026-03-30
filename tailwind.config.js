/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sn: {
          bg: '#0F1117',
          sidebar: '#161B27',
          card: '#1A1F2E',
          violet: '#6C63FF',
          teal: '#00D9A6',
          text: '#E8EAF0',
          muted: '#8892A4',
          border: '#2A3142',
          indexed: '#22C55E',
          pending: '#F59E0B'
        }
      },
      borderRadius: {
        xl2: '20px',
        xl3: '24px'
      },
      boxShadow: {
        glowViolet: '0 14px 48px rgba(108, 99, 255, 0.35)',
        glowTeal: '0 14px 48px rgba(0, 217, 166, 0.22)'
      }
    }
  }
}
