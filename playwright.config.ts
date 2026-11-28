import { defineConfig, devices } from '@playwright/test'

const PORT = Number(process.env.PORT ?? 3000)
const BASE_URL = process.env.PLAYWRIGHT_BASE_URL ?? `http://localhost:${PORT}`

// Browsers come from the shared Playwright server in actives/.infra (ws://127.0.0.1:3340/, same
// version as @playwright/test here). CI, or PW_LOCAL_BROWSERS=1, launches local browsers instead.
const sharedBrowsers =
  process.env.CI || process.env.PW_LOCAL_BROWSERS === '1'
    ? undefined
    : {
        wsEndpoint: process.env.PW_WS_ENDPOINT ?? 'ws://127.0.0.1:3340/',
        exposeNetwork: '<loopback>',
      }

export default defineConfig({
  // Remote browsers fetch Vite's unbundled dev modules through the server's tunnel: pages load about
  // twice as slowly (1.9 s vs 0.9 s measured), so assertions get three times Playwright's 5 s default.
  expect: { timeout: sharedBrowsers ? 15_000 : 5_000 },
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : sharedBrowsers ? 4 : undefined, // 4: the shared server and its tunnel saturate above that
  reporter: process.env.CI ? [['html'], ['github']] : 'list',
  use: {
    connectOptions: sharedBrowsers,
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: 'pnpm dev',
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
})
