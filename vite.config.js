import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig(({ mode }) => ({
  // Verification builds never read .env.local or production integration credentials.
  ...(mode === "verification" ? { envDir: "tests/verification/environment" } : {}),
  plugins: [
    sveltekit(),
    {
      name: "lowercase-client-assets",
      apply: "build",
      // Keep SvelteKit's directory layout. Content hashes avoid component names in CSS URLs.
      outputOptions(options) {
        if (typeof options.assetFileNames === "string" && options.assetFileNames.startsWith("app/immutable/")) {
          options.hashCharacters = "hex";
          options.assetFileNames = options.assetFileNames.replace("[name].[hash]", "[hash:16]");
        }
        return options;
      }
    }
  ],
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
