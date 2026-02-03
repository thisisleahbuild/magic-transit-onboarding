/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cf: {
          // Black and white theme
          black: '#000000',       // Black for primary elements
          darkest: '#0A0A0A',     // Near black
          darker: '#1A1A1A',      // Very dark gray
          dark: '#2A2A2A',        // Dark gray
          mediumDark: '#404040',  // Medium-dark gray
          medium: '#666666',      // Medium gray
          mediumLight: '#808080', // Medium-light gray
          light: '#999999',       // Light-medium gray
          lighter: '#CCCCCC',     // Light gray
          
          // Legacy color names (mapped to grayscale)
          orange: '#000000',      // Black
          blue: '#1A1A1A',        // Very dark gray
          darkBlue: '#0A0A0A',    // Near black
          lightBlue: '#CCCCCC',   // Light gray
          purple: '#404040',      // Dark gray
          teal: '#666666',        // Medium gray
          success: '#2A2A2A',     // Dark gray
          warning: '#808080',     // Medium gray
          error: '#1A1A1A',       // Very dark gray
          pending: '#999999',     // Light-medium gray
          
          // Standard gray scale (light theme)
          gray: {
            50: '#F9FAFB',        // Lightest
            100: '#F3F4F6',
            200: '#E5E7EB',
            300: '#D1D5DB',
            400: '#9CA3AF',
            500: '#6B7280',
            600: '#4B5563',
            700: '#374151',
            800: '#1F2937',
            900: '#111827',       // Darkest
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.5), 0 10px 20px -2px rgba(0, 0, 0, 0.3)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.5)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
        'glow-orange': '0 0 1px rgba(255, 255, 255, 0.3)',
        'glow-blue': '0 0 1px rgba(255, 255, 255, 0.3)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      }
    },
  },
  plugins: [],
}
