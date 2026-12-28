import type { Page, Locator } from "playwright";

/**
 * Base Page Object Model.
 *
 * Provides reusable browser interactions and synchronization methods
 * shared by all page objects in the application.
 */
export class BasePage {
  constructor(protected readonly page: Page) {}

  /**
   * Navigate to the specified URL.
   *
   * Waits until the DOM content is loaded before proceeding.
   *
   * @param url - Destination URL.
   */
  async navigate(url: string): Promise<void> {
    await this.page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
  }

  // ==============================
  // Mouse Interactions
  // ==============================

  /**
   * Click on the specified element.
   *
   * @param locator - Locator identifying the target element.
   */
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  // ==============================
  // Form Interactions
  // ==============================

  /**
   * Fill an input field with the specified value.
   *
   * @param locator - Locator identifying the input element.
   * @param value - Text to enter into the field.
   */
  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  /**
   * Clear the current value of an input field.
   *
   * @param locator - Locator identifying the input element.
   */
  async clear(locator: Locator): Promise<void> {
    await locator.clear();
  }

  // ==============================
  // Keyboard Interactions
  // ==============================

  /**
   * Perform a keyboard action on the specified element.
   *
   * @param locator - Locator identifying the target element.
   * @param key - Keyboard key or key combination to press.
   */
  async press(locator: Locator, key: string): Promise<void> {
    await locator.press(key);
  }

  // ==============================
  // Element Information
  // ==============================

  /**
   * Retrieve the visible text content of an element.
   *
   * Trims leading and trailing whitespace from the returned text.
   *
   * @param locator - Locator identifying the target element.
   * @returns The element's trimmed text content.
   */
  async getText(locator: Locator): Promise<string> {
    return (await locator.innerText()).trim();
  }

  /**
   * Retrieve the current value of an input element.
   *
   * @param locator - Locator identifying the input element.
   * @returns The input's current value.
   */
  async getInputValue(locator: Locator): Promise<string> {
    return await locator.inputValue();
  }

  /**
   * Check whether an element is currently visible.
   *
   * @param locator - Locator identifying the target element.
   * @returns True if the element is visible, otherwise false.
   */
  async isVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  /**
   * Check whether an element is enabled and can receive user interaction.
   *
   * @param locator - Locator identifying the target element.
   * @returns True if the element is enabled, otherwise false.
   */
  async isEnabled(locator: Locator): Promise<boolean> {
    return await locator.isEnabled();
  }

  // ==============================
  // Element Synchronization
  // ==============================

  /**
   * Wait until the specified element becomes visible.
   *
   * @param locator - Locator identifying the target element.
   */
  async waitForVisible(locator: Locator): Promise<void> {
    await locator.waitFor({ state: "visible", timeout: 10000 });
  }

  // ==============================
  // URL Information
  // ==============================

  /**
   * Retrieve the current browser URL.
   *
   * @returns The current page URL.
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
