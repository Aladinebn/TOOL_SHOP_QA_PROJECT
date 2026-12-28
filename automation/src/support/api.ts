/**
 * Playwright API client and request context type.
 */
import playwright, { type APIRequestContext } from "playwright";

/**
 * Node.js utility for generating unique identifiers.
 */
import { randomUUID } from "node:crypto";

/**
 * File system utilities for test data persistence.
 */
import { appendFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";

/**
 * Represents a customer account used during automated tests.
 *
 * Contains the credentials and optional identifier of the test user.
 */
export interface TestUser {
  email: string;
  password: string;
  id?: number | string;
}

// ==================================================
// ENVIRONMENT CONFIGURATION
// ==================================================

/**
 * Retrieve a required environment variable.
 *
 * Throws an error if the variable is missing or empty.
 *
 * @param name - Name of the environment variable.
 * @returns The configured environment variable value.
 * @throws Error if the environment variable is not defined.
 */
export function requiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

// ==================================================
// API CONTEXT INITIALIZATION
// ==================================================

/**
 * Create an isolated Playwright API request context.
 *
 * Uses API_URL as the base URL and configures JSON as the
 * expected response format through the Accept header.
 *
 * @returns A new APIRequestContext instance.
 */
export function createApiContext(): Promise<APIRequestContext> {
  return playwright.request.newContext({
    baseURL: requiredEnv("API_URL"),

    extraHTTPHeaders: {
      Accept: "application/json",
    },
  });
}

// ==================================================
// TEST DATA GENERATION
// ==================================================

/**
 * Generate a unique email address for a test customer.
 *
 * The test case label identifies the scenario, while randomUUID()
 * ensures uniqueness across test executions.
 *
 * @param label - Identifier associated with the test case.
 * @returns A unique email address.
 */
function uniqueEmail(label: string): string {
  const safeLabel = label.toLowerCase().replace(/[^a-z0-9-]/g, "-");

  return `qa-${safeLabel}-${randomUUID()}@example.test`;
}

// ==================================================
// USER REGISTRATION VIA API
// ==================================================

/**
 * Register a new customer through the application API.
 *
 * Generates a unique email address, submits the registration
 * request and retrieves the created customer's identifier.
 *
 * @param api - Playwright API request context.
 * @param password - Password assigned to the new customer.
 * @param label - Test case identifier used for email generation.
 * @returns The registered customer's credentials and ID.
 * @throws Error if the registration request does not return HTTP 201.
 */
export async function registerUser(
  api: APIRequestContext,
  password: string,
  label: string,
): Promise<TestUser> {
  // Generate a unique email address for the new customer
  const email = uniqueEmail(label);

  // Submit the customer registration request
  const response = await api.post("/users/register", {
    data: {
      email,
      password,

      first_name: "QA",
      last_name: "Login",

      address: {
        street: "QA Street 1",
        house_number: "1",
        city: "QA City",
        state: "QA State",
        country: "Country",
        postal_code: "1000",
      },

      phone: "0000000000",
      dob: "1990-01-01",
    },
  });

  // Ensure that the API successfully created the customer
  if (response.status() !== 201) {
    throw new Error(
      `User registration failed: HTTP ${response.status()} ${await response.text()}`,
    );
  }

  // Extract the generated customer ID from the API response
  const body = (await response.json()) as {
    id?: number | string;
  };

  // Return the customer information for subsequent test steps
  return {
    email,
    password,
    id: body.id,
  };
}

// ==================================================
// TEST DATA PERSISTENCE
// ==================================================

/**
 * Persist generated customer information in a JSONL dataset.
 *
 * Each customer is stored as a separate JSON record.
 * Existing records are preserved through appendFile().
 *
 * Passwords are intentionally excluded from the dataset.
 *
 * @param user - Registered customer information.
 * @param testCase - Test case identifier associated with the customer.
 */
export async function saveUserToDataset(
  user: TestUser,
  testCase: string,
): Promise<void> {
  // Define the location of the generated test data file
  const filePath = resolve(process.cwd(), "test-data", "generated-users.jsonl");

  // Create the destination directory if it does not exist
  await mkdir(dirname(filePath), {
    recursive: true,
  });

  // Build the customer record without storing sensitive credentials
  const record = {
    testCase,
    email: user.email,
    userId: user.id ?? null,
    createdAt: new Date().toISOString(),
  };

  // Append the record without overwriting existing test data
  await appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
}
