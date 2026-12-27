import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

import { LoginPage } from "../../pages/login.page";

import { requiredEnv } from "../../support/api";

import type { CustomWorld } from "../../support/world";

// ==================================================
// COMMON HELPERS
// ==================================================

/**
 * Retrieve the customer created through the API.
 * Fail immediately if the customer is not available.
 */
function getRegisteredCustomer(world: CustomWorld) {
  if (!world.user) {
    throw new Error("Customer was not created through API");
  }

  return world.user;
}

// ==================================================
// COMMON STEPS - PRECONDITIONS
// ==================================================

/**
 * Verify that the visitor is not authenticated.
 * The user type must be either admin or customer.
 */
Given(
  "I am a {string} who is not signed in",
  async function (this: CustomWorld, userType: string) {
    const supportedRoles = ["admin", "customer"];

    if (!supportedRoles.includes(userType)) {
      throw new Error(`Unknown user type: ${userType}`);
    }

    const loginPage = new LoginPage(this.getPage());

    // Load the application origin before accessing localStorage
    await this.getPage().goto(requiredEnv("BASE_URL"));

    await expect.poll(() => loginPage.hasAuthenticatedSession()).toBe(false);
  },
);

/**
 * Verify that the customer was successfully registered through API.
 */
Given("a registered customer", async function (this: CustomWorld) {
  getRegisteredCustomer(this);
});

// ==================================================
// COMMON STEPS - NAVIGATION
// ==================================================

/**
 * Open the login page.
 */
When("open the login page", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.getPage());

  await loginPage.open(requiredEnv("BASE_URL"));
});

// ==================================================
// COMMON STEPS - ERROR MESSAGES
// ==================================================

/**
 * Verify the default authentication error message.
 */
Then(
  "the default login error message is displayed",
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.getPage());

    const expectedMessage = requiredEnv("DEFAULT_LOGIN_ERROR_MESSAGE");

    await expect(loginPage.errorMessage).toHaveText(expectedMessage);
  },
);

/**
 * Verify an explicit error message.
 * An empty expected value means that no error message should be visible.
 */
Then(
  "the message {string} is displayed",
  async function (this: CustomWorld, expectedMessage: string) {
    const loginPage = new LoginPage(this.getPage());

    if (expectedMessage.trim() === "") {
      await expect(loginPage.errorMessage).toBeHidden();

      return;
    }

    await expect(loginPage.errorMessage).toHaveText(expectedMessage, {
      timeout: 5000,
    });
  },
);

/**
 * Verify that no authenticated session exists.
 */
Then("no session is opened", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.getPage());

  await expect.poll(() => loginPage.hasAuthenticatedSession()).toBe(false);
});

/**
 * Verify that an authenticated session exists.
 */
Then("an authenticated session is opened", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.getPage());

  await expect.poll(() => loginPage.hasAuthenticatedSession()).toBe(true);
});

// ==================================================
// TC-001 - LOGIN FORM DISPLAY
// ==================================================

/**
 * Verify that all required login form elements are visible.
 */
Then(
  "the login form shows the email field, the password field and the submit button",
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.getPage());

    await Promise.all([
      expect(loginPage.emailInput).toBeVisible(),

      expect(loginPage.passwordInput).toBeVisible(),

      expect(loginPage.loginButton).toBeVisible(),
    ]);
  },
);

/**
 * Verify the visibility and accessible name of an authentication button.
 
Then(
  "the {string} button is displayed",
  async function (this: CustomWorld, buttonName: string) {
    const loginPage = new LoginPage(this.getPage());

    await Promise.all([
      expect(loginPage.googleLoginButton).toBeVisible(),

      expect(loginPage.googleLoginButton).toHaveAccessibleName(buttonName),
    ]);
  },
);
*/

// ==================================================
// TC-003 - ADMIN AUTHENTICATION
// ==================================================

/**
 * Authenticate using predefined administrator credentials.
 */
When("I sign in using admin's credentials", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.getPage());

  const adminEmail = requiredEnv("DEMO_ADMIN_EMAIL");

  const adminPassword = requiredEnv("DEMO_ADMIN_PASSWORD");

  await loginPage.signIn(adminEmail, adminPassword, true);

  await loginPage.waitURL(/\/dashboard(?:\/)?(?:[?#].*)?$/);
});

/**
 * Verify administrator dashboard access or denial.
 */
Then(
  "I {string} see the admin's dashboard",
  async function (this: CustomWorld, accessExpectation: string) {
    const loginPage = new LoginPage(this.getPage());

    if (accessExpectation === "can") {
      await expect.poll(() => loginPage.hasAuthenticatedSession()).toBe(true);

      await expect
        .poll(() => loginPage.getCurrentUrl())
        .toMatch(/\/dashboard(?:\/)?(?:[?#].*)?$/);

      await expect(loginPage.salesOverview).toBeVisible();
    } else if (accessExpectation === "cannot") {
      await expect
        .poll(() => loginPage.getCurrentUrl())
        .not.toMatch(/\/dashboard(?:\/)?(?:[?#].*)?$/);

      await expect(loginPage.salesOverview).toBeHidden();
    } else {
      throw new Error(`Unexpected access expectation: ${accessExpectation}`);
    }
  },
);

// ==================================================
// COMMON STEPS - LOGOUT
// ==================================================

/**
 * Sign out without modifying customer information.
 */
Then("sign out without any modification", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.getPage());

  await loginPage.logout();

  await expect.poll(() => loginPage.hasAuthenticatedSession()).toBe(false);
});

// ==================================================
// TC-005 - WRONG PASSWORD
// ==================================================

/**
 * Attempt login with the registered email and an incorrect password.
 */
When(
  "the customer signs in with a wrong password",
  async function (this: CustomWorld) {
    const user = getRegisteredCustomer(this);

    const wrongPassword = requiredEnv("BAD_PWD");

    expect(wrongPassword).not.toBe(user.password);

    const loginPage = new LoginPage(this.getPage());

    await loginPage.signIn(user.email, wrongPassword, false);
  },
);

// ==================================================
// TC-006 - UNKNOWN CUSTOMER
// ==================================================

/**
 * Attempt login with credentials belonging to an unknown customer.
 */
When(
  "the customer signs in with any mail and password",
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.getPage());

    const unknownEmail = requiredEnv("UNKNOWN_EMAIL");

    const wrongPassword = requiredEnv("BAD_PWD");

    await loginPage.signIn(unknownEmail, wrongPassword, false);
  },
);

// ==================================================
// TC-007 - EMPTY OR INVALID CREDENTIALS
// ==================================================

/**
 * Resolve dynamic test values and submit login credentials.
 *
 * GENERATED_EMAIL: Uses the customer created through API.
 * TU_PWD: Uses the valid password stored in .env.
 */
When(
  "I try to log in with {string} as email and {string} as password",
  async function (this: CustomWorld, mail: string, password: string) {
    const email =
      mail === "GENERATED_EMAIL" ? getRegisteredCustomer(this).email : mail;

    const resolvedPassword =
      password === "TU_PWD" ? requiredEnv("TU_PWD") : password;

    const loginPage = new LoginPage(this.getPage());

    await loginPage.signIn(email, resolvedPassword, false);
  },
);

/**
 * Verify the email field validation message.
 */
Then(
  "the email error message should be {string}",
  async function (this: CustomWorld, expectedMessage: string) {
    const loginPage = new LoginPage(this.getPage());

    if (expectedMessage.trim() === "") {
      await expect(loginPage.emailErrorMessage).toBeHidden();

      return;
    }

    await expect(loginPage.emailErrorMessage).toHaveText(expectedMessage);
  },
);

/**
 * Verify the password field validation message.
 */
Then(
  "the password error message should be {string}",
  async function (this: CustomWorld, expectedMessage: string) {
    const loginPage = new LoginPage(this.getPage());

    if (expectedMessage.trim() === "") {
      await expect(loginPage.passwordErrorMessage).toBeHidden();

      return;
    }

    await expect(loginPage.passwordErrorMessage).toHaveText(expectedMessage);
  },
);

// ==================================================
// TC-008 - CASE SENSITIVITY
// ==================================================

/**
 * Attempt login using the correct password with inverted letter casing.
 */
When(
  "the customer signs in with a correct password with inverted casing",
  async function (this: CustomWorld) {
    const user = getRegisteredCustomer(this);

    const loginPage = new LoginPage(this.getPage());

    const invertedPassword = await loginPage.invertCase(user.password);

    await loginPage.signIn(user.email, invertedPassword, false);
  },
);

// ==================================================
// TC-012 / TC-013 / TC-015 - ACCOUNT LOCKOUT
// ==================================================

/**
 * Submit an incorrect password a specified number of times.
 * Each attempt is checked before proceeding to the next one.
 */
When(
  "the customer submits an incorrect password {int} times",
  async function (this: CustomWorld, attempts: number) {
    const user = getRegisteredCustomer(this);

    const loginPage = new LoginPage(this.getPage());

    const wrongPassword = requiredEnv("BAD_PWD");

    if (attempts <= 0) {
      throw new Error("Attempts must be greater than zero");
    }

    if (wrongPassword === user.password) {
      throw new Error("BAD_PWD should not match the user's actual password");
    }

    for (let i = 0; i < attempts; i++) {
      await loginPage.signIn(user.email, wrongPassword, false);

      // Wait for the authentication error to appear
      await loginPage.waitForVisible(loginPage.errorMessage);

      // Verify the expected error message after each attempt
      await expect(loginPage.errorMessage).toHaveText(
        requiredEnv("DEFAULT_LOGIN_ERROR_MESSAGE"),
      );

      // Ensure that no authenticated session was created
      await expect.poll(() => loginPage.hasAuthenticatedSession()).toBe(false);
    }
  },
);

/**
 * Authenticate using the registered customer's valid credentials.
 */
When(
  "the customer signs in with the correct credentials",
  async function (this: CustomWorld) {
    const user = getRegisteredCustomer(this);

    const loginPage = new LoginPage(this.getPage());
    await loginPage.signIn(user.email, user.password, true);
  },
);

/**
 * Verify that the customer account page is displayed.
 */
Then("the account page is displayed", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.getPage());

  await expect
    .poll(() => loginPage.getCurrentUrl())
    .toMatch(/\/account(?:\/)?(?:[?#].*)?$/);
});

// ==================================================
// TC-025 / TC-026 - PROTECTED RESOURCES
// ==================================================

/**
 * Navigate to a requested application page.
 */
When(
  "I try to access the {string} page",
  async function (this: CustomWorld, page: string) {
    const loginPage = new LoginPage(this.getPage());

    const baseUrl = requiredEnv("BASE_URL").replace(/\/+$/, "");

    const targetUrl = new URL(
      page.replace(/^\/+/, ""),
      `${baseUrl}/`,
    ).toString();

    await loginPage.navigate(targetUrl);
  },
);

/**
 * Verify that an unauthenticated visitor is redirected to login.
 */
Then(
  "the visitor is redirected to the login page",
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.getPage());
    await expect
      .poll(() => loginPage.getCurrentUrl())
      .toMatch(/\/auth\/login(?:[?#].*)?$/);
  },
);

// ==================================================
// TC-029 - SESSION INVALIDATION
// ==================================================

/**
 * Navigate back to the previous browser page.
 */
When("I go back to the previous page", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.getPage());

  await loginPage.goBack();
});
