/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"], // Assurez-vous que vos fichiers React sont inclus ici
  darkMode: 'class', // Assure-toi que 'class' est utilisé pour activer le mode sombre via la classe 'dark'
  theme: {
    extend: {
      'tgreen': {
        '50': '#fffee5',
        '100': '#ffffc7',
        '200': '#fdff96',
        '300': '#f6fd59',
        '400': '#e8f427',
        '500': '#cbdb07',
        '600': '#b6c801',
        '700': '#778506',
        '800': '#5e680c',
        '900': '#4e580f',
        '950': '#293102',
      },
      fontFamily: {
        ibm: ['"IBM Plex Sans"', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
        calibri: ['Calibri', 'sans-serif']
      },
    },
  },
  plugins: [],
};
