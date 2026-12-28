import { World, setWorldConstructor } from "@cucumber/cucumber";

import type { IWorldOptions } from "@cucumber/cucumber";

import type { BrowserContext, Page, APIRequestContext } from "playwright";

import type { TestUser } from "./api";

/**
 * Custom Cucumber World implementation.
 *
 * Provides scenario-level storage for browser resources,
 * API request contexts and dynamically generated test users.
 *
 * Each scenario receives its own CustomWorld instance,
 * ensuring isolation between scenario executions.
 */
export class CustomWorld extends World {
  // Browser resources used during the current scenario
  context?: BrowserContext;
  page?: Page;

  // API context and customer data associated with the scenario
  api?: APIRequestContext;
  user?: TestUser;

  /**
   * Initialize the custom Cucumber World.
   *
   * @param options - Cucumber World configuration options.
   */
  constructor(options: IWorldOptions) {
    super(options);
  }

  /**
   * Retrieve the Playwright page associated with the current scenario.
   *
   * @returns The initialized Playwright Page instance.
   * @throws Error if the page has not been initialized.
   */
  getPage(): Page {
    if (!this.page) {
      throw new Error("Page is not initialized");
    }

    return this.page;
  }
}

/**
 * Register CustomWorld as the default World implementation
 * used by Cucumber step definitions and hooks.
 */
setWorldConstructor(CustomWorld);
