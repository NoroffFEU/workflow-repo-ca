# Workflow repo for the CA

## Getting started
### Installing
1. Install Node.js version **22.22.2 or newer**
2. Clone the repo:
```bash
git clone git@github.com:erisan-noroff/compile-javascript-2.git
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
2. Run Playwright tests using
```bash
npx playwright tests
```