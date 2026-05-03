# DevQ Automation Setup

This project contains automation test coverage mapped to Jira requirements DT-1 to DT-10.

## Framework Overview
- Playwright for UI and API automation
- Page Object Model (POM) pattern
- Allure Reporting & Playwright HTML Report
- Tags implemented across tests
- API utilities

## Setup Instructions

1. Install dependencies:
   ```bash
   npm init -y
   npm install -D @playwright/test dotenv allure-playwright
   npx playwright install
   ```

2. Configuration (`.env`)
   Ensure `.env` contains:
   ```
   BASE_URL=https://automationexercise.com
   JIRA_BASE_URL=https://hobaotoan10aa2.atlassian.net
   JIRA_EMAIL=hobaotoan10aa2@gmail.com
   JIRA_API_TOKEN=ATATT3xFfGF...
   VALID_USER_EMAIL=testautomationuser123@example.com
   VALID_USER_PASSWORD=SecretPassword123!
   ```

3. Execution
   - Run UI tests: `npx playwright test --project=chromium`
   - Run API tests: `npx playwright test --project=api`
   - Run specific tags: `npx playwright test --grep "@smoke"`

4. Reports
   - View HTML report: `npx playwright show-report`
   - Generate Allure: `npx allure generate ./allure-results --clean`

## Jira Traceability
The tests map to requirements DT-1 through DT-10.
Results can be parsed from `test-results/results.json` and synced back to Jira using external CI plugins (e.g., Xray).
