import { World, setWorldConstructor } from "@cucumber/cucumber";

import type { IWorldOptions } from "@cucumber/cucumber";

import type { BrowserContext, Page, APIRequestContext } from "playwright";

import type { TestUser } from "./api";

export class CustomWorld extends World {
  context?: BrowserContext;

  page?: Page;

  api?: APIRequestContext;
  user?: TestUser;

  constructor(options: IWorldOptions) {
    super(options);
  }

  getPage(): Page {
    if (!this.page) {
      throw new Error("Page is not initialized");
    }

    return this.page;
  }
}

setWorldConstructor(CustomWorld);
