import { BasePage } from '../base.page';
import { CryptoCurrency } from '../../data/enum'

export class PaymentPage extends BasePage {
  
  readonly selects = {
    fastPayment: this.page.locator('#qa-radio-gateway-fast-payments'),
    creditCard: this.page.locator('#qa-radio-gateway-stripe'),
    crypto: this.page.locator('button.payment-button.js-select-payment-btn'),
  };

  readonly checkBoxes = {
    checkbox: this.page.locator('.ppg__label.checkbox'),
  };

  readonly buttons = {
    submit: this.page.locator('button[data-step="2"]'),
  };

  async clickSubmit(): Promise<void> {
    await this.buttons.submit.click();
    await this.page.waitForLoadState();
  };

  async clickCheckbox(): Promise<void> {
    await this.checkBoxes.checkbox.click();
  };

  async selectCryptoCurrency(cryptoId: CryptoCurrency): Promise<void> {
    await this.selects.crypto.click();
    const paymentItem = this.page.locator(`.order-payment__item.js-payment-item[data-id="${cryptoId}"]`);
    await paymentItem.click();
  };
}