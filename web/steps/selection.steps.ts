import { SelectionPage } from '../pages/selection.page';
import { test } from '../../fixture/setup.fixture';
import { Location, Currency, Offer } from '../../data/enum'

export class SelectionSteps {
  constructor(private selectionPage: SelectionPage) { }

  async selectLocation(countryId: Location): Promise<void> {
    await test.step(`Select location`, async () => {
      await this.selectionPage.selectLocation(countryId);
    });
  };

  async selectCurrency(currencyId: Currency): Promise<void> {
    await test.step(`select currency`, async () => {
      await this.selectionPage.selectCurrency(currencyId);
    });
  };

  async selectOffer(offer: Offer): Promise<void> {
    await test.step(`select offer`, async () => {
      await this.selectionPage.selectOffer(offer);
    });
  };

  async enterEmailAndClickNext(email: string): Promise<void> {
    await test.step(`Enter email and click Next button`, async () => {
      await this.selectionPage.fillEmail(email);
      await this.selectionPage.clickSubmitButton();
    });
  };
}