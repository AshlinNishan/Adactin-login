// @ts-check
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { mkdirSync } = require('node:fs');
const { AdactinLoginPage } = require('../pages/adactin-login.page');
const credentials = require('../test-data/adactin-credentials.local');

Given('I open the Adactin login page', async function () {
  this.loginPage = new AdactinLoginPage(this.page);
  await this.loginPage.goto();
});

When('I log in with the valid account', async function () {
  await this.loginPage.login(credentials.username, credentials.password);
});

Then('I should see the hotel search page', async function () {
  await expect(this.page).toHaveURL(/SearchHotel\.php$/);
  await expect(this.loginPage.searchHotelLink).toBeVisible();
  await expect(this.loginPage.userGreeting).toHaveValue(`Hello ${credentials.username}!`);

  mkdirSync('screenshots', { recursive: true });
  await this.page.screenshot({
    path: 'screenshots/adactin-after-login.png',
    fullPage: true,
  });
});
