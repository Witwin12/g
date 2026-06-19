import { describe, it, expect } from 'vitest';
import { calculateGoldPrice } from '../../src/services/calculatorService.js';

describe('calculatorService', () => {
  describe('calculateGoldPrice', () => {
    it('should calculate correctly for spotPrice=65500, weight=1', () => {
      const result = calculateGoldPrice(65500, 1);
      // 65500 * 0.95 * 0.0656 * 1 = 4081.96
      expect(result.calculatedPrice).toBeCloseTo(4081.96, 2);
    });

    it('should calculate correctly for spotPrice=65500, weight=5', () => {
      const result = calculateGoldPrice(65500, 5);
      expect(result.calculatedPrice).toBeCloseTo(20409.80, 2);
    });

    it('should calculate correctly for spotPrice=65500, weight=15.16', () => {
      const result = calculateGoldPrice(65500, 15.16);
      expect(result.calculatedPrice).toBeCloseTo(61882.51, 2);
    });

    it('should return correct result object keys', () => {
      const result = calculateGoldPrice(65500, 1);
      expect(result).toHaveProperty('spotPrice', 65500);
      expect(result).toHaveProperty('weight', 1);
      expect(result).toHaveProperty('purityFactor', 0.95);
      expect(result).toHaveProperty('conversionFactor', 0.0656);
      expect(result).toHaveProperty('calculatedPrice');
      expect(result).toHaveProperty('formula');
    });

    it('should throw for negative spotPrice', () => {
      expect(() => calculateGoldPrice(-100, 1)).toThrow('spotPrice must be greater than 0');
    });

    it('should throw for zero spotPrice', () => {
      expect(() => calculateGoldPrice(0, 1)).toThrow('spotPrice must be greater than 0');
    });

    it('should throw for negative weight', () => {
      expect(() => calculateGoldPrice(65500, -1)).toThrow('weight must be greater than 0');
    });

    it('should throw for zero weight', () => {
      expect(() => calculateGoldPrice(65500, 0)).toThrow('weight must be greater than 0');
    });

    it('should throw for string spotPrice', () => {
      expect(() => calculateGoldPrice('abc', 1)).toThrow('spotPrice must be a valid number');
    });

    it('should throw for null weight', () => {
      expect(() => calculateGoldPrice(65500, null)).toThrow('weight must be a valid number');
    });

    it('should throw for undefined inputs', () => {
      expect(() => calculateGoldPrice(undefined, 1)).toThrow('spotPrice must be a valid number');
    });
  });
});
