import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontSize: {
        'xs-2': ['8px', { lineHeight: '8px' }],
        xs: ['10px', { lineHeight: '10px' }],
        sm: ['12px', { lineHeight: '12px' }],
        base: ['14px', { lineHeight: '14px' }],
        md: ['16px', { lineHeight: '16px' }],
        lg: ['18px', { lineHeight: '18px' }],
        xl: ['20px', { lineHeight: '20px' }],
        '2xl': ['24px', { lineHeight: '24px' }],
        '3xl': ['28px', { lineHeight: '28px' }],
        '4xl': ['32px', { lineHeight: '32px' }],
        '5xl': ['36px', { lineHeight: '36px' }],
        '6xl': ['42px', { lineHeight: '42px' }],
      },
      colors: {
        primary: {
          50: '#edf3ff',
          100: '#d6e4ff',
          200: '#adc8ff',
          300: '#84a9ff',
          400: '#5c8cff',
          500: '#3366ff',
          600: '#0047AB',
          700: '#003a8c',
          800: '#002c6d',
          900: '#001f4d',
        },

        text: {
          primary: '#1c1c1c',
          secondary: '#4b5563',
          muted: '#6b7280',
          inverse: '#ffffff',
        },

        background: {
          base: '#ffffff',
          muted: '#f8fafc',
          subtle: '#f1f5f9',
        },

        border: {
          default: '#e5e7eb',
          strong: '#d1d5db',
        },
      },
    },
  },
  plugins: [],
};

export default config;
