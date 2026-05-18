import { expect, APIResponse } from '@playwright/test';
import { SchemaValidationResult } from './schemaValidator';

export class ApiAssertions {
  static async expectStatus(response: APIResponse, expectedStatus: number): Promise<void> {
    expect(response.status(), `Expected status code to be ${expectedStatus}`).toBe(expectedStatus);
  }

  static async expectJsonContentType(response: APIResponse): Promise<void> {
    const contentType = response.headers()['content-type'] ?? '';
    expect(contentType, 'Expected response content-type to include application/json').toContain(
      'application/json'
    );
  }

  static expectContentType(contentType: string, expectedContentType: string): void {
    expect(contentType, `Expected content-type to include ${expectedContentType}`).toContain(
      expectedContentType
    );
  }

  static expectResponseTimeBelow(actualMs: number, maxMs: number): void {
    expect(actualMs, `Expected response time ${actualMs}ms to be below ${maxMs}ms`).toBeLessThan(
      maxMs
    );
  }

  static expectNonEmptyArray(value: unknown, fieldName: string): void {
    expect(Array.isArray(value), `${fieldName} should be an array`).toBeTruthy();
    expect((value as unknown[]).length, `${fieldName} should not be empty`).toBeGreaterThan(0);
  }

  static expectSchemaValid(result: SchemaValidationResult): void {
    expect(
      result.errors,
      `Schema validation errors: ${JSON.stringify(result.errors, null, 2)}`
    ).toBeNull();
    expect(result.valid, 'Expected response body to match JSON schema').toBeTruthy();
  }
}
