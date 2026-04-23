import { WelcomePage } from '../pages/welcome.page';
import { test } from '../../fixture/setup.fixture';
import { expect } from '@playwright/test';
import { URLfreevpnplanet } from '../../data/data';

export class WelcomSteps {
  constructor(private readonly welcomePage: WelcomePage) {}

  async clickTheLogInButton(): Promise<void> {
    await test.step(`Click the “Log In” button`, async () => {
      await this.welcomePage.clickLogIn();
      await expect(this.welcomePage.page).toHaveURL(URLfreevpnplanet);
    });
  }
}
