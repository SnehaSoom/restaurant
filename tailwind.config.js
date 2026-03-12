module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': 'rgba(255, 109, 106, 1)',
        'brand-red-hover': 'rgba(255, 80, 77, 1)',
      },
    },
  },
  plugins: [require('tailwind-scrollbar-hide')],
};
