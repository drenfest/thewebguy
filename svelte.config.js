import adapter from "@sveltejs/adapter-node";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter(),
    appDir: "app",
    csp: {
      mode: "auto",
      directives: {
        "base-uri": ["self"],
        "object-src": ["none"],
        "frame-ancestors": ["self"],
        "form-action": ["self", "https://*.tawk.to"],
        "script-src": ["self", "https://www.googletagmanager.com", "https://*.tawk.to", "https://cdn.jsdelivr.net"]
      }
    },
    alias: {
      $lib: "src/lib"
    },
    serviceWorker: {
      files: (file) =>
        file.startsWith("fonts/") ||
        file.startsWith("icons/") ||
        file === "apple-touch-icon.png" ||
        file === "favicon.ico" ||
        file === "favicon.svg" ||
        file === "favicon-16x16.png" ||
        file === "favicon-32x32.png" ||
        file === "site.webmanifest"
    }
  }
};

export default config;
