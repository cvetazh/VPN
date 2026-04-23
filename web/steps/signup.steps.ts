import { test } from '../../fixture/setup.fixture';
import { expect } from '@playwright/test';
import { SignUpPage } from '../pages/signup.page';
import { RgxURLCheckout, checkText } from '../../data/data';

export class SignUpSteps {
  constructor(private signUpPage: SignUpPage) { }

  async enterEmailAndClickNext (email: string): Promise<void> {
    await test.step(`Fill Email and click button Next`, async () => {
      await this.signUpPage.fillEmail(email);
      await this.signUpPage.clickNextButton();
      await expect(this.signUpPage.texts.textHelp).toHaveText(checkText);
    });
  }

  async clickCheckBoxAndClickGetSubscription(): Promise<void> {
    await test.step(`click checkBox and click GetSubscription`, async () => {
      await this.signUpPage.clickCheckbox();
      await this.signUpPage.clickGetSubscriptionButton();
      await expect(this.signUpPage.page).toHaveURL(RgxURLCheckout);
      await expect(this.signUpPage.buttons.submit).toBeAttached();
    });
  }
}