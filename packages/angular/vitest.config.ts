import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    isolate: false,
    setupFiles: ["@fluent-ui-sdk/test-utils/setup", "./vitest.setup.ts"],
  },
});
