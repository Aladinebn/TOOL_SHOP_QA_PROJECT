import type { Page, Locator } from "playwright";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly googleLoginButton: Locator;
  readonly emailErrorMessage: Locator;
  readonly passwordErrorMessage: Locator;
  readonly logoutButton: Locator;
  readonly navMenu: Locator;
  readonly salesOverview: Locator;

  constructor(page: Page) {
    super(page);

    this.emailInput = page.locator('[data-test="email"]');

    this.passwordInput = page.locator('[data-test="password"]');

    this.loginButton = page.locator('[data-test="login-submit"]');

    this.logoutButton = page.locator('[data-test="nav-sign-out"]');

    this.googleLoginButton = page.getByRole("button", {
      name: "Sign in with Google",
    });

    this.emailErrorMessage = page.locator('[data-test="email-error"]');

    this.passwordErrorMessage = page.locator('[data-test="password-error"]');

    this.errorMessage = page.locator('[data-test="login-error"]');

    this.navMenu = page.locator('[data-test="nav-menu"]');

    this.salesOverview = page.getByRole("heading", {
      name: "Sales over the years",
    });
  }

  // Open login page
  async open(baseUrl: string): Promise<void> {
    if (!baseUrl) {
      throw new Error("BASE_URL is not configured");
    }
    const loginUrl = new URL("/auth/login", baseUrl).toString();
    await this.navigate(loginUrl);

    // Navigate to the login page
    const response = await this.page.goto(loginUrl, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    console.log("\n========== LOGIN PAGE DEBUG ==========");

    // Navigation information
    console.log("Requested URL:", loginUrl);
    console.log("HTTP Status:", response?.status());
    console.log("Final URL:", this.page.url());
    console.log("Page title:", await this.page.title());

    // Check whether the expected elements exist in the DOM
    console.log("Email locator count:", await this.emailInput.count());

    console.log("Password locator count:", await this.passwordInput.count());

    console.log("Login button locator count:", await this.loginButton.count());

    try {
      await this.emailInput.waitFor({
        state: "visible",
        timeout: 15000,
      });
    } catch {
      // Retrieve the rendered page content for diagnosis
      const bodyText = await this.page
        .locator("body")
        .innerText()
        .catch(() => "Unable to retrieve page content");

      console.error("LOGIN PAGE FAILED TO LOAD");
      console.error("Current URL:", this.page.url());
      console.error("Page title:", await this.page.title());
      console.error("Rendered content:", bodyText.slice(0, 1000));

      console.log("======================================");

      throw new Error(
        "Login page was not rendered correctly. Check CI debug logs.",
      );
    }

    console.log("Login form loaded successfully.");
    console.log("======================================\n");
  }

  // Login action
  async signIn(email: string, password: string): Promise<void> {
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  //logout action
  async logout(): Promise<void> {
    await this.click(this.navMenu);
    await this.click(this.logoutButton);
  }

  // Get authentication error message
  async getErrorMessage(): Promise<string> {
    await this.waitForVisible(this.errorMessage);
    return await this.getText(this.errorMessage);
  }

  async getEmailErrorMessage(): Promise<string> {
    await this.waitForVisible(this.emailErrorMessage);
    return await this.getText(this.emailErrorMessage);
  }

  async getPasswordErrorMessage(): Promise<string> {
    await this.waitForVisible(this.passwordErrorMessage);
    return await this.getText(this.passwordErrorMessage);
  }

  // Check authenticated session
  async hasAuthenticatedSession(): Promise<boolean> {
    return await this.page.evaluate(() => {
      return localStorage.getItem("auth-token") !== null;
    });
  }

  // Check page's Url
  async waitURL(url: RegExp): Promise<void> {
    await this.page.waitForURL(url, {
      timeout: 15000,
      waitUntil: "domcontentloaded",
    });
  }

  async invertCase(text: string): Promise<string> {
    return text
      .split("")
      .map((char) =>
        char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase(),
      )
      .join("");
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }
}
