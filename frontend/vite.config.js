import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // 98.css trae "@media (not(hover))", que el minificador de Vite 8 (lightningcss)
    // rechaza y rompe el build. El CSS es pequeño y Vercel lo sirve comprimido.
    cssMinify: false,
  },
});
