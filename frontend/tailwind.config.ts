import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'var(--font-cereal)',
          'Airbnb Cereal App',
          'Cereal',
          'Circular',
          '-apple-system',
          'BlinkMacSystemFont',
          'Roboto',
          'sans-serif',
        ],
        cereal: [
          'var(--font-cereal)',
          'Airbnb Cereal App',
          'Cereal',
          'Circular',
          '-apple-system',
          'BlinkMacSystemFont',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        airbnb: {
          red: "#FF385C",
          darkRed: "#E00B41",
          black: "#222222",
          gray: "#717171",
          lightGray: "#F7F7F7",
          border: "#DDDDDD",
        },
      },
      boxShadow: {
        airbnb: "0 6px 16px rgba(0,0,0,0.12)",
        airbnbHover: "0 6px 20px rgba(0,0,0,0.18)",
        modal: "0 8px 28px rgba(0,0,0,0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
