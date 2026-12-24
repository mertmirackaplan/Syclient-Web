/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        mint: {
          canvas: "#000000",
          surface: "#0A0A0A",
          subtle: "#111111",
          pill: "#181818",
          border: "#1F1F1F",
          rule: "#1C1C1C",
          ink: "#F5F5F5",
          muted: "#A1A1A1",
          stone: "#737373",
          sage: "#4ADE80",
        },
      },
      fontFamily: {
        sans: ["Space Grotesk", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Consolas", "monospace"],
      },
      borderRadius: {
        sheet: "18px",
      },
    },
  },
  plugins: [],
};
