import { BasePage } from '../base.page';

export class WelcomePage extends BasePage{

  readonly buttons = {
    login: this.page.locator('#qa-header-cabinet-login'),
  };

  async clickLogIn(): Promise<void> {
    await this.buttons.login.click();
    await this.page.waitForLoadState();
  };

}