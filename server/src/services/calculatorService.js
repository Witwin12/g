/**
 * Calculate gold price based on spot price and weight.
 * Formula: spotPrice * (weight / 15.16)
 */
export function calculateGoldPrice(spotPrice, weight) {
  if (typeof spotPrice !== 'number' || isNaN(spotPrice)) {
    throw new Error('spotPrice must be a valid number');
  }
  if (typeof weight !== 'number' || isNaN(weight)) {
    throw new Error('weight must be a valid number');
  }
  if (spotPrice <= 0) {
    throw new Error('spotPrice must be greater than 0');
  }
  if (weight <= 0) {
    throw new Error('weight must be greater than 0');
  }

  const purityFactor = 0.95;
  const conversionFactor = 0.0656;
  const calculatedPrice = spotPrice * purityFactor * conversionFactor * weight;

  return {
    spotPrice,
    weight,
    purityFactor,
    conversionFactor,
    calculatedPrice: Math.round(calculatedPrice * 100) / 100,
    formula: 'spotPrice \u00d7 0.0656 \u00d7 weight \u00d7 0.95',
  };
}
