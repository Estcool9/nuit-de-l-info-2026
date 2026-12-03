import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2022",
    sourcemap: false,
    cssCodeSplit: true,
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
  },
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}", "projects/**/*.test.{ts,tsx}", "tests/**/*.test.js"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      reportsDirectory: "./coverage",
      include: [
        "src/**/*.{ts,tsx}",
        "projects/demain/src/**/*.{ts,tsx,js}",
        "server.js",
        "server/**/*.js"
      ],
      exclude: ["**/*.test.{ts,tsx,js}", "**/*.d.ts"],
    },
  },
});