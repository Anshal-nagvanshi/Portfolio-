/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      sm: "350px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    colors: {
      /* Ultra Dark Color Palette */
      primary: "#4f46e5", // Darker Indigo
      secondary: "#db2777", // Darker Pink
      accent: "#0891b2", // Darker Cyan
      success: "#059669", // Darker Emerald
      warning: "#d97706", // Darker Amber
      danger: "#dc2626", // Darker Red
      
      /* Ultra Dark Background Colors */
      dark: "#000000", // Pure Black
      darker: "#000000", // Pure Black
      light: "#0f0f0f", // Very Dark Gray
      
      /* Dark Text Colors */
      textPrimary: "#ffffff", // Pure White
      textSecondary: "#9ca3af", // Dark Gray
      textMuted: "#4b5563", // Darker Gray
      
      /* Gradient Colors */
      gradientStart: "#1e1b4b", // Dark Indigo
      gradientEnd: "#312e81", // Darker Indigo
      gradientAccent: "#831843", // Dark Pink
      gradientAccentEnd: "#be185d", // Darker Pink
      
      /* Legacy Colors (keeping for compatibility) */
      brown: "#4f46e5",
      lightBrown: "#6366f1",
      darkBrown: "#3730a3",
      black: "#000000",
      white: "#ffffff",
      cyan: "#0891b2",
      lightCyan: "#0e7490",
      darkCyan: "#155e75",
      orange: "#d97706",
      lightOrange: "#ea580c",
      darkOrange: "#c2410c",
      grey: "#4b5563",
      lightGrey: "#6b7280",
      darkGrey: "#374151",
    },
    extend: {
      boxShadow: {
        primaryShadow: "0px 0px 20px 0px rgba(99, 102, 241, 0.5)",
        primaryBigShadow: "10px 10px 1000px 500px rgba(99, 102, 241, 0.3)",
        primaryMediumShadow: "10px 10px 200px 150px rgba(99, 102, 241, 0.5)",
        secondaryBigShadow: "10px 10px 10000px 500px rgba(236, 72, 153, 0.3)",
        secondaryMediumShadow: "10px 10px 2000px 150px rgba(236, 72, 153, 0.5)",
        accentShadow: "0px 0px 20px 0px rgba(6, 182, 212, 0.5)",
        accentBigShadow: "10px 10px 1000px 500px rgba(6, 182, 212, 0.3)",
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #831843 0%, #be185d 100%)',
        'gradient-accent': 'linear-gradient(135deg, #0891b2 0%, #155e75 100%)',
        'gradient-dark': 'linear-gradient(135deg, #000000 0%, #0f0f0f 100%)',
      },
    },
    fontFamily: {
      body: ["Josefin Sans"],
      special: ['"Nunito"'],
    },
  },
  plugins: [],
};
