class AdactinLoginPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://adactinhotelapp.com/');
  }

  async login(username, password) {
    await this.page.locator('#username').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  get searchHotelLink() {
    return this.page.getByRole('link', { name: 'Search Hotel' });
  }

  get userGreeting() {
    return this.page.locator('input[value^="Hello "]');
  }
}

module.exports = { AdactinLoginPage };
