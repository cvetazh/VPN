import { BasePage } from '../base.page';

export class SignUpPage extends BasePage {
  readonly inputs = {
    email: this.page.locator('input[data-test-id="order-email-input"]'),
  };

  readonly buttons = {
    next: this.page.locator('button[data-test-id="order-login-submit-button"]'),
    getSubscription: this.page.locator('button[data-test-id="order-payment-submit-button"]'),
    submit: this.page.locator('.SubmitButton-TextContainer'),
  };

  readonly checkBoxes = {
    checkbox: this.page.locator('.p-checkbox-box'),
  };

  readonly texts = {
    textHelp: this.page.locator('p[data-test-id="order-email-input-help"]'),
  };

  async fillEmail(email: string): Promise<void> {
    await this.inputs.email.click();
    await this.inputs.email.fill(email);
  };

  async clickNextButton(): Promise<void> {
    await this.buttons.next.click();
    await this.page.waitForLoadState();
  };

  async clickCheckbox(): Promise<void> {
    await this.checkBoxes.checkbox.click();
  };

  async clickGetSubscriptionButton(): Promise<void> {
    await this.buttons.getSubscription.click();
  };
}
