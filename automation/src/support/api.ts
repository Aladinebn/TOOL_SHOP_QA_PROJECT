// Playwright API client and request context type
import playwright, { type APIRequestContext } from "playwright";

// Generate unique identifiers for test users
import { randomUUID } from "node:crypto";

// File system utilities for persisting generated test data
import { appendFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";

// Represents a test user created through the API
export interface TestUser {
  email: string;
  password: string;
  id?: number | string;
}

// ==============================
// Environment Configuration
// ==============================

// Retrieve a required environment variable.
// Throw an error if the variable is missing or empty.
export function requiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

// ==============================
// API Context Initialization
// ==============================

// Create an isolated API request context.
// The base URL is loaded from the .env file.
// Accept header specifies that the API responses should be JSON.
export function createApiContext(): Promise<APIRequestContext> {
  return playwright.request.newContext({
    baseURL: requiredEnv("API_URL"),

    extraHTTPHeaders: {
      Accept: "application/json",
    },
  });
}

// ==============================
// Test Data Generation
// ==============================

// Generate a unique email address for each test user.
// The test case label helps identify the scenario.
// randomUUID() prevents email duplication between test executions.
function uniqueEmail(label: string): string {
  const safeLabel = label.toLowerCase().replace(/[^a-z0-9-]/g, "-");

  return `qa-${safeLabel}-${randomUUID()}@example.test`;
}

// ==============================
// User Registration via API
// ==============================

// Register a new customer through the API.
// Each registration uses a unique email address.
// Return the created user's credentials and ID.
export async function registerUser(
  api: APIRequestContext,
  password: string,
  label: string,
): Promise<TestUser> {
  // Generate a unique email for the new customer
  const email = uniqueEmail(label);

  // Send the registration request with the customer information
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

  // Validate the HTTP response status.
  // HTTP 201 indicates that the customer was successfully created.
  if (response.status() !== 201) {
    throw new Error(
      `User registration failed: HTTP ${response.status()} ${await response.text()}`,
    );
  }

  // Extract the generated user ID from the API response
  const body = (await response.json()) as {
    id?: number | string;
  };

  // Return the created user's information for later test steps
  return {
    email,
    password,
    id: body.id,
  };
}

// ==============================
// Test Data Persistence
// ==============================

// Save the generated user information into a JSONL dataset.
// Each user is stored on a separate line.
// Existing records are preserved because appendFile() adds new entries.
export async function saveUserToDataset(
  user: TestUser,
  testCase: string,
): Promise<void> {
  // Define the dataset file location
  const filePath = resolve(process.cwd(), "test-data", "generated-users.jsonl");

  // Create the test-data directory if it does not already exist
  await mkdir(dirname(filePath), {
    recursive: true,
  });

  // Build the dataset record.
  // Passwords are intentionally excluded from the persisted dataset.
  const record = {
    testCase,
    email: user.email,
    userId: user.id ?? null,
    createdAt: new Date().toISOString(),
  };

  // Append the new user record without overwriting existing records
  await appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
}
