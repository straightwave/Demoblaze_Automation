# DemoBlaze Playwright Automation

Production-grade Playwright + TypeScript test automation for [DemoBlaze](https://www.demoblaze.com/) using Page Object Model, centralized locators, custom fixtures, and separate API + UI test layers.

## Architecture

```
locators/locators.ts     → All selectors in one file
pages/                   → Page objects + modal components
fixtures/                → UI fixtures (pages only) and API fixtures
utils/                   → Reusable helpers (dialog, wait, API client)
tests/ui/                → Pure UI flows — no API calls
tests/api/               → API contract & cart lifecycle tests
config/                  → Environment variables & URL paths
```

## Prerequisites

- Node.js 18+
- npm

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env   # optional — defaults work out of the box
```

## Run Tests

```bash
npm test                 # All UI + API tests
npm run test:ui          # UI tests only
npm run test:api         # API tests only
npm run test:regression  # Full UI regression flow only
npm run test:headed      # Run with visible browser
npm run test:debug       # Debug mode
npm run report           # Open Playwright HTML report
```

## Test Suites

### UI (`tests/ui/`)

| File | Description |
|------|-------------|
| `auth.spec.ts` | Signup, login, logout, pagination, negative paths |
| `contact.spec.ts` | Contact form, cart persistence, checkout |
| `checkout.spec.ts` | Login, add product via UI, complete purchase |
| `cart.spec.ts` | Multi-category cart, totals, delete item, purchase |
| `regression.spec.ts` | End-to-end flow across all features |

### API (`tests/api/`)

| File | Description |
|------|-------------|
| `auth.spec.ts` | Signup, login, token validation |
| `catalog.spec.ts` | Entries, categories, product view |
| `cart.spec.ts` | Add, view, delete item, clear cart |
| `session.spec.ts` | Guest vs authenticated session isolation |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `BASE_URL` | `https://www.demoblaze.com` | UI base URL |
| `API_URL` | `https://api.demoblaze.com` | API base URL |
| `HEADLESS` | `true` | Browser headless mode |
| `WORKERS` | `2` | Parallel workers |
| `RETRIES` | `1` (2 in CI) | Retry count for flaky tests |
| `TIMEOUT` | `60000` | Test timeout (ms) |

## Design Principles

- **Single locators file** — all selectors in `locators/locators.ts`
- **No assertions in page objects** — tests own all `expect()` calls
- **Separate UI and API** — UI tests use the browser only; API tests live in `tests/api/`
- **Fixtures inject dependencies** — tests never instantiate pages manually
- **Unique usernames** — generated per test to avoid collisions on shared demo env

## CI

GitHub Actions workflow runs on push/PR, uploads Playwright HTML report and test-results artifacts.
