import { arraySchema, objectSchema, stringSchema, type InferSchema } from '@shared';

export const boardBasisItemSchema = objectSchema({
  id: stringSchema(),
  title: stringSchema(),
  description: stringSchema(),
  boardBasis: arraySchema(stringSchema())
}).strict();

export const boardBasisGroupSchema = objectSchema({
  boardBasis: arraySchema(boardBasisItemSchema)
}).strict();

export const boardBasisSchema = objectSchema({
  data: boardBasisGroupSchema
}).strict();

export type BoardBasisItem = InferSchema<typeof boardBasisItemSchema>;
export type BoardBasisGroup = InferSchema<typeof boardBasisGroupSchema>;
export type BoardBasisResponse = InferSchema<typeof boardBasisSchema>;
