import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      workbox: {
        // Cloudflare Pages 308-redirects /index.html -> /. Navigations can't be
        // answered with a redirected response, so precache and serve "/" instead.
        navigateFallback: "/",
        manifestTransforms: [
          async (entries) => ({
            manifest: entries.map((e) =>
              e.url === "index.html" ? { ...e, url: "/" } : e,
            ),
            warnings: [],
          }),
        ],
      },
    }),
  ],
});
