/* eslint-disable @typescript-eslint/no-var-requires */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Archivo", "sans-serif"],
        body: ["Archivo", "sans-serif"]
      },
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        line: "var(--line)"
      },
      letterSpacing: {
        wide: "0.08em"
      },
      boxShadow: {
        soft: "0 24px 50px var(--shadow)"
      }
    }
  },
  plugins: [require("@tailwindcss/typography")]
};
