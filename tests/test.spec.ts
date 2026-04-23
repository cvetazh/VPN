import { test } from '../fixture/setup.fixture';
import { Location, Currency, Offer, CryptoCurrency } from '../data/enum'
import { FREE_VPN_PLANET_URL, PLANET_CONFIG_URL, PERSONAL_FREE_VPN_PLANET_URL } from '../data/routes'
import { EMAIL } from '../data/data';

test('Sign Up Verification', async ({ welcomSteps, page, loginSteps, signUpSteps }) => {
  await page.goto(FREE_VPN_PLANET_URL);
  await welcomSteps.clickTheLogInButton();
  await loginSteps.clickTheSignUpButton();
  await signUpSteps.enterEmailAndClickNext(EMAIL);
  await signUpSteps.clickCheckBoxAndClickGetSubscription();
});

test('Personal VPN Purchase Verification (RU) via Crypto', async ({ selectionSteps, page, paymentSteps }) => {
  await page.goto(PLANET_CONFIG_URL);
  await selectionSteps.selectLocation(Location.FRANCE);
  await selectionSteps.selectCurrency(Currency.EUR);
  await selectionSteps.selectOffer(Offer.ONE_YEAR);
  await selectionSteps.enterEmailAndClickNext(EMAIL);
  await paymentSteps.selectCrypto(CryptoCurrency.DOGE);
  await paymentSteps.clickCheckBox();
  await paymentSteps.clickPayViaCrypto();
});

test('Personal VPN Purchase Verification (RU) via FastPayment', async ({ selectionSteps, page, paymentSteps }) => {
  await page.goto(PLANET_CONFIG_URL);
  await selectionSteps.selectLocation(Location.GERMANY);
  await selectionSteps.selectCurrency(Currency.RUB);
  await selectionSteps.selectOffer(Offer.TWO_DAYS);
  await selectionSteps.enterEmailAndClickNext(EMAIL);
  await paymentSteps.clickCheckBox();
  await paymentSteps.clickPayViaFastPayment();
});

test('Personal VPN Purchase Verification (EN) via Crypto', async ({ selectionSteps, page, paymentSteps }) => {
  await page.goto(PERSONAL_FREE_VPN_PLANET_URL);
  await selectionSteps.selectLocation(Location.USA);
  await selectionSteps.selectOffer(Offer.ONE_YEAR);
  await selectionSteps.enterEmailAndClickNext(EMAIL);
  await paymentSteps.selectCrypto(CryptoCurrency.DAI);
  await paymentSteps.clickCheckBox();
  await paymentSteps.clickPayViaCrypto();
});

test('Personal VPN Purchase Verification (EN) via CreditCard', async ({ selectionSteps, page, paymentSteps }) => {
  await page.goto(PERSONAL_FREE_VPN_PLANET_URL);
  await selectionSteps.selectLocation(Location.USA);
  await selectionSteps.selectOffer(Offer.ONE_YEAR);
  await selectionSteps.enterEmailAndClickNext(EMAIL);
  await paymentSteps.clickCheckBox();
  await paymentSteps.clickPayViaCreditCard();
});