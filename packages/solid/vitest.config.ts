import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [solid()],
  optimizeDeps: {
    exclude: ["@ui-sdk/core"],
  },
  test: {
    environment: "jsdom",
    isolate: false,
    setupFiles: ["@fluent-ui-sdk/test-utils/setup"],
  },
});
