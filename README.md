# Neckermann API Automation Framework

Playwright + TypeScript API automation framework for validating the Neckermann
`GET /board-basis` API.

## Tech Stack

- Playwright `APIRequestContext`
- TypeScript
- Dotenv environment configuration
- Zod schema validation and type inference
- Faker test data utility
- Prettier formatting
- Reusable service, fixture, assertion, schema, and logging layers

## Folder Structure

```text
project/
├── config/
│   └── env.ts
├── fixtures/
│   └── apiFixture.ts
├── schemas/
│   ├── boardBasis.schema.ts
│   └── index.ts
├── services/
│   ├── BoardBasisService.ts
│   └── index.ts
├── shared/
│   ├── apiAssertions.ts
│   ├── BaseApi.ts
│   ├── base-schemas-zod.ts
│   ├── index.ts
│   ├── logger.ts
│   └── schemaValidator.ts
├── tests/api/
│   └── boardBasis.spec.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── .env
└── .env.example
```

## Setup

Install dependencies:

```bash
npm install
```

Configure environment values in `.env` or copy `.env.example`:

```text
BASE_URL=API URL
API_TIMEOUT_MS=30000
TEST_TIMEOUT_MS=60000
EXPECT_TIMEOUT_MS=10000
MAX_RESPONSE_TIME_MS=3000
LOG_LEVEL=info
LOG_RESPONSE_BODY=true
```

## Run Tests

Run all tests:

```bash
npm test
```

Run API tests only:

```bash
npm run test:api
```

Run board basis tests:

```bash
npm run test:board-basis
```

Run tests in headed mode:

```bash
npm run test:headed
```

Open HTML report:

```bash
npm run report
```

Check formatting:

```bash
npm run format:check
```

Apply formatting:

```bash
npm run format
```

## Covered Validations

- Status code
- Response body structure for the live API shape: `data.boardBasis[]`
- Required `boardBasis` fields
- Zod schema validation
- Response time under the configured `MAX_RESPONSE_TIME_MS` threshold
- JSON content type
- Invalid endpoint handling
- Invalid base URL handling
- Empty response handling
- Invalid content-type handling

## Framework Notes

- `shared/BaseApi.ts` centralizes request methods and timing.
- `services/BoardBasisService.ts` owns endpoint-specific API behavior.
- `fixtures/apiFixture.ts` creates reusable API fixtures for Playwright tests.
- `schemas/boardBasis.schema.ts` defines Zod schemas and inferred TypeScript types.
- `shared/apiAssertions.ts` keeps assertions reusable and readable.
- `shared/schemaValidator.ts` wraps Zod `safeParse` validation.
- `shared/base-schemas-zod.ts` exposes shared Zod schema helpers.
- `shared/logger.ts` provides consistent console logging for local and CI runs.
- `schemas/index.ts`, `services/index.ts`, and `shared/index.ts` provide barrel exports.
- Set `LOG_RESPONSE_BODY=true` to print API response bodies in the Playwright console output.
