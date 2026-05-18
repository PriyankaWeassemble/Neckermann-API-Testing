import { z } from 'zod';

export interface SchemaValidationResult {
  valid: boolean;
  errors: z.core.$ZodIssue[] | null;
}

export class SchemaValidator {
  validate<T>(schema: z.ZodType<T>, data: unknown): SchemaValidationResult {
    const result = schema.safeParse(data);

    return {
      valid: result.success,
      errors: result.success ? null : result.error.issues
    };
  }
}

export const schemaValidator = new SchemaValidator();
