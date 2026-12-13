import { defineConfig } from "allure";

export default defineConfig({
  name: "Mobilewright Demo",
  output: "./allure-report",
  plugins: {
    allure2: {
      options: {
        reportName: "Mobilewright Demo",
        singleFile: false,
        reportLanguage: "en"
      }
    }
  }
});
