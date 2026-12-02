// @ts-check

class AdactinLoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.searchHotelLink = page.getByRole('link', { name: 'Search Hotel' });
    this.userGreeting = page.locator('input[value^="Hello "]');
  }

  async goto() {
    await this.page.goto('https://adactinhotelapp.com/');
  }

  /**
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { AdactinLoginPage };
