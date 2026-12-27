import type { Page, Locator } from "playwright";

export class BasePage {
  constructor(protected readonly page: Page) {}

  // Navigation
  async navigate(url: string): Promise<void> {
    await this.page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
  }

  // Mouse interactions
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  // Form interactions
  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async clear(locator: Locator): Promise<void> {
    await locator.clear();
  }

  // Keyboard interactions
  async press(locator: Locator, key: string): Promise<void> {
    await locator.press(key);
  }

  // Element information
  async getText(locator: Locator): Promise<string> {
    return (await locator.innerText()).trim();
  }

  async getInputValue(locator: Locator): Promise<string> {
    return await locator.inputValue();
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  async isEnabled(locator: Locator): Promise<boolean> {
    return await locator.isEnabled();
  }

  // Element synchronization
  async waitForVisible(locator: Locator): Promise<void> {
    await locator.waitFor({ state: "visible", timeout: 10000 });
  }

  // check URL
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
