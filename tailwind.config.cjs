/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#dceaff",
          200: "#b9d5ff",
          300: "#86b8ff",
          400: "#4e92ff",
          500: "#1f6fff",
          600: "#1556db",
          700: "#1243b0",
          800: "#133a8a",
          900: "#15336e"
        }
      },
      boxShadow: {
        soft: "0 4px 24px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};
