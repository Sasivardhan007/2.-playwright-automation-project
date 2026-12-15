# Playwright Automation Testing Project

## About the Project
This project is designed to practice and demonstrate web application test automation using Playwright with JavaScript.

It includes automated test cases for login functionality, form controls, alerts, waits, and cross-browser testing.

## Technologies Used
- JavaScript
- Playwright
- Node.js
- Git and GitHub
- Visual Studio Code

## Project Structure

```text
Playwright Learning/
├── pages/
│   └── LoginPage.js
├── test-data/
│   └── users.json
├── tests/
│   ├── alerts.spec.js
│   ├── example.spec.js
│   ├── google-test.spec.js
│   ├── login.spec.js
│   ├── saucedemo-controls.spec.js
│   ├── saucedemo-login.spec.js
│   └── saucedemo-waits.spec.js
├── .gitignore
├── package.json
└── playwright.config.js
```

## Test Scenarios
- Login functionality testing
- Positive and negative login scenarios
- Dropdown, checkbox, and radio button testing
- JavaScript alert handling
- Waits and synchronization
- Page Object Model (POM)
- Data-driven testing using JSON
- Environment variable handling
- Cross-browser testing

## Browsers Tested
- Chromium
- Firefox
- WebKit

## How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/Sasivardhan007/2.-playwright-automation-project.git
```

2. Open the project folder:

```bash
cd 2.-playwright-automation-project
```

3. Install dependencies:

```bash
npm install
```

4. Install Playwright browsers:

```bash
npx playwright install
```

5. Run all tests:

```bash
npx playwright test
```

6. View the HTML report:

```bash
npx playwright show-report
```

## Learning Outcomes
- Writing automation test scripts using JavaScript
- Working with Playwright locators and assertions
- Implementing Page Object Model
- Handling test data and environment variables
- Running tests across multiple browsers
- Managing projects using Git and GitHub

## Author
**Sasivardhan**

GitHub: https://github.com/Sasivardhan007
## Test Execution Summary

### Latest Test Results

- Total Tests: 33
- Passed: 33
- Failed: 0

### Cross-Browser Testing

| Browser | Tests | Result |
|---|---:|---|
| Chromium | 11 | Passed |
| Firefox | 11 | Passed |
| WebKit | 11 | Passed |

All 33 automated tests passed successfully
across all three browsers.