/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        roboto: ["Roboto-Regular", "sans-serif"],
        "roboto-bold": ["Roboto-Bold", "sans-serif"],
        "roboto-italic": ["Roboto-Italic", "sans-serif"],
        "roboto-extrabold": ["Roboto-ExtraBold", "sans-serif"],
        "roboto-medium": ["Roboto-Medium", "sans-serif"],
        "roboto-mediumitalic": ["Roboto-MediumItalic", "sans-serif"],
        "roboto-bolditalic": ["Roboto-BoldItalic", "sans-serif"],
        "roboto-extrabolditalic": ["Roboto-ExtraBoldItalic", "sans-serif"],
      },
      colors: {
        primary: {
          100: '#0A477E0A',
          200: '#0A477E1A',
          300: '#0A477E',
        },
        secondary: {
          100: '#1D9DD90A',
          200: '#1D9DD91A',
          300: '#1D9DD9',
        },
        accent: {
          100: '#FBFBFD'
        },
        black: {
          DEFAULT: '#000000',
          100: '#8C8E98',
          200: '#666876',
          300: '#191d31',
        },
        danger: '#F75555',
          
      },
    },
  },
  plugins: [],
}