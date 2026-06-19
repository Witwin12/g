import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useGoldPrice } from '../../src/composables/useGoldPrice.js'
import axios from 'axios'

vi.mock('axios')

describe('useGoldPrice', () => {
  beforeEach(() => { vi.clearAllMocks() })

  it('fetchSpotPrice should set spotPrice on success', async () => {
    axios.get.mockResolvedValue({ data: { success: true, data: { spotPrice: 65500, lastUpdated: '2026-01-01T00:00:00Z', fallback: false } } })
    const { spotPrice, fetchSpotPrice } = useGoldPrice()
    await fetchSpotPrice()
    expect(spotPrice.value).toBe(65500)
  })

  it('fetchSpotPrice should set error on failure', async () => {
    axios.get.mockRejectedValue(new Error('Network error'))
    const { error, fetchSpotPrice } = useGoldPrice()
    await fetchSpotPrice()
    expect(error.value).toBeTruthy()
  })

  it('calculatePrice should post with correct weight', async () => {
    axios.post.mockResolvedValue({ data: { success: true, data: { spotPrice: 65500, weight: 15.16, calculatedPrice: 61882.51, purityFactor: 0.95, conversionFactor: 0.0656, formula: 'test' } } })
    const { calculationResult, calculatePrice } = useGoldPrice()
    await calculatePrice(15.16)
    expect(axios.post).toHaveBeenCalledWith('/api/gold/calculate', { weight: 15.16 })
    expect(calculationResult.value.calculatedPrice).toBe(61882.51)
  })

  it('calculatePrice should set error on failure', async () => {
    axios.post.mockRejectedValue({ response: { data: { error: 'Invalid weight' } } })
    const { error, calculatePrice } = useGoldPrice()
    await calculatePrice(-1)
    expect(error.value).toBe('Invalid weight')
  })
})
