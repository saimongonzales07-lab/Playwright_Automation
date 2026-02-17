import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('I open the login page', async function () {
  await this.page.goto('https://example.com/login');
});

When(
  'I enter username {string} and password {string}',
  async function (username: string, password: string) {
    await this.page.fill('#username', username);
    await this.page.fill('#password', password);
  }
);

When('I click the login button', async function () {
  await this.page.click('#loginButton');
});

Then('I should see the dashboard', async function () {
  await expect(this.page).toHaveURL(/dashboard/);
});
