import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: process.env.BASE_URL ?? 'http://localhost:3123' },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'npm run build && npx next start -p 3123',
        url: 'http://localhost:3123',
        reuseExistingServer: true,
        timeout: 240_000,
      },
  projects: [
    { name: 'phone', use: { ...devices['iPhone 13'] } },
    { name: 'laptop', use: { viewport: { width: 1440, height: 900 } } },
  ],
});
