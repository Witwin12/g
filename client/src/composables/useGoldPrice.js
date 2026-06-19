import { ref } from 'vue'
import axios from 'axios'

const API_BASE = '/api/gold'

export function useGoldPrice() {
  const spotPrice = ref(null)
  const lastUpdated = ref(null)
  const calculationResult = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const isFallback = ref(false)

  async function fetchSpotPrice() {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get(`${API_BASE}/price`)
      if (response.data.success) {
        spotPrice.value = response.data.data.spotPrice
        lastUpdated.value = response.data.data.lastUpdated
        isFallback.value = response.data.data.fallback || false
      }
    } catch (err) {
      error.value = err.response?.data?.error || err.message || 'Failed to fetch price'
    } finally {
      loading.value = false
    }
  }

  async function calculatePrice(weight) {
    loading.value = true
    error.value = null
    calculationResult.value = null
    try {
      const response = await axios.post(`${API_BASE}/calculate`, { weight })
      if (response.data.success) {
        calculationResult.value = response.data.data
      }
    } catch (err) {
      error.value = err.response?.data?.error || err.message || 'Failed to calculate'
    } finally {
      loading.value = false
    }
  }

  return { spotPrice, lastUpdated, calculationResult, loading, error, isFallback, fetchSpotPrice, calculatePrice }
}
