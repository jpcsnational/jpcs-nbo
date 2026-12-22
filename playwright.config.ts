import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: { baseURL: 'http://localhost:4329', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run build && npm run start -- --port 4329',
    url: 'http://localhost:4329',
  },
  projects: [
    { name: 'phone', use: devices['iPhone 14'] },
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
  ],
});
