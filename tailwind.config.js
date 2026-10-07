/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bgLight: '#F7FAFF',
        primary: {
          50: '#F0F7FF',
          100: '#E0EFFE',
          200: '#BAE0FD',
          300: '#7CC8FA',
          400: '#5BA8F5', // Soft sky blue
          500: '#3B82F6',
          600: '#1F5FBF', // Deeper blue for contrast
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        navy: {
          800: '#1E293B',
          900: '#1B2A41', // Dark slate/navy body text
        },
        mutedBlue: '#64748B',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 4px 20px -2px rgba(91, 168, 245, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        'subtle-hover': '0 12px 30px -4px rgba(31, 95, 191, 0.12), 0 4px 10px -2px rgba(0, 0, 0, 0.04)',
        'glow': '0 0 20px rgba(91, 168, 245, 0.35)',
      },
      maxWidth: {
        'content': '1100px',
      }
    },
  },
  plugins: [],
}
