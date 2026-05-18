import { faker } from '@faker-js/faker';
import { request } from '@playwright/test';
import { env } from '@config/env';
import { BaseApi } from '@helpers/BaseApi';
import { boardBasisSchema, BoardBasisResponse } from '@schemas/boardBasis.schema';
import { test, expect } from '@fixtures/apiFixture';
import { ApiAssertions } from '@utils/apiAssertions';
import { logger } from '@utils/logger';
import { schemaValidator } from '@utils/schemaValidator';

test.describe('GET /board-basis API tests', () => {
  test('Verify GET /board-basis returns 200 status code', async ({ boardBasisService }) => {
    const { response } = await boardBasisService.getBoardBasis();

    await ApiAssertions.expectStatus(response, 200);
  });

  test('Verify response contains boardBasis array', async ({ boardBasisService }) => {
    const { response } = await boardBasisService.getBoardBasis();
    const body = (await response.json()) as BoardBasisResponse;

    await ApiAssertions.expectStatus(response, 200);
    expect(body.data).toBeDefined();
    ApiAssertions.expectNonEmptyArray(body.data.boardBasis, 'data.boardBasis');
  });

  test('Verify boardBasis object fields exist', async ({ boardBasisService }) => {
    const { response } = await boardBasisService.getBoardBasis();
    const body = (await response.json()) as BoardBasisResponse;

    await ApiAssertions.expectStatus(response, 200);
    expect(body.data).toBeDefined();
    ApiAssertions.expectNonEmptyArray(body.data.boardBasis, 'data.boardBasis');

    const firstBoardBasis = body.data.boardBasis[0];
    expect(firstBoardBasis).toHaveProperty('id');
    expect(firstBoardBasis).toHaveProperty('title');
    expect(firstBoardBasis).toHaveProperty('description');
    expect(firstBoardBasis).toHaveProperty('boardBasis');
    expect(Array.isArray(firstBoardBasis.boardBasis)).toBeTruthy();
  });

  test('Verify response schema is valid', async ({ boardBasisService }) => {
    const { response } = await boardBasisService.getBoardBasis();
    const body = (await response.json()) as BoardBasisResponse;
    const validationResult = schemaValidator.validate(boardBasisSchema, body);

    await ApiAssertions.expectStatus(response, 200);
    ApiAssertions.expectSchemaValid(validationResult);
  });

  test('Verify response time is below 3 seconds', async ({ boardBasisService }) => {
    const { response, responseTimeMs } = await boardBasisService.getBoardBasis();

    await ApiAssertions.expectStatus(response, 200);
    ApiAssertions.expectResponseTimeBelow(responseTimeMs, env.maxResponseTime);
  });

  test('Verify response content type is application/json', async ({ boardBasisService }) => {
    const { response } = await boardBasisService.getBoardBasis();

    await ApiAssertions.expectStatus(response, 200);
    await ApiAssertions.expectJsonContentType(response);
  });
});

test.describe('GET /board-basis negative API tests', () => {
  test('Invalid endpoint returns 404', async ({ boardBasisService }) => {
    const { response } = await boardBasisService.getInvalidEndpoint();

    await ApiAssertions.expectStatus(response, 404);
  });

  test('Invalid base URL handling', async () => {
    const invalidBaseUrl = `https://${faker.internet.domainWord()}-${Date.now()}.invalid`;
    const invalidContext = await request.newContext({
      baseURL: invalidBaseUrl,
      timeout: 5000
    });
    const invalidApi = new BaseApi(invalidContext);

    try {
      await expect(invalidApi.get('/board-basis')).rejects.toThrow();
      logger.info('Invalid base URL failed as expected', { invalidBaseUrl });
    } finally {
      await invalidContext.dispose();
    }
  });

  test('Empty response handling', async () => {
    const emptyBody = { data: { boardBasis: [] } };

    expect(() => ApiAssertions.expectNonEmptyArray(emptyBody.data.boardBasis, 'data.boardBasis')).toThrow();
  });

  test('Invalid content-type handling', async () => {
    const invalidContentType = 'text/html; charset=utf-8';

    expect(() => ApiAssertions.expectContentType(invalidContentType, 'application/json')).toThrow();
  });
});
