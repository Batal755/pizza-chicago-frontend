import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Конфигурация Vitest для фронтенда Pizza Chicago.
// - plugin react: поддержка JSX/TSX в тестах компонентов;
// - environment 'jsdom': эмуляция DOM и localStorage;
// - globals true: describe/it/expect доступны без импорта;
// - setupFiles: подключает jest-dom матчеры и общие хелперы;
// - alias '@' -> ./src: повторяет пути из tsconfig.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
