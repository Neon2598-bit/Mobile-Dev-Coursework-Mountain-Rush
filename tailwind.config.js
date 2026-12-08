/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',   // fixes a web-only NativeWind error ("Cannot manually set color scheme"). The app has its own dark look, so we do not use dark: classes.
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: { fontFamily: { display: ['Oswald_700Bold'] } }   // class "font-display" = the sporty condensed font
  },
  plugins: []
}
