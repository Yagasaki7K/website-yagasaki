// @ts-check
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

// https://astro.new/config
export default defineConfig({
    site: "https://yagasaki.vercel.app",
    // Keep the exact URLs the Next.js site served: /about, /blog, /artigo/<slug>
    trailingSlash: "never",
    build: {
        format: "file",
    },
    server: {
        port: 3000,
    },
    preview: {
        port: 3000,
    },
    vite: {
        resolve: {
            alias: {
                "@": fileURLToPath(new URL("./src", import.meta.url)),
            },
        },
    },
});
