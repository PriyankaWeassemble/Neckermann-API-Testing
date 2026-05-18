# Neckermann API Automation Framework

Playwright + TypeScript API automation framework for `GET /board-basis`.

## Tech Stack

- Playwright `APIRequestContext`
- TypeScript
- Dotenv environment configuration
- AJV JSON schema validation
- Faker test data utility
- Reusable service, helper, assertion, and logging layers

## Folder Structure

```text
project/
├── tests/api/
│   └── boardBasis.spec.ts
├── services/
│   └── BoardBasisService.ts
├── utils/
│   ├── apiAssertions.ts
│   ├── logger.ts
│   └── schemaValidator.ts
├── fixtures/
│   └── apiFixture.ts
├── schemas/
│   └── boardBasis.schema.ts
├── config/
│   └── env.ts
├── helpers/
│   └── BaseApi.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .env
└── .env.example
```

## Setup

Install dependencies:

```bash
npm install
```

Configure environment values in `.env`:

```text
BASE_URL=https://apidev.neckermanntravel.co.uk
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
npx playwright test
```

Run API tests only:

```bash
npx playwright test tests/api
```

Run board basis tests:

```bash
npx playwright test tests/api/boardBasis.spec.ts
```

Open HTML report:

```bash
npx playwright show-report
```

## Covered Validations

- Status code
- Response body structure for the live API shape: `data.boardBasis[]`
- Required `boardBasis` fields
- AJV schema validation
- Response time under 3 seconds
- JSON content type
- Invalid endpoint handling
- Invalid base URL handling
- Empty response handling
- Invalid content-type handling

## Framework Notes

- `helpers/BaseApi.ts` centralizes request methods and timing.
- `services/BoardBasisService.ts` owns endpoint-specific API behavior.
- `utils/apiAssertions.ts` keeps assertions reusable and readable.
- `utils/schemaValidator.ts` wraps AJV validation.
- `utils/logger.ts` provides consistent console logging for local and CI runs.
- Set `LOG_RESPONSE_BODY=true` to print API response bodies in the Playwright console output.
