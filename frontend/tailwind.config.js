export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { cream: '#FFF8EE', beige: '#F5EBDC', sand: '#E9D9C3', ink: '#2E221B', soft: '#7A685B', brand: '#FC8019', coral: '#F2603E' },
      fontFamily: { display: ['Fraunces', 'Georgia', 'serif'], sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 6px 24px -10px rgba(80,45,20,.22)' }
    }
  },
  plugins: []
}
