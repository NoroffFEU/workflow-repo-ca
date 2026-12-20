# Workflow

![Project Screenshot](cover.jpg)

A workflow setup with linting, formatting, pre-commit hooks, unit tests and end-to-end tests.

### Stack

- HTML
- CSS (Tailwind)
- JavaScript
- ESLint
- Prettier
- Husky + lint-staged
- Vitest
- Playwright

### Commands

```bash
# Install Dependencies
npm install

# Start server: http://localhost:5500
npm start

# Build and run Tailwind CSS in 'watch mode'
npm run dev

# Run ESLint
npm run lint

# Husky pre-commit hooks
npm run prepare

# Unit tests (Vitest)
npm run test

# End-to-end tests (Playwright)
npm run test:e2e
```

### Environment Variables

End-to-end tests use environment variables. Create a `.env` file in the root (see `.env.example`) with the following format:

```bash
TEST_USER_EMAIL=your-test-user@stud.noroff.no
TEST_USER_PASSWORD=your-test-user-password
```
