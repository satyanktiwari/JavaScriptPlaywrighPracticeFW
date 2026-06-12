# Reuse Existing POM and Convert to BDD (Cucumber Style)

This guide is tailored to your current project structure and intentionally ignores:
- `features/Gmail.feature`
- `steps/steps.js` (commented legacy file)

The target flow is:
- Feature files in `features/*.feature`
- Step definitions in `steps/theInternetSteps.js`
- Existing Page Object Model under `pages/`
- Shared actions under `uils/CommonActions.js`

---

## 1. Understand What You Already Have

You already have a solid POM layer that can be reused directly:
- `pages/PomManager.js` creates all page objects.
- `pages/LoginPage.js`, `pages/SecurePage.js`, `pages/HomePage.js`, `pages/ABTestingPage.js`, `pages/SortableDataTablesPage.js` contain reusable business actions.
- Non-BDD flow exists in `tests/theInternetTests.spec.js`.
- BDD plumbing already exists in:
  - `playwright.config.js` using `defineBddConfig(...)`
  - `features/TheInternetLogin.feature`
  - `steps/theInternetSteps.js` with working step definitions backed by the shared fixture

So conversion is not a rewrite. It is mainly a wiring job.

---

## 2. Keep POM as Source of Truth

Do not duplicate selectors or page actions in step files.

Rule:
- Step files should orchestrate behavior.
- Page classes should perform browser interactions and assertions.

This keeps BDD steps clean and reusable.

---

## 3. Create a Shared BDD Fixture for PomManager

Create a dedicated fixture file for BDD tests so every scenario gets a fresh `PomManager`.

Implemented file: `steps/fixtures.js`

Working content:

```js
import { test as base } from 'playwright-bdd';
import PomManager from '../pages/PomManager.js';

export const test = base.extend({
  pomManager: async ({ page }, use) => {
    await use(new PomManager(page));
  },
});
```

Why this is important:
- No global mutable variable for page objects.
- Every scenario is isolated.
- Scales better when you add more feature files.
- Required for `playwright-bdd` to recognize custom fixtures in generated spec files.

Important implementation detail:
- The fixture must extend `test` from `playwright-bdd`, not `@playwright/test`.
- The fixture callback signature must be `async ({ page }, use)`, where `use` is the second parameter.

How this maps to your current lifecycle:
- Existing `beforeEach` in `tests/theInternetTests.spec.js` creates `new PomManager(page)`.
- In BDD, the `pomManager` fixture does the same per scenario.
- Existing `afterEach` in `tests/theInternetTests.spec.js` calls `page.close()`.
- In BDD, you usually do not need manual `page.close()` because Playwright handles scenario teardown automatically.

---

## 4. Bind createBdd to the Custom Fixture

Update `steps/theInternetSteps.js` to use your fixture-based test object.

Pattern:

```js
import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { test } from './fixtures.js';

const { Given, When, Then } = createBdd(test);
```

Then implement each step by calling existing POM methods from `pomManager` fixture.

This binding is mandatory. If you call `createBdd()` without passing the custom `test`, generated files will still reference `pomManager`, but Playwright will fail with `Test has unknown parameter "pomManager"`.

If you still want explicit hook style (like `beforeEach/afterEach`), use BDD hooks:

```js
import { createBdd } from 'playwright-bdd';
import { test } from './fixtures.js';

const { Before, After } = createBdd(test);

Before(async ({ pomManager }) => {
  // optional: pre-step setup per scenario
  // pomManager is already created by fixture
});

After(async ({ page }) => {
  // usually not required; Playwright handles teardown
  // keep only if you have explicit custom cleanup
  // await page.close();
});
```

---

## 5. Implement Real Step Definitions (Login)

Replace console logs in `steps/theInternetSteps.js` with real actions.

Suggested implementation approach:

1. Given I am on the internet login page
- Call `pomManager.loginPage.navigateToUrl()`
- Call `pomManager.loginPage.validateUrl('https://the-internet.herokuapp.com/login')`

2. When I enter valid username and password
- Call `pomManager.loginPage.login('tomsmith', 'SuperSecretPassword!')`

3. Then I should be logged in successfully
- Call `pomManager.securePage.verifySuccessMessage('You logged into a secure area!')`

4. When I enter invalid username and password
- Call `pomManager.loginPage.login('invalid', 'SuperSecretPassword!')`

5. Then I should not be logged in
- Get message with `pomManager.loginPage.getMessage()`
- Assert with `expect(message).toContain('Your username is invalid!')`

Sample full step file:

```js
import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { test } from './fixtures.js';

const { Given, When, Then } = createBdd(test);

Given('I am on the internet login page', async ({ pomManager }) => {
  await pomManager.loginPage.navigateToUrl();
  await pomManager.loginPage.validateUrl('https://the-internet.herokuapp.com/login');
});

When('I enter valid username and password', async ({ pomManager }) => {
  await pomManager.loginPage.login('tomsmith', 'SuperSecretPassword!');
});

Then('I should be logged in successfully', async ({ pomManager }) => {
  await pomManager.securePage.verifySuccessMessage('You logged into a secure area!');
});

When('I enter invalid username and password', async ({ pomManager }) => {
  await pomManager.loginPage.login('invalid', 'SuperSecretPassword!');
});

Then('I should not be logged in', async ({ pomManager }) => {
  const message = await pomManager.loginPage.getMessage();
  expect(message).toContain('Your username is invalid!');
});
```

Status:
- This step file is now implemented and the login scenarios are running successfully.

---

## 6. Keep Feature File Focused on Behavior

You can keep `features/TheInternetLogin.feature` as is. It already maps well to your current POM methods.

Later improvements:
- Add Scenario Outline for credentials matrix.
- Add tags like `@smoke`, `@regression`.

---

## 7. Confirm Playwright-BDD Config

Your `playwright.config.js` already has:
- `paths: ['features/*.feature']`
- `require: ['steps/*.js']`

That is correct for this setup.

Only verify that all step-support files are inside `steps/` so they are loaded.

Current working flow:
1. `features/TheInternetLogin.feature`
2. `steps/theInternetSteps.js`
3. `steps/fixtures.js`
4. `npx bddgen`
5. Generated test in `.features-gen/features/TheInternetLogin.feature.spec.js`

After regeneration, the generated spec correctly imports:

```js
import { test } from '../../steps/fixtures.js';
```

That import confirms the custom `pomManager` fixture is registered in the generated test.

---

## 8. Fix and Use Run Commands

In `package.json`, check this script:

```json
"test:bdd": "npm run bddgen && npx playwright test -- config=playwright.config.js"
```

Use this corrected form:

```json
"test:bdd": "npm run bddgen && npx playwright test --config=playwright.config.js"
```

Run sequence:

1. `npm run bddgen`
2. `npm run test:bdd`

If you change step definitions or fixtures, regenerate the `.features-gen` files again before running tests.

Optional cleanup after successful BDD migration:
- Keep `tests/theInternetTests.spec.js` temporarily for confidence.
- Remove or archive duplicated non-BDD login tests once BDD is stable.

---

## 9. Migration Pattern for Remaining POM Flows

Use the same approach for other existing tests:

1. Add/extend feature scenarios in `features/`.
2. Reuse existing methods from:
- `homePage`
- `aBtestingPage`
- `sortableDataTablesPage`
3. Keep step files thin and delegate interactions/assertions to page classes.

Example mapping from existing tests:
- "Validate A/B Testing" test -> BDD scenario using:
  - `homePage.navigateToHomePage()`
  - `homePage.clicOnLink('A/B Testing')`
  - `aBtestingPage.validatePageHeader()`

- "Validate Sortable Data Tables page headers and row counts" test -> BDD scenario using:
  - `homePage.clicOnLink('Sortable Data Tables')`
  - `sortableDataTablesPage.validatePageHeader()`
  - `sortableDataTablesPage.getTableHeaders(...)`
  - `sortableDataTablesPage.getRowCount(...)`

---

## 10. Quality Checklist Before You Scale

- Step files do not contain selectors.
- Page classes own selectors and UI operations.
- Assertions are either in page methods (for reusable checks) or in step files (for scenario-specific checks).
- Each scenario gets isolated fixture state.
- Ignore Gmail artifacts until internet flow is fully stable.
- Ignore `steps/steps.js` unless you explicitly decide to revive it.

---

## 11. Recommended Next Increment (Practical)

1. Implement fixture + real login steps first.
2. Run only internet login feature until green.
3. Convert one additional test area (A/B testing).
4. Convert sortable tables scenarios.
5. Decommission equivalent non-BDD tests to avoid duplicate maintenance.

This gives you a clean, low-risk migration path while preserving your existing POM investment.

---

## 12. Actual Fixes Applied

These were the concrete changes that resolved the failing BDD execution:

1. `steps/fixtures.js`
- Changed the base import to `playwright-bdd`.
- Fixed the fixture signature from incorrectly destructuring `use` to the correct `async ({ page }, use)` pattern.

2. `steps/theInternetSteps.js`
- Changed `createBdd()` to `createBdd(test)` so the custom fixture becomes part of the BDD runtime.
- Replaced placeholder step behavior with real POM-backed actions and assertions.

3. `.features-gen/features/TheInternetLogin.feature.spec.js`
- Regenerated with `npx bddgen`.
- Confirmed it now imports the custom test from `../../steps/fixtures.js`.

Result:
- The `Test has unknown parameter "pomManager"` error is resolved.
- The Internet login BDD scenarios are running successfully.
