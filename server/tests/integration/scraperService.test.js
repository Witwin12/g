import { describe, it, expect } from 'vitest';
import { ScraperService } from '../../src/services/scraperService.js';

describe.skip('ScraperService (Integration - requires network)', () => {
  it('should fetch gold price from web', async () => {
    const service = new ScraperService();
    const result = await service.getGoldPrice();
    expect(result.price).toBeGreaterThan(0);
  }, 60000);

  it('should use cache on second call', async () => {
    const service = new ScraperService();
    await service.getGoldPrice();
    const start = Date.now();
    const result = await service.getGoldPrice();
    expect(result.cached).toBe(true);
    expect(Date.now() - start).toBeLessThan(100);
  }, 60000);
});
