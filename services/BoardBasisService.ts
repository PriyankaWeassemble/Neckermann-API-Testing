import { APIRequestContext } from '@playwright/test';
import { BaseApi, TimedApiResponse } from '@helpers/BaseApi';

export class BoardBasisService extends BaseApi {
  private readonly endpoint = '/board-basis';

  constructor(context: APIRequestContext) {
    super(context);
  }

  async getBoardBasis(): Promise<TimedApiResponse> {
    return this.get(this.endpoint);
  }

  async getInvalidEndpoint(): Promise<TimedApiResponse> {
    return this.get(`${this.endpoint}-invalid`);
  }
}
