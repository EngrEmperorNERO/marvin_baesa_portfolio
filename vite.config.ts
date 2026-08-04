import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

const blockedPublicAssetNames = new Set([
  "01-landing.png",
  "02-dashboard.png",
  "03-job-requests.png",
  "04-initial-interview.png",
]);

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "127.0.0.1",
    port: 8080,
  },
  plugins: [
    react(),
    {
      name: "exclude-blocked-project-media",
      generateBundle(_, bundle) {
        Object.entries(bundle).forEach(([fileName, output]) => {
          if (output.type === "asset" && output.name && blockedPublicAssetNames.has(output.name)) {
            delete bundle[fileName];
          }
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
