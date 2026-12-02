// @ts-check
const { After, Before, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { mkdirSync } = require('node:fs');

setDefaultTimeout(30_000);

Before(async function () {
  mkdirSync('test-results/cucumber-videos', { recursive: true });
  this.browser = await chromium.launch({ headless: false });
  this.context = await this.browser.newContext({
    recordVideo: { dir: 'test-results/cucumber-videos' },
  });
  this.page = await this.context.newPage();
});

After(async function () {
  try {
    if (this.context) {
      await this.context.close();
    }
  } finally {
    if (this.browser) {
      await this.browser.close();
    }
  }
});
