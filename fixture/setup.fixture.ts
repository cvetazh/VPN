import { test as base } from '@playwright/test';
import { WelcomePage } from "../web/pages/welcome.page";
import { LoginPage } from "../web/pages/login.page";
import { SignUpPage } from "../web/pages/signup.page";
import { SelectionPage } from "../web/pages/selection.page";
import { PaymentPage } from "../web/pages/payment.page";
import { WelcomSteps } from "../web/steps/welcom.steps";
import { LoginSteps } from "../web/steps/login.steps";
import { SignUpSteps } from "../web/steps/signup.steps";
import { SelectionSteps } from "../web/steps/selection.steps";
import { PaymentSteps } from "../web/steps/payment.steps";

type SetupFixtures = {
  welcomePage: WelcomePage;
  loginPage: LoginPage;
  signupPage: SignUpPage;
  selectionPage: SelectionPage;
  welcomSteps: WelcomSteps;
  loginSteps: LoginSteps;
  signUpSteps: SignUpSteps;
  selectionSteps: SelectionSteps;
  paymentPage: PaymentPage;
  paymentSteps: PaymentSteps;
};

export const test = base.extend<SetupFixtures>({

  welcomePage: async ({ page }, use) => await use(new WelcomePage(page)),
  loginPage: async ({ page }, use) => await use(new LoginPage(page)),
  signupPage: async ({ page }, use) => await use(new SignUpPage(page)),
  selectionPage: async ({ page }, use) => await use(new SelectionPage(page)),
  paymentPage: async ({ page }, use) => await use(new PaymentPage(page)),

  welcomSteps: async ({ welcomePage }, use) => await use(new WelcomSteps(welcomePage)),
  loginSteps: async ({ loginPage }, use) => await use(new LoginSteps(loginPage)),
  signUpSteps: async ({ signupPage }, use) => await use(new SignUpSteps(signupPage)),
  selectionSteps: async ({ selectionPage }, use) => await use(new SelectionSteps(selectionPage)),
  paymentSteps: async ({ paymentPage }, use) => await use(new PaymentSteps(paymentPage)),

})

