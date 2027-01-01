# QA Project — Manual Testing & Automation

A QA portfolio project demonstrating manual testing, BDD test automation, API-based test data management, defect tracking and test reporting.

The project focuses on functional testing, authentication, authorization, input validation, session management and regression testing using a real-world e-commerce demo application.

## 1. Project Stack

| Area                 | Technologies                                               |
| -------------------- | ---------------------------------------------------------- |
| Manual Testing       | Test scenarios, test cases, execution and defect reporting |
| UI Automation        | Playwright                                                 |
| Programming Language | TypeScript                                                 |
| BDD Framework        | Cucumber.js                                                |
| Scenario Language    | Gherkin                                                    |
| Design Pattern       | Page Object Model (POM)                                    |
| API Integration      | Playwright APIRequestContext                               |
| Assertions           | Playwright Expect                                          |
| Test Data Management | API registration, JSONL datasets, environment variables    |
| Reporting            | Cucumber HTML Report                                       |
| Version Control      | Git & GitHub                                               |
| Test Environment     | Toolshop started locally with Docker Compose (in CI)       |
| CI/CD                | GitHub Actions                                             |

**Note:** Cucumber.js is the test runner. Playwright is used for browser automation and API requests. `@playwright/test` is used only for its assertion library (`expect`), not as the test runner.

## 2. Application Under Test

**Practice Software Testing — Toolshop**

Application: https://practicesoftwaretesting.com/

API: https://api.practicesoftwaretesting.com/

Exploratory testing and defect reports only: https://with-bugs.practicesoftwaretesting.com/ (Sprint 5 version with intentional defects). No scripted or automated test runs against it.

Main testing scope:

- Customer authentication
- Administrator authentication
- Login form validation
- Invalid credentials
- Account lockout
- Role-based access control
- Session management and logout
- Special characters and input validation

## 3. Repository Structure

```text
.
├── docs/
│   ├── COVERAGE-MATRIX/       # coverage matrix (CSV), reconnaissance charter, requirements review
│   ├── TEST-PLAN/             # test plan versions and template
│   └── TEST-STRATEGY/         # test strategy
│
├── manual-testing/
│   ├── API/                   # OpenAPI specification used as reference
│   ├── LOGIN/                 # login test cases and execution results
│   └── README.md
│
│
├── automation/
│   ├── features/
│   │   └── ui/
│   │       └── login.feature
│   │
│   ├── src/
│   │   ├── pages/
│   │   │   ├── base.page.ts
│   │   │   └── login.page.ts
│   │   ├── step-definitions/
│   │   │   └── ui/
│   │   │       └── login.steps.ts
│   │   └── support/
│   │       ├── api.ts
│   │       ├── hooks.ts
│   │       └── world.ts
│   │
│   ├── test-data/             # generated-users.jsonl, created at runtime, not versioned
│   ├── reports/               # generated reports, not versioned
│   ├── .env.example
│   ├── .gitignore
│   ├── cucumber.cjs
│   ├── package.json
│   ├── playwright.config.ts   # not used by the Cucumber runner
│   └── tsconfig.json
│
├── defect-reports/
├── test-evidence/
├── .github/
│   └── workflows/
│       └── ci.yml
│
└── README.md
```

## 4. Automation Architecture

The automation framework follows a layered architecture:

**BDD Layer — Features**

- Gherkin scenarios written using Given / When / Then.
- Scenario Outline and Examples for data-driven testing.
- Tags for test classification and selective execution.

**Step Definitions Layer**

- Connects Gherkin steps to TypeScript implementations.
- Coordinates Page Objects and test data.
- Uses Playwright Expect for assertions.

**Page Object Model Layer**

- `BasePage`: reusable browser interaction methods.
- `LoginPage`: login locators, authentication and session-related actions.

**Support Layer**

- `CustomWorld`: shares scenario context and test data.
- `Hooks`: manages browser and scenario lifecycle.
- `api.ts`: creates test users through API and persists generated data.

## 5. Test Data Management

Test data is managed independently from UI interactions.

**API-based user registration**

For scenarios tagged with `@customer`, a new customer is registered through the API before the scenario starts.

The generated user information is stored in the Cucumber World:

- Email
- Password
- User ID

**Unique email generation**

Each registered customer receives a unique email address to avoid conflicts between test executions.

**Generated data persistence**

Generated customer information is appended to:

`automation/test-data/generated-users.jsonl`

The dataset stores:

- Test case identifier
- Generated email
- User ID
- Creation timestamp

Passwords are not persisted in this dataset.

## 6. Environment Configuration

Create a `.env` file inside the `automation/` directory, using `.env.example` as a reference.

Required environment variables include:

| Variable                      | Description                                                                  |
| ----------------------------- | ---------------------------------------------------------------------------- |
| `BASE_URL`                    | Application base URL                                                         |
| `API_URL`                     | API base URL                                                                 |
| `HEADLESS`                    | Browser execution mode (`false` shows the browser; any other value hides it) |
| `LOCALE`                      | Browser locale (default `en-US`)                                             |
| `SLOW_MO`                     | Optional delay in milliseconds between browser actions, useful for debugging |
| `TU_PWD`                      | Valid password for generated test users                                      |
| `BAD_PWD`                     | Invalid password used in negative tests                                      |
| `UNKNOWN_EMAIL`               | Email address for unknown-user tests                                         |
| `DEFAULT_LOGIN_ERROR_MESSAGE` | Default authentication error message                                         |
| `DEMO_ADMIN_EMAIL`            | Administrator email                                                          |
| `DEMO_ADMIN_PASSWORD`         | Administrator password                                                       |

Example configuration:

```env
BASE_URL=https://practicesoftwaretesting.com
API_URL=https://api.practicesoftwaretesting.com

HEADLESS=true
LOCALE=en-US

TU_PWD=ChangeMe_ValidPassword123!
BAD_PWD=ChangeMe_InvalidPassword456!

UNKNOWN_EMAIL=unknown@example.test

DEFAULT_LOGIN_ERROR_MESSAGE=Invalid email or password

DEMO_ADMIN_EMAIL=admin@example.test
DEMO_ADMIN_PASSWORD=ChangeMe_AdminPassword123!
```

Never commit the actual `.env` file or real credentials.

## 7. Installation

Navigate to the automation directory:

```bash
cd automation
```

Install dependencies:

```bash
npm install
```

Install Chromium:

```bash
npx playwright install chromium
```

Configure environment variables:

```bash
cp .env.example .env
```

Update `.env` with the appropriate test configuration.

## 8. Running Automation Tests

**TypeScript validation**

```bash
npm run typecheck
```

**Execute all Cucumber scenarios**

```bash
npx cucumber-js
```

**Execute a specific test case**

```bash
npx cucumber-js --tags "@LOGIN-TC-005"
```

**Execute a test category**

```bash
npx cucumber-js --tags "@T1"
```

**Execute lockout scenarios**

```bash
npx cucumber-js --tags "@LOGIN-TC-012 or @LOGIN-TC-013 or @LOGIN-TC-015"
```

**Validate step definitions without executing scenarios**

```bash
npx cucumber-js --dry-run
```

**Run tests with a visible browser**

Set the following variable in `.env`:

```env
HEADLESS=false
```

**Run tests without displaying the browser**

```env
HEADLESS=true
```

## 9. Reports and Test Evidence

Cucumber generates an HTML execution report:

`automation/reports/cucumber-report.html`

The report provides execution results and scenario status.

Screenshots are captured automatically when a scenario fails and attached to the Cucumber execution result.

Allure reporting is planned as a future enhancement.

## 10. Continuous Integration

The workflow `.github/workflows/ci.yml` runs on every push and pull request to `main`, and can be started manually.

It does not test the public website. It starts a local Toolshop stack with Docker Compose (database, API, Angular UI, web server, MailCatcher) from a checkout of the application repository, seeds the database and waits for the health checks. It then runs `npm run typecheck` and the Cucumber scenarios of `automation/`. The HTML report is uploaded as a build artifact (kept for 14 days), including when tests fail.

Configuration comes from GitHub: secrets `TU_PWD`, `BAD_PWD`, `DEMO_ADMIN_EMAIL`, `DEMO_ADMIN_PASSWORD`, and variables `UNKNOWN_EMAIL`, `DEFAULT_LOGIN_ERROR_MESSAGE`. `BASE_URL` and `API_URL` point to the local stack.

## 11. Test Classification

Tests are classified using Cucumber tags.

| Tag             | Purpose                                           |
| --------------- | ------------------------------------------------- |
| `@T1`           | Test level T1: critical flows (see the test plan) |
| `@ui`           | UI automation                                     |
| `@customer`     | Requires a customer created through the API       |
| `@admin`        | Administrator authentication                      |
| `@LOGIN-TC-XXX` | Unique test case identifier                       |

Tags also control conditional Hooks, allowing customer accounts to be created only for scenarios that require them.

## 12. QA Workflow

1. Analyze requirements and define testing scope.
2. Design test scenarios and manual test cases.
3. Execute manual tests and collect evidence.
4. Identify and report defects.
5. Automate stable and repeatable regression scenarios.
6. Use API requests to prepare test data.
7. Implement UI automation with Playwright and Cucumber.
8. Execute tests locally and analyze reports.
9. Integrate automated execution into GitHub Actions.
10. Track defects and communicate residual risks.

## 13. ID Conventions

| Item                        | Convention           | Example         |
| --------------------------- | -------------------- | --------------- |
| Acceptance criterion        | `[MODULE]-AC[NN]`    | `LOGIN-AC04`    |
| Requirements review finding | `REQ-Q[NN]`          | `REQ-Q01`       |
| Test Case                   | `[MODULE]-TC-[NNN]`  | `LOGIN-TC-005`  |
| Defect                      | `BUG-[MODULE]-[NNN]` | `BUG-LOGIN-001` |

Test case IDs remain consistent between manual testing documentation, Gherkin scenarios and execution reports.

## 14. Security and Data Protection

- Never commit passwords, tokens, API keys or sensitive environment variables.
- Use synthetic test accounts and test data.
- Do not store passwords in generated user datasets.
- Exclude `.env`, generated datasets and sensitive execution evidence from Git.
- Use unique email addresses for test account creation.
- Avoid using production customer information.

## 15. Project Roadmap

- [x] Initial automation framework setup
- [x] Playwright + TypeScript integration
- [x] Cucumber BDD configuration
- [x] CustomWorld and browser lifecycle Hooks
- [x] Page Object Model implementation
- [x] API-based customer registration
- [x] Generated test data persistence
- [x] Login authentication scenarios
- [ ] Complete login regression coverage
- [ ] Dedicated API functional test suite
- [ ] Allure reporting integration
- [x] GitHub Actions workflow (local Docker stack)
- [ ] Extend automation to additional application modules

---

**Project objective:** Build a maintainable, scalable QA automation framework that demonstrates practical skills in manual testing, BDD, browser automation, API integration, test data management, reporting and continuous integration.
