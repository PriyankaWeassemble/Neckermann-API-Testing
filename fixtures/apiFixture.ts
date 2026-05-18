import { test as base } from '@playwright/test';
import { BoardBasisService } from '@services/BoardBasisService';

type ApiFixtures = {
  boardBasisService: BoardBasisService;
};

export const test = base.extend<ApiFixtures>({
  boardBasisService: async ({ request }, use) => {
    await use(new BoardBasisService(request));
  }
});

export { expect } from '@playwright/test';
