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

let browser: Browser | undefined;

setDefaultTimeout(30_000);

// 1. Launch browser before all scenarios
BeforeAll(async () => {
  browser = await chromium.launch({
    headless: process.env.HEADLESS !== "false",
    slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : undefined,
  });
});

// 2. Create browser context for ALL scenarios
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

// 3. Create a customer through API
// Only scenarios tagged with @customer
Before({ tags: "@customer" }, async function (this: CustomWorld, { pickle }) {
  this.api = await createApiContext();

  const caseTag = pickle.tags
    .map((tag) => tag.name)
    .find((name) => name.startsWith("@LOGIN-TC-"));

  const label = (caseTag ?? "@case").slice(1).toLowerCase();

  // Create user through API
  this.user = await registerUser(this.api, requiredEnv("TU_PWD"), label);

  // Save generated user in dataset
  await saveUserToDataset(this.user, label);
});

// 4. Capture screenshot and clean scenario resources
After(async function (this: CustomWorld, scenario) {
  try {
    if (scenario.result?.status === Status.FAILED && this.page) {
      const screenshot = await this.page.screenshot({
        fullPage: true,
      });

      await this.attach(screenshot, "image/png");
    }
  } finally {
    try {
      await this.context?.close();
    } finally {
      try {
        await this.api?.dispose();
      } finally {
        this.page = undefined;
        this.context = undefined;
        this.api = undefined;
        this.user = undefined;
      }
    }
  }
});

// 5. Close browser after all scenarios
AfterAll(async () => {
  await browser?.close();

  browser = undefined;
});
