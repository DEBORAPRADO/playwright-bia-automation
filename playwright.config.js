// @ts-check

const { defineConfig } =
require('@playwright/test');

module.exports = defineConfig({

  use: {

    headless: false,

    viewport: {
      width: 1280,
      height: 720
    },

    actionTimeout: 15000,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure'
  }
});
