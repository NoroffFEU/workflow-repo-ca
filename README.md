# Workflow repo for the CA

## Description

Adds linting, formatting, pre-commit hooks, unit testing and end-2-end-testing using:

- ESLint (linting)
- Prettier (formatting)
- Husky + lint-staged (Pre-commit hooks)
- Vitest (Unit testing)
- Playwright (E2E testing)

## Installing

```
npm install
```

## Running

Add environment variables to .env:

TEST_USER_EMAIL=yournoroffemail
TEST_USER_PASSWORD=yourpassword

Vitest:

```
npm run test
```

Playwright:

```
npx playwright test
```
