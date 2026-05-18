import { z } from 'zod';

export type InferSchema<TSchema extends z.ZodType> = z.infer<TSchema>;

export const anySchema = z.any;
export const stringSchema = z.string;
export const numberSchema = z.number;
export const booleanSchema = z.boolean;
export const literalSchema = z.literal;
export const enumSchema = z.enum;
export const arraySchema = z.array;
export const objectSchema = z.object;
export const unionSchema = z.union;
export const discriminatedUnionSchema = z.discriminatedUnion;

export const optionalSchema = z.optional;
export const recordSchema = z.record;
export const preprocessSchema = z.preprocess;
