import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:8173";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.js",
  webServer: { command: "python3 -m http.server 8173 --bind 127.0.0.1", url: baseURL },
  use: {
    baseURL,
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROME_PATH },
  },
});
