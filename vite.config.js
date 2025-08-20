import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    host: true,
    allowedHosts: [
      "all",                       // allow all
      "localhost",                 // allow local
      "arwt4k-3000.bytexl.dev"     // 👈 add your Nimbus host explicitly
    ]
  }
});
