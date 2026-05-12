import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fff8ed",
        paper: "#fffdf8",
        wheat: "#f2d7a7",
        butter: "#ffd982",
        berry: "#a8324f",
        "berry-dark": "#76243a",
        cocoa: "#2f211b",
        "cocoa-soft": "#6f5145",
        sage: "#7f9675",
        "sage-dark": "#4f6547",
      },
      boxShadow: {
        soft: "0 24px 70px rgba(47, 33, 27, 0.16)",
      },
      fontFamily: {
        sans: [
          "Microsoft YaHei",
          "PingFang SC",
          "Hiragino Sans GB",
          "Arial",
          "sans-serif",
        ],
        serif: ["Songti SC", "SimSun", "STSong", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
