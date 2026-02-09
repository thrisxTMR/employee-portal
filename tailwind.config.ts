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
    },
  },
  plugins: [],
};

export default config;
