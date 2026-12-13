
import { defineConfig } from 'mobilewright';

export default defineConfig({
  platform: 'android',
  bundleId: 'com.saucelabs.mydemoapp.android',
  deviceType: 'emulator',
  timeout: 30_000,
  testDir: './tests',

  reporter: [
    ['list'],
    ['allure-playwright', {
      resultsDir: 'allure-results',
      detail: true,
      suiteTitle: false,
    }],
  ],

  use: {
    animations: 'off',
  },
});
