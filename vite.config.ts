import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const devApiTarget = env.VITE_DEV_API_TARGET;

  // The backend origin lives in the environment only (see .env.spec); never
  // hardcode it here. Production gets its target from API_BOOKING_URL.
  if (command === "serve" && !devApiTarget) {
    throw new Error(
      "VITE_DEV_API_TARGET is not set. Add it to .env (copy the keys from .env.spec), e.g. VITE_DEV_API_TARGET=http://localhost:8800",
    );
  }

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
          target: devApiTarget,
          changeOrigin: true,
        },
      },
    },
  };
});
