import { scraperService } from '../services/scraperService.js';
import { calculateGoldPrice } from '../services/calculatorService.js';

export async function getPrice(req, res) {
  try {
    const data = await scraperService.getGoldPrice();
    res.json({
      success: true,
      data: {
        spotPrice: data.price,
        lastUpdated: data.lastUpdated,
        cached: data.cached,
        fallback: data.fallback || false,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch gold price', message: error.message });
  }
}

export async function calculatePrice(req, res) {
  try {
    const { weight } = req.body;
    if (weight === undefined || weight === null) {
      return res.status(400).json({ success: false, error: 'Missing required field: weight' });
    }
    const parsedWeight = Number(weight);
    if (isNaN(parsedWeight) || parsedWeight <= 0) {
      return res.status(400).json({ success: false, error: 'Weight must be a positive number' });
    }
    const priceData = await scraperService.getGoldPrice();
    const result = calculateGoldPrice(priceData.price, parsedWeight);
    res.json({
      success: true,
      data: { ...result, lastUpdated: priceData.lastUpdated, cached: priceData.cached, fallback: priceData.fallback || false },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to calculate gold price', message: error.message });
  }
}
