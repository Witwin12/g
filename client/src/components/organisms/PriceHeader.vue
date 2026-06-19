<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import PriceDisplay from '../atoms/PriceDisplay.vue'
import LoadingSpinner from '../atoms/LoadingSpinner.vue'
import { useGoldPrice } from '../../composables/useGoldPrice.js'

const { spotPrice, lastUpdated, loading, error, isFallback, fetchSpotPrice } = useGoldPrice()
const refreshInterval = ref(null)

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })
}

onMounted(() => { fetchSpotPrice(); refreshInterval.value = setInterval(fetchSpotPrice, 60000) })
onUnmounted(() => { if (refreshInterval.value) clearInterval(refreshInterval.value) })
</script>
<template>
  <header class="price-header glass">
    <div class="price-header__top">
      <div class="price-header__brand">
        <div class="price-header__icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" /><text x="12" y="16" text-anchor="middle" fill="currentColor" font-size="10" font-weight="bold">Au</text></svg>
        </div>
        <div>
          <h1 class="price-header__title">Gold Price Calculator</h1>
          <p class="price-header__subtitle">Live spot price tracking</p>
        </div>
      </div>
    </div>
    <div class="price-header__content">
      <LoadingSpinner v-if="loading && !spotPrice" />
      <template v-else-if="spotPrice">
        <div class="price-header__price-section">
          <span class="price-header__label">Gold Spot Price (per 1 Baht)</span>
          <PriceDisplay :value="spotPrice" currency="THB" prefix="฿" size="lg" />
        </div>
        <div class="price-header__meta">
          <span class="meta-item"><span class="meta-dot" :class="{ 'meta-dot--live': !isFallback }"></span>{{ isFallback ? 'Fallback Price' : 'Live' }}</span>
          <span class="meta-item">Updated: {{ formatDate(lastUpdated) }}</span>
          <span class="meta-item meta-item--refresh" @click="fetchSpotPrice"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" :class="{ spinning: loading }"><path d="M21 2v6h-6M3 22v-6h6M21 12A9 9 0 0 0 6 5.3L3 8M3 12a9 9 0 0 0 15 6.7l3-2.7" /></svg>Refresh</span>
        </div>
      </template>
      <div v-if="error" class="price-header__error">⚠️ {{ error }}</div>
    </div>
  </header>
</template>
<style scoped>
.price-header { padding: 28px 32px; animation: fadeInUp 0.5s ease; }
.price-header__top { margin-bottom: 20px; }
.price-header__brand { display: flex; align-items: center; gap: 14px; }
.price-header__icon { color: var(--gold-primary); display: flex; }
.price-header__title { font-size: 1.4rem; font-weight: 800; background: var(--gold-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.price-header__subtitle { font-size: 0.8rem; color: var(--text-muted); margin-top: 2px; }
.price-header__content { display: flex; flex-direction: column; gap: 12px; }
.price-header__price-section { display: flex; flex-direction: column; gap: 6px; }
.price-header__label { font-size: 0.75rem; font-weight: 500; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; }
.price-header__meta { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.meta-item { display: inline-flex; align-items: center; gap: 6px; font-size: 0.78rem; color: var(--text-muted); }
.meta-item--refresh { cursor: pointer; transition: color var(--transition-fast); }
.meta-item--refresh:hover { color: var(--gold-primary); }
.meta-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--text-muted); }
.meta-dot--live { background: #34d399; animation: goldPulse 2s ease-in-out infinite; }
.spinning { animation: spin 1s linear infinite; }
.price-header__error { font-size: 0.85rem; color: #f87171; padding: 8px 12px; background: rgba(248,113,113,0.1); border-radius: var(--radius-sm); }
@media (max-width: 640px) { .price-header { padding: 20px; } .price-header__title { font-size: 1.2rem; } }
</style>
