import type { JSONSchemaType } from 'ajv';

export interface BoardBasisItem {
  id: string;
  title: string;
  description: string;
  boardBasis: string[];
}

export interface BoardBasisGroup {
  boardBasis: BoardBasisItem[];
}

export interface BoardBasisResponse {
  data: BoardBasisGroup;
}

export const boardBasisSchema: JSONSchemaType<BoardBasisResponse> = {
  type: 'object',
  additionalProperties: false,
  required: ['data'],
  properties: {
    data: {
      type: 'object',
      additionalProperties: false,
      required: ['boardBasis'],
      properties: {
        boardBasis: {
          type: 'array',
          items: {
            type: 'object',
            additionalProperties: false,
            required: ['id', 'title', 'description', 'boardBasis'],
            properties: {
              id: { type: 'string' },
              title: { type: 'string' },
              description: { type: 'string' },
              boardBasis: {
                type: 'array',
                items: { type: 'string' }
              }
            }
          }
        }
      }
    }
  }
};
