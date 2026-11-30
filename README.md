# Workflow repo for the CA

## Getting started
### Installing
1. Install Node.js version **22.22.2 or newer**
2. Clone the repo:
```bash
git clone -b workflow https://github.com/erisan-noroff/workflow-repo-ca.git
```

3. Navigate to the folder
```bash
cd <file location you saved the repo to>
```
4. Install dependencies
```bash
npm ci
```

### Running application
1. Run the application using http-server
```bash
npm run serve
```
2. Open http://localhost:3000 in the browser

## Tests
### Unit tests (Vitest)
Run unit tests using
```bash
npm test
```
### E2E (Playwright)
1. Copy `.env.example` to a new `.env` file in the project root and fill in the credentials of a registered Noroff user.
> Required variables in `.env` file: `TEST_USER_EMAIL` and `TEST_USER_PASSWORD`.
2. Install Playwright test browser
```bash
npx playwright install
```
3. Run Playwright tests using
```bash
npx playwright test
```