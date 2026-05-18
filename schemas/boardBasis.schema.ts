import { z } from 'zod';

export const boardBasisItemSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    boardBasis: z.array(z.string())
  })
  .strict();

export const boardBasisGroupSchema = z
  .object({
    boardBasis: z.array(boardBasisItemSchema)
  })
  .strict();

export const boardBasisSchema = z
  .object({
    data: boardBasisGroupSchema
  })
  .strict();

export type BoardBasisItem = z.infer<typeof boardBasisItemSchema>;
export type BoardBasisGroup = z.infer<typeof boardBasisGroupSchema>;
export type BoardBasisResponse = z.infer<typeof boardBasisSchema>;
