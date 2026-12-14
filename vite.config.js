import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig(({ mode }) => ({
  // Verification builds never read .env.local or production integration credentials.
  ...(mode === "verification" ? { envDir: "tests/verification/environment" } : {}),
  plugins: [sveltekit()],
  server: {
    fs: {
      allow: [projectRoot]
    }
  },
  build: {
    target: "es2022",
    minify: "esbuild",
    cssMinify: "esbuild",
    sourcemap: false,
    rollupOptions: {
      treeshake: {
        preset: "recommended"
      }
    }
  },
  esbuild: {
    legalComments: "none",
    treeShaking: true
  }
}));
