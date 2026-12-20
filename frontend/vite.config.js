import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // XP.css (y antes 98.css) trae selectores que el minificador de Vite 8 (lightningcss)
    // rechaza y rompen el build. El CSS es pequeño y Vercel lo sirve comprimido.
    cssMinify: false,
  },
});
