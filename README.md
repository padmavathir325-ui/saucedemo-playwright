# Playwright SauceDemo E2E Tests

A simple Playwright automation project using JavaScript to run E2E tests against SauceDemo (https://www.saucedemo.com/). It uses the Page Object Model (POM) to keep tests clean and maintainable.

## Setup and Installation

### Prerequisites
- Node.js (v16 or higher)

### 1. Install dependencies
```bash
npm install
```

### 2. Install Playwright browser binaries
```bash
npx playwright install
```

## Running the Tests

You can run the SauceDemo test suite using:
```bash
# Run all tests headlessly
npm run test:saucedemo

# Run tests in headed mode
npx playwright test tests/saucedemo --headed

# Run in debug mode (opens the Playwright inspector)
npx playwright test tests/saucedemo --debug
```

### Checking the Reports
After running the tests, you can view the HTML execution report with:
```bash
npm run test:saucedemo:report
```

## Directory Structure

* `pages/` - Page Object classes containing selectors and page actions.
* `tests/saucedemo/` - The E2E test file (`saucedemo.spec.js`).

## Scenarios Implemented

1. **Successful Login**: Verifies a valid user can log in and gets redirected to the inventory page.
2. **Cart Add & Remove**: Adds multiple items, checks that the cart badge updates, opens the cart to check the items, removes one item, and checks that the remaining item is still there.
3. **Checkout Flow**: Complete checkout flow from cart, entering user details, checking the item on the overview page, and finalizing the order.
4. **Successful Logout (Optional)**: Verifies that a logged-in user can successfully sign out and return to the login screen.

## Notes and Assumptions

* **Logout Verification**: Verifies the sidebar navigation drawer and logout mechanics, confirming that the session is cleared and the login screen components are visible again.
* **Test Isolation**: Each test runs in its own clean browser context so they don't share cart state or logins, preventing side effects.
* **Things to improve with more time**:
  - Pull credentials and URLs out of the code and put them in a `.env` file.
  - Set up authentication state saving (`storageState`) so we don't have to repeat the login UI steps in every single test.
