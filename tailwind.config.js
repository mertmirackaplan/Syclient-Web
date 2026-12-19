/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        mint: {
          canvas: "#F4F3EF",
          surface: "#FFFFFF",
          subtle: "#F2F1EC",
          pill: "#ECEBE6",
          border: "#E5E4DE",
          rule: "#E8E7E1",
          ink: "#141413",
          muted: "#6E6D67",
          stone: "#8C8B85",
          sage: "#3F7D58",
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
