import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// Default backend for the dev proxy; override with VITE_DEV_API_TARGET in .env.
const DEFAULT_DEV_API_TARGET = "http://31.187.73.201:8800";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");

  return {
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "@components": path.resolve(__dirname, "./src/components"),
        "@data": path.resolve(__dirname, "./src/data"),
      },
    },
    plugins: [react()],
    server: {
      // Keep the API same-origin in development too: /api/* is proxied to the
      // backend, so the SPA always calls /api/ (see netlify.toml for prod).
      proxy: {
        "/api": {
          target: env.VITE_DEV_API_TARGET || DEFAULT_DEV_API_TARGET,
          changeOrigin: true,
        },
      },
    },
  };
});
