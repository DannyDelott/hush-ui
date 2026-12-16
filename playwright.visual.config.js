import { defineConfig } from "@playwright/test";

const port = 5193;
const baseURL = "http://127.0.0.1:" + port;
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.visual.js",
  fullyParallel: true,
  workers: 4,
  forbidOnly: true,
  retries: 0,
  reporter: "list",
  snapshotPathTemplate: "{testDir}/visual-current/{projectName}/{arg}{ext}",
  use: {
    baseURL,
    reducedMotion: "reduce",
    deviceScaleFactor: 1,
    locale: "en-US",
    timezoneId: "UTC",
    serviceWorkers: "block",
  },
  projects: ["desktop", "mobile"].flatMap((device) =>
    ["dark", "light"].map((colorScheme) => ({
      name: device + "-" + colorScheme,
      use: {
        colorScheme,
        isMobile: device === "mobile",
        hasTouch: device === "mobile",
        viewport:
          device === "mobile"
            ? { width: 390, height: 844 }
            : { width: 1280, height: 900 },
      },
    })),
  ),
  webServer: {
    command:
      "npx --no-install vite preview --outDir site --host 127.0.0.1 --strictPort --port " +
      port,
    url: baseURL,
  },
});
