import Ajv, { ErrorObject, JSONSchemaType } from 'ajv';

export interface SchemaValidationResult {
  valid: boolean;
  errors: ErrorObject[] | null | undefined;
}

export class SchemaValidator {
  private readonly ajv = new Ajv({ allErrors: true, strict: true });

  validate<T>(schema: JSONSchemaType<T>, data: unknown): SchemaValidationResult {
    const validate = this.ajv.compile(schema);
    const valid = validate(data);

    return {
      valid,
      errors: validate.errors
    };
  }
}

export const schemaValidator = new SchemaValidator();
