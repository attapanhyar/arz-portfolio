import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#111318',
        slate: '#1C232B',
        softSlate: '#66707A',
        bone: '#F5F1EA',
        warmWhite: '#FCFAF7',
        emerald: '#0F5B4F',
        gold: '#B68B3D',
        divider: '#D7D2C8'
      },
      boxShadow: {
        editorial: '0 18px 45px rgba(17, 19, 24, 0.08)'
      }
    }
  },
  plugins: []
};

export default config;
