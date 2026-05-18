import { APIRequestContext, APIResponse, request } from '@playwright/test';
import { env } from '@config/env';
import { logger } from './logger';

export interface ApiRequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  data?: unknown;
  timeout?: number;
}

export interface TimedApiResponse {
  response: APIResponse;
  responseTimeMs: number;
}

export class BaseApi {
  protected readonly context: APIRequestContext;

  constructor(context: APIRequestContext) {
    this.context = context;
  }

  static async createContext(baseURL: string = env.baseUrl): Promise<APIRequestContext> {
    return request.newContext({
      baseURL,
      timeout: env.apiTimeout,
      extraHTTPHeaders: {
        Accept: 'application/json'
      }
    });
  }

  async get(endpoint: string, options: ApiRequestOptions = {}): Promise<TimedApiResponse> {
    return this.send('GET', endpoint, options);
  }

  async post(endpoint: string, options: ApiRequestOptions = {}): Promise<TimedApiResponse> {
    return this.send('POST', endpoint, options);
  }

  async put(endpoint: string, options: ApiRequestOptions = {}): Promise<TimedApiResponse> {
    return this.send('PUT', endpoint, options);
  }

  async delete(endpoint: string, options: ApiRequestOptions = {}): Promise<TimedApiResponse> {
    return this.send('DELETE', endpoint, options);
  }

  private async send(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    endpoint: string,
    options: ApiRequestOptions
  ): Promise<TimedApiResponse> {
    const startedAt = performance.now();

    try {
      logger.info(`API ${method} request started`, {
        endpoint,
        params: options.params
      });

      const response = await this.context.fetch(endpoint, {
        method,
        headers: options.headers,
        params: options.params,
        data: options.data,
        timeout: options.timeout ?? env.apiTimeout
      });

      const responseTimeMs = Math.round(performance.now() - startedAt);
      logger.info(`API ${method} request completed`, {
        endpoint,
        status: response.status(),
        responseTimeMs
      });

      if (env.logResponseBody) {
        await this.logResponseBody(method, endpoint, response);
      }

      return { response, responseTimeMs };
    } catch (error) {
      const responseTimeMs = Math.round(performance.now() - startedAt);
      logger.error(`API ${method} request failed`, {
        endpoint,
        responseTimeMs,
        error: error instanceof Error ? error.message : String(error)
      });
      throw error;
    }
  }

  private async logResponseBody(
    method: string,
    endpoint: string,
    response: APIResponse
  ): Promise<void> {
    try {
      const responseText = await response.text();
      const parsedBody = responseText ? JSON.parse(responseText) : null;

      logger.info(`API ${method} response body`, {
        endpoint,
        body: parsedBody
      });
    } catch {
      logger.info(`API ${method} response body`, {
        endpoint,
        body: await response.text()
      });
    }
  }
}
