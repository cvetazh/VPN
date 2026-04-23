import { LoginPage } from '../pages/login.page';
import { test } from '../../fixture/setup.fixture';
import { expect } from '@playwright/test';
import { URLAccount } from '../../data/data';

export class LoginSteps {
  constructor(private loginPage: LoginPage) { }
  
  async clickTheSignUpButton(): Promise<void> {
    await test.step(`Click the “Sign Up” button`, async () => {
      await this.loginPage.clickSignUp();
      await expect(this.loginPage.page).toHaveURL(URLAccount);
    });
  }
}