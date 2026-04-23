import { BasePage } from '../base.page';
import { Location, Currency, Offer } from '../../data/enum'

export class SelectionPage extends BasePage {
  
  readonly selects = {
    location: this.page.locator('label[data-name="location"]'),
    currency: this.page.locator('label[data-name="currency_code"]'),
    offer: this.page.locator('input[type="radio"]'),
  };

  readonly inputs = {
    email: this.page.locator('input[name="email"]'),
  };

  readonly buttons = {
    submit: this.page.locator('button[type="submit"]'),
  };

  async selectFromDropdown (dropdownName: 'location' | 'currency_code', value: string): Promise<void> {
    const selector = `[data-name="${dropdownName}"]`;
    const option = this.page.locator(`${selector} ul li[data-id="${value}"]`);
    await this.page.locator(`${selector} b`).click();
    await option.click();
  };

  async selectLocation(countryId: Location): Promise<void> {
    await this.selectFromDropdown('location', countryId);
  };

  async selectCurrency(currencyId: Currency): Promise<void> {
    await this.selectFromDropdown('currency_code', currencyId);
  };

  async selectOffer(offer: Offer): Promise<void> {
    const radioButton = this.page.locator(`b.currency_code_variable[data-offer_id="${offer}"]`);
    await radioButton.click();
  };

  async fillEmail(email: string): Promise<void> {
    await this.inputs.email.click();
    await this.inputs.email.fill(email);
  };

  async clickSubmitButton(): Promise<void> {
    await this.buttons.submit.click();
    await this.page.waitForLoadState();
  };

}

