import { BasePage } from '../base.page';

export class LoginPage extends BasePage {
  readonly links = {
    signup: this.page.locator('a[data-test-id="login-signup-link"]'),
  };

  async clickSignUp(): Promise<void> {
    await this.links.signup.click();
    await this.page.waitForLoadState();
  }
}
