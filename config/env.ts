import dotenv from 'dotenv';

dotenv.config();

const toNumber = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const toBoolean = (value: string | undefined, fallback: boolean): boolean => {
  if (value === undefined) {
    return fallback;
  }

  return value.toLowerCase() === 'true';
};

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://apidev.neckermanntravel.co.uk',
  apiTimeout: toNumber(process.env.API_TIMEOUT_MS, 30000),
  testTimeout: toNumber(process.env.TEST_TIMEOUT_MS, 60000),
  expectTimeout: toNumber(process.env.EXPECT_TIMEOUT_MS, 10000),
  maxResponseTime: toNumber(process.env.MAX_RESPONSE_TIME_MS, 3000),
  logLevel: process.env.LOG_LEVEL ?? 'info',
  logResponseBody: toBoolean(process.env.LOG_RESPONSE_BODY, true)
} as const;
