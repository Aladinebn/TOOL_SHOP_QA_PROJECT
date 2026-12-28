import {
  BeforeAll,
  AfterAll,
  Before,
  After,
  Status,
  setDefaultTimeout,
} from "@cucumber/cucumber";

import { chromium } from "playwright";

import type { Browser } from "playwright";

import type { CustomWorld } from "./world";

import {
  createApiContext,
  registerUser,
  requiredEnv,
  saveUserToDataset,
} from "./api";

// Shared browser instance reused across scenarios
let browser: Browser | undefined;

// Set the default timeout for Cucumber steps and hooks
setDefaultTimeout(30_000);

// ==================================================
// BROWSER LIFECYCLE
// ==================================================

/**
 * Launch the browser once before executing the test suite.
 *
 * Browser visibility and execution speed are controlled
 * through the HEADLESS and SLOW_MO environment variables.
 */
BeforeAll(async () => {
  browser = await chromium.launch({
    headless: process.env.HEADLESS !== "false",
    slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : undefined,
  });
});

/**
 * Create an isolated browser context and page before each scenario.
 *
 * Each scenario receives its own browser context to prevent
 * browser state from being shared between scenarios.
 */
Before(async function (this: CustomWorld) {
  if (!browser) {
    throw new Error("Browser is not initialized");
  }

  this.context = await browser.newContext({
    viewport: {
      width: 1440,
      height: 900,
    },
    locale: process.env.LOCALE ?? "en-US",
  });

  this.page = await this.context.newPage();
});

// ==================================================
// TEST DATA SETUP
// ==================================================

/**
 * Register a dedicated customer for scenarios tagged with @customer.
 *
 * Creates an API request context, registers a unique customer
 * and persists the generated customer information in the test dataset.
 *
 * @param pickle - Cucumber scenario metadata used to identify the test case.
 */
Before({ tags: "@customer" }, async function (this: CustomWorld, { pickle }) {
  this.api = await createApiContext();

  // Retrieve the login test case tag associated with the scenario
  const caseTag = pickle.tags
    .map((tag) => tag.name)
    .find((name) => name.startsWith("@LOGIN-TC-"));

  // Generate a readable label for the test customer
  const label = (caseTag ?? "@case").slice(1).toLowerCase();

  // Register a new customer through the application API
  this.user = await registerUser(this.api, requiredEnv("TU_PWD"), label);

  // Persist generated customer information for traceability
  await saveUserToDataset(this.user, label);
});

// ==================================================
// SCENARIO CLEANUP
// ==================================================

/**
 * Capture a screenshot when a scenario fails and release its resources.
 *
 * The browser context and API request context are closed after each
 * scenario, and scenario-specific references are cleared from CustomWorld.
 *
 * @param scenario - Cucumber scenario execution result.
 */
After(async function (this: CustomWorld, scenario) {
  try {
    // Attach a screenshot to the Cucumber report when the scenario fails
    if (scenario.result?.status === Status.FAILED && this.page) {
      const screenshot = await this.page.screenshot({
        fullPage: true,
      });

      await this.attach(screenshot, "image/png");
    }
  } finally {
    // Ensure all scenario resources are released, even if cleanup fails
    try {
      await this.context?.close();
    } finally {
      try {
        await this.api?.dispose();
      } finally {
        // Reset scenario-specific references
        this.page = undefined;
        this.context = undefined;
        this.api = undefined;
        this.user = undefined;
      }
    }
  }
});

// ==================================================
// BROWSER SHUTDOWN
// ==================================================

/**
 * Close the shared browser after all scenarios have finished.
 */
AfterAll(async () => {
  await browser?.close();

  browser = undefined;
});
