/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: '#F5F1E7',
        sage: '#8E9E82',
        terracotta: '#C2714F', // Perfect for "Rose" Buddies
        slate: '#6B7A8F',
        mustard: '#E8B042',
        creep: '#D9534F', 
      },
      boxShadow: {
        'clay': 'inset -4px -4px 8px rgba(0,0,0,0.1), inset 4px 4px 8px rgba(255,255,255,0.8), 8px 8px 16px rgba(0,0,0,0.1)',
        'clay-glass': 'inset -4px -4px 8px rgba(0,0,0,0.05), inset 4px 4px 8px rgba(255,255,255,0.4), 8px 8px 16px rgba(0,0,0,0.05)',
      }
    },
  },
  plugins: [],
}