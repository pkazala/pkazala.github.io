/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  // Hover styles only on devices that can hover, so taps never leave
  // links stuck in their hover state on phones.
  future: { hoverOnlyWhenSupported: true },
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          ...defaultTheme.fontFamily.sans,
        ],
      },
      transitionTimingFunction: {
        // Strong ease-out for UI feedback (Emil Kowalski's curve).
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
      colors: {
        paper: "#fbfbfa",
        ink: "#171717",
        muted: "#5f6368",
      },
    },
  },
  plugins: [],
};
