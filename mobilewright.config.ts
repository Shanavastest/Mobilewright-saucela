
import { defineConfig } from 'mobilewright';

export default defineConfig({
  // Android configuration
  platform: 'android',
  bundleId: 'com.saucelabs.mydemoapp.android',
  deviceType: 'emulator',

  // Install APK before executing tests
  installApps: './apps/mda-2.3.0-27.apk',

  // Test configuration
  timeout: 30_000,
  testDir: './tests',

  // Report configuration
  reporter: [
    ['list'],
    ['html'],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          Project: 'Mobilewright Demo',
          Automation: 'Mobilewright',
          Platform: 'Android',
          Device: 'Pixel 7 Emulator',
          Application: 'Sauce Labs My Demo App',
          BundleID: 'com.saucelabs.mydemoapp.android',
          Java: '17',
          Node: '24',
        },
      },
    ],
  ],

  use: {
    animations: 'off',
  },
});
