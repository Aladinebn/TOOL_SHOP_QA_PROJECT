import type { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

/**
 * Page Object Model for the login page.
 *
 * Encapsulates login form elements, authentication actions,
 * validation messages and session management operations.
 */
export class LoginPage extends BasePage {
  // Login form elements
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  // Authentication and validation messages
  readonly errorMessage: Locator;
  readonly emailErrorMessage: Locator;
  readonly passwordErrorMessage: Locator;

  // Navigation and dashboard elements
  readonly logoutButton: Locator;
  readonly navMenu: Locator;
  readonly salesOverview: Locator;

  /**
   * Initialize login page locators.
   *
   * @param page - Playwright page instance inherited from BasePage.
   */
  constructor(page: Page) {
    super(page);

    // Locate login form fields and submit button
    this.emailInput = page.locator('[data-test="email"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-submit"]');

    // Locate navigation elements used after authentication
    this.logoutButton = page.locator('[data-test="nav-sign-out"]');
    this.navMenu = page.locator('[data-test="nav-menu"]');

    // Locate general and field-specific validation messages
    this.emailErrorMessage = page.locator('[data-test="email-error"]');
    this.passwordErrorMessage = page.locator('[data-test="password-error"]');
    this.errorMessage = page.locator('[data-test="login-error"]');

    // Locate the dashboard heading displayed after successful authentication
    this.salesOverview = page.getByRole("heading", {
      name: "Sales over the years",
    });
  }

  /**
   * Open the application login page.
   *
   * @param baseUrl - Base URL of the application.
   * @throws Error if the base URL is not configured.
   */
  async open(baseUrl: string): Promise<void> {
    if (!baseUrl) {
      throw new Error("BASE_URL is not configured");
    }

    const loginUrl = new URL("/auth/login", baseUrl).toString();
    await this.navigate(loginUrl);
  }

  /**
   * Submit the login form using the provided credentials.
   *
   * @param email - User email address.
   * @param password - User password.
   */
  async signIn(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Sign out the currently authenticated user.
   *
   * Opens the navigation menu and selects the sign-out option.
   */
  async logout(): Promise<void> {
    await this.click(this.navMenu);
    await this.click(this.logoutButton);
  }

  /**
   * Retrieve the general authentication error message.
   *
   * Waits until the message becomes visible before reading its content.
   *
   * @returns The displayed authentication error message.
   */
  async getErrorMessage(): Promise<string> {
    await this.waitForVisible(this.errorMessage);
    return await this.getText(this.errorMessage);
  }

  /**
   * Retrieve the email field validation message.
   *
   * @returns The displayed email validation message.
   */
  async getEmailErrorMessage(): Promise<string> {
    await this.waitForVisible(this.emailErrorMessage);
    return await this.getText(this.emailErrorMessage);
  }

  /**
   * Retrieve the password field validation message.
   *
   * @returns The displayed password validation message.
   */
  async getPasswordErrorMessage(): Promise<string> {
    await this.waitForVisible(this.passwordErrorMessage);
    return await this.getText(this.passwordErrorMessage);
  }

  /**
   * Check whether an authentication token exists in local storage.
   *
   * @returns True if an authentication token exists, otherwise false.
   */
  async hasAuthenticatedSession(): Promise<boolean> {
    return await this.page.evaluate(() => {
      return localStorage.getItem("auth-token") !== null;
    });
  }

  /**
   * Wait until the browser navigates to the expected URL.
   *
   * @param url - Regular expression matching the expected URL.
   */
  async waitURL(url: RegExp): Promise<void> {
    await this.page.waitForURL(url, {
      timeout: 15000,
      waitUntil: "domcontentloaded",
    });
  }

  /**
   * Invert the letter casing of a given string.
   *
   * Used to generate test data for case-sensitivity scenarios.
   *
   * @param text - Original string.
   * @returns String with inverted letter casing.
   */
  async invertCase(text: string): Promise<string> {
    return text
      .split("")
      .map((char) =>
        char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase(),
      )
      .join("");
  }

  /**
   * Navigate back to the previous browser history entry.
   */
  async goBack(): Promise<void> {
    await this.page.goBack();
  }
}
