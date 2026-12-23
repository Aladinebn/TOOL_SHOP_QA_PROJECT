# Automation Framework — Playwright, TypeScript & Cucumber

This folder contains the UI automation framework for the QA portfolio project. It uses **Cucumber.js as the test runner**, **Gherkin for BDD scenarios**, and **Playwright for browser automation and API-based test-data setup**.

## 1. Technology Stack

| Area                  | Technology                   | Purpose                                             |
| --------------------- | ---------------------------- | --------------------------------------------------- |
| BDD / Test runner     | Cucumber.js                  | Executes `.feature` files and step definitions      |
| Scenario language     | Gherkin                      | Describes behaviour using Given / When / Then       |
| Browser automation    | Playwright                   | Controls Chromium and browser contexts              |
| Programming language  | TypeScript                   | Implements steps, pages, hooks and helpers          |
| Assertions            | Playwright `expect`          | Provides retrying UI and page assertions            |
| Design pattern        | Page Object Model (POM)      | Separates page locators/actions from scenarios      |
| API test-data setup   | Playwright APIRequestContext | Creates customer accounts before selected scenarios |
| Test-data persistence | JSONL                        | Records generated test-user metadata                |
| Reporting             | Cucumber HTML report         | Stores scenario execution results                   |

> **Runner note:** Cucumber.js is the test runner. The project uses the `playwright` library for browser and API operations. `@playwright/test` is used for its `expect` assertion API only; tests are not executed with `npx playwright test`.

## 2. Application Under Test

**Practice Software Testing — Toolshop**  
Application: <https://practicesoftwaretesting.com/>  
API: <https://api.practicesoftwaretesting.com/>

Current UI automation focus:

- Login form and authentication
- Valid and invalid credentials
- Empty fields and email validation
- Special-character input handling
- Customer and administrator access
- Failed-login threshold and account lockout
- Session management and logout
- Access to protected pages

## 3. Folder Structure

```text
automation/
├── features/
│   └── ui/
│       ├── home.feature
│       └── login.feature
│
├── src/
│   ├── pages/
│   │   ├── base.page.ts
│   │   ├── home.page.ts
│   │   └── login.page.ts
│   │
│   ├── step-definitions/
│   │   └── ui/
│   │       ├── home.steps.ts
│   │       └── login.steps.ts
│   │
│   └── support/
│       ├── api.ts
│       ├── hooks.ts
│       ├── world.ts
│       └── world-helpers.ts
│
├── test-data/
│   └── generated-users.jsonl
│
├── reports/
├── .env                 # Local only; do not commit
├── .env.example
├── .gitignore
├── cucumber.cjs
├── package.json
└── tsconfig.json
```

The structure may expand as API test suites, additional application modules and reporting integrations are added.

## 4. Architecture

### Feature files

Gherkin scenarios are stored in `features/`. They describe expected behaviour and use tags to classify or select tests.

### Step definitions

Files under `src/step-definitions/` map Gherkin steps to TypeScript code. They orchestrate page objects, test data and assertions.

### Page Objects

- `BasePage`: common browser interactions and navigation helpers.
- `HomePage`: homepage-specific locators and actions.
- `LoginPage`: login form locators, authentication actions and session-related helpers.

Page Objects should contain page-specific locators and browser interactions. Assertions about business expectations generally belong in step definitions.

### Support

- `world.ts`: defines the custom Cucumber World and scenario-scoped state, including the Playwright page, browser context, API context and generated user.
- `hooks.ts`: launches the browser, creates a new browser context for each scenario, conditionally registers customer accounts, captures screenshots on failure and closes resources.
- `api.ts`: creates API request contexts, registers test customers, generates unique email addresses and persists generated-user metadata.
- `world-helpers.ts`: contains reusable helpers for accessing scenario context and test data.

## 5. API-Based Test Data Setup

Scenarios tagged with `@customer` use a Cucumber `Before` hook to register a new customer through the application API.

The generated account is stored in the scenario's `CustomWorld` and can be accessed by its step definitions. This allows tests to use a fresh account without registering through the UI.

Generated user metadata is appended to:

```text
test-data/generated-users.jsonl
```

Each JSONL line records information such as the test-case label, generated email, user ID and creation timestamp. Passwords should not be written to this file.

The generated dataset is local test output and should be excluded from Git. Closing an API request context does not delete the registered user from the application. Add an API cleanup step only if the application exposes a supported deletion endpoint and the test strategy requires it.

## 6. Environment Variables

Create a local `.env` file in this folder, using `.env.example` as a template.

Example:

```env
BASE_URL=https://practicesoftwaretesting.com
API_URL=https://api.practicesoftwaretesting.com

HEADLESS=true
LOCALE=en-US

TU_PWD=ReplaceWithValidTestPassword123!
BAD_PWD=ReplaceWithInvalidTestPassword456!
UNKNOWN_EMAIL=unknown@example.test

DEFAULT_LOGIN_ERROR_MESSAGE=Invalid email or password

DEMO_ADMIN_EMAIL=your-admin-test-email
DEMO_ADMIN_PASSWORD=your-admin-test-password
```

Use credentials that are valid for the test environment. Do not commit `.env`, passwords, tokens, API keys or real customer data. Keep `.env.example` populated with placeholders only.

## 7. Installation

Run these commands from the `automation/` directory.

Install project dependencies:

```bash
npm install
```

Install Chromium:

```bash
npx playwright install chromium
```

Create the local environment file:

```bash
cp .env.example .env
```

On Windows PowerShell, you can copy it with:

```powershell
Copy-Item .env.example .env
```

Then update `.env` with the appropriate test credentials and configuration.

## 8. Running Tests

Check TypeScript types:

```bash
npm run typecheck
```

Validate feature files and step-definition bindings without executing the scenarios:

```bash
npx cucumber-js --dry-run
```

Run all Cucumber scenarios:

```bash
npx cucumber-js
```

Run one test case by its tag:

```bash
npx cucumber-js --tags "@LOGIN-TC-005"
```

Run all tests tagged as priority T1:

```bash
npx cucumber-js --tags "@T1"
```

Run account-lockout scenarios:

```bash
npx cucumber-js --tags "@LOGIN-TC-012 or @LOGIN-TC-013 or @LOGIN-TC-015"
```

### Headed and headless execution

Set the browser mode in `.env`:

```env
HEADLESS=false
```

Use `false` to display Chromium during execution and `true` to run it headlessly. The browser locale is configured through:

```env
LOCALE=en-US
```

The locale influences browser language preferences. The application must support the selected locale for its interface to be translated accordingly.

## 9. Reports and Failure Evidence

The Cucumber configuration generates an HTML report at:

```text
reports/cucumber-report.html
```

The `After` hook captures and attaches a screenshot when a scenario fails. The report and screenshots should be reviewed when investigating failed or unstable scenarios.

Allure reporting is a possible future enhancement; it is not required for the current Cucumber HTML reporting workflow.

## 10. Cucumber Tags

| Tag             | Purpose                                                   |
| --------------- | --------------------------------------------------------- |
| `@T1`           | Priority classification used by the test suite            |
| `@ui`           | UI automation scenario                                    |
| `@customer`     | Scenario requires a customer created through the API hook |
| `@admin`        | Scenario covers administrator access                      |
| `@security`     | Security-oriented scenario, when assigned                 |
| `@LOGIN-TC-XXX` | Unique login test-case identifier                         |

The `@customer` tag has an execution impact: the corresponding hook creates a new customer for each matching scenario execution. Each row in a `Scenario Outline` is executed as a separate scenario and therefore triggers the hook separately.

## 11. Current Login Test Coverage

The login feature currently includes test cases covering:

- Login form availability
- Customer and administrator authentication
- Invalid and unknown credentials
- Empty and malformed email/password fields
- Password case sensitivity
- Special-character input
- Failed-login threshold and account lockout
- Resetting the failure counter after successful authentication
- Protected-page access
- Logout and session invalidation

Refer to `features/ui/login.feature` for the authoritative scenarios and their current tags.

## 12. QA Workflow

1. Review requirements and define the test scope.
2. Design manual test cases and Gherkin scenarios.
3. Execute manual tests and collect evidence.
4. Report defects and link them to relevant test cases.
5. Automate stable, repeatable and high-value regression scenarios.
6. Prepare scenario data through API where appropriate.
7. Execute UI scenarios with Cucumber and Playwright.
8. Review Cucumber reports, screenshots and failures.
9. Extend coverage to API testing and other application modules.
10. Integrate automated execution into GitHub Actions.

## 13. Naming Conventions

| Item          | Convention           | Example         |
| ------------- | -------------------- | --------------- |
| Requirement   | `REQ-[MODULE]-[NNN]` | `REQ-LOGIN-001` |
| Test scenario | `TS-[MODULE]-[NNN]`  | `TS-LOGIN-001`  |
| Test case     | `[MODULE]-TC-[NNN]`  | `LOGIN-TC-005`  |
| Defect        | `BUG-[MODULE]-[NNN]` | `BUG-LOGIN-001` |

Keep test-case identifiers consistent across manual test documentation, Gherkin scenarios, defect reports and execution evidence.

## 14. Security Guidelines

- Never commit `.env`, passwords, tokens, API keys or sensitive configuration.
- Use synthetic test accounts and non-production data.
- Do not persist passwords in generated-user datasets or reports.
- Exclude generated datasets and sensitive test evidence from version control.
- Use unique email addresses to avoid collisions between test runs.
- Do not use production customer records in automation.

## 15. Roadmap

- [x] Initialize Playwright and TypeScript dependencies
- [x] Configure Cucumber.js and Gherkin
- [x] Implement CustomWorld and browser lifecycle hooks
- [x] Implement Page Object Model
- [x] Add API-based customer registration for tagged scenarios
- [x] Persist generated-user metadata in JSONL
- [x] Implement initial login UI scenarios
- [ ] Complete and stabilize login regression coverage
- [ ] Add a dedicated API functional test suite
- [ ] Integrate Allure reporting
- [ ] Configure GitHub Actions CI/CD
- [ ] Extend automation to additional application modules

---

**Project goal:** Build a maintainable QA automation framework that demonstrates practical skills in BDD, UI automation, API-based test-data preparation, test design, reporting and continuous integration.
