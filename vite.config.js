import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig(async () => {
  return {
    plugins: [vue()],
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern-compiler"
        }
      }
    },
    server: {
      port: 3000,
    },
    build: {
      target: "esnext",
      minify: "esbuild",
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: [
              "vue",
              "vue-i18n",
              "dayjs"
            ]
          }
        }
      }
    }
  };
});
