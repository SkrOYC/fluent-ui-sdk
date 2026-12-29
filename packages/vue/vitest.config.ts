import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: "jsdom",
    isolate: false,
    setupFiles: ["@fluent-ui-sdk/test-utils/setup"],
  },
});
