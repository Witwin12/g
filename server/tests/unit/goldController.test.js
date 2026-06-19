import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../../src/services/scraperService.js', () => ({
  scraperService: { getGoldPrice: vi.fn() },
}));

vi.mock('../../src/services/calculatorService.js', () => ({
  calculateGoldPrice: vi.fn(),
}));

import { getPrice, calculatePrice } from '../../src/controllers/goldController.js';
import { scraperService } from '../../src/services/scraperService.js';
import { calculateGoldPrice } from '../../src/services/calculatorService.js';

function createMockRes() {
  const res = { json: vi.fn(), status: vi.fn() };
  res.status.mockReturnValue(res);
  return res;
}

describe('goldController', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  describe('getPrice', () => {
    it('should return spot price data', async () => {
      scraperService.getGoldPrice.mockResolvedValue({ price: 2650, cached: false, lastUpdated: '2026-01-01T00:00:00Z' });
      const req = {};
      const res = createMockRes();
      await getPrice(req, res);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: { spotPrice: 2650, lastUpdated: '2026-01-01T00:00:00Z', cached: false, fallback: false },
      });
    });

    it('should return 500 on error', async () => {
      scraperService.getGoldPrice.mockRejectedValue(new Error('fail'));
      const req = {};
      const res = createMockRes();
      await getPrice(req, res);
      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe('calculatePrice', () => {
    it('should calculate with valid weight', async () => {
      scraperService.getGoldPrice.mockResolvedValue({ price: 2650, cached: false, lastUpdated: '2026-01-01T00:00:00Z' });
      calculateGoldPrice.mockReturnValue({ spotPrice: 2650, weight: 5, purityFactor: 0.95, conversionFactor: 0.0656, calculatedPrice: 825.74, formula: 'test' });
      const req = { body: { weight: 5 } };
      const res = createMockRes();
      await calculatePrice(req, res);
      expect(calculateGoldPrice).toHaveBeenCalledWith(2650, 5);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: true }));
    });

    it('should return 400 for missing weight', async () => {
      const req = { body: {} };
      const res = createMockRes();
      await calculatePrice(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    it('should return 400 for invalid weight', async () => {
      const req = { body: { weight: 'abc' } };
      const res = createMockRes();
      await calculatePrice(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    it('should return 400 for negative weight', async () => {
      const req = { body: { weight: -5 } };
      const res = createMockRes();
      await calculatePrice(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    it('should return 400 for zero weight', async () => {
      const req = { body: { weight: 0 } };
      const res = createMockRes();
      await calculatePrice(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });
  });
});
