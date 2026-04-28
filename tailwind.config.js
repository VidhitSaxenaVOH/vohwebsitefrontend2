// module.exports = {
//   theme: {
//     extend: {
//       fontFamily: {
//         poppins: ["var(--font-poppins)", "sans-serif"],
//         ibm: ["var(--font-ibm)", "sans-serif"],
//       },
//     },
//   },
//   plugins: [],
// };


module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        ibm: ["var(--font-ibm-plex-sans)", "sans-serif"],
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
