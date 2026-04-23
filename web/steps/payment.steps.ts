import { PaymentPage } from '../pages/payment.page';
import { test } from '../../fixture/setup.fixture';
import { CryptoCurrency } from '../../data/enum';
import { expect } from '@playwright/test';
import { RgxURLCoinpayments, RgxURLkassa, RgxURLCheckout } from '../../data/data';

export class PaymentSteps {
  constructor(private paymentPage: PaymentPage) { }

  async selectCrypto(cryptoId: CryptoCurrency): Promise<void> {
    await test.step(`Select Crypto currency`, async () => {
      await this.paymentPage.selectCryptoCurrency(cryptoId);
    });
  }

  async clickCheckBox(): Promise<void> {
    await test.step(`Click checkbox`, async () => {
      await this.paymentPage.clickCheckbox();
    });
  };

  async clickPayViaCrypto(): Promise<void> {
    await test.step(`Click Pay button via crypto`, async () => {
      await this.paymentPage.clickSubmit();
      await expect(this.paymentPage.page).toHaveURL(RgxURLCoinpayments);
    });
  };

  async clickPayViaFastPayment(): Promise<void> {
    await test.step(`Click Pay button via fast payment`, async () => {
      await this.paymentPage.clickSubmit();
      await expect(this.paymentPage.page).toHaveURL(RgxURLkassa);
    });
  };

  async clickPayViaCreditCard(): Promise<void> {
    await test.step(`Click Pay button via credit card`, async () => {
      await this.paymentPage.clickSubmit();
      await expect(this.paymentPage.page).toHaveURL(RgxURLCheckout);
    });
  };
}