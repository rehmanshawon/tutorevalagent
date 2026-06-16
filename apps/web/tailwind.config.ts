import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17202a',
        meadow: '#2f6f5e',
        amberline: '#d99b2b',
        cloud: '#f7f8fa'
      }
    }
  },
  plugins: []
};

export default config;
