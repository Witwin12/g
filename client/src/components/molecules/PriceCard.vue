<script setup>
import PriceDisplay from '../atoms/PriceDisplay.vue'
defineProps({ result: { type: Object, default: null } })
</script>
<template>
  <Transition name="card-fade">
    <div v-if="result" class="price-card glass">
      <h3 class="price-card__title">Calculation Result</h3>
      <div class="price-card__main"><PriceDisplay :value="result.calculatedPrice" currency="THB" prefix="฿" size="lg" /></div>
      <div class="price-card__breakdown">
        <div class="breakdown-row"><span class="breakdown-label">Spot Price</span><span class="breakdown-value">฿{{ result.spotPrice?.toLocaleString('en-US', { minimumFractionDigits: 0 }) }}</span></div>
        <div class="breakdown-row"><span class="breakdown-label">Purity Factor</span><span class="breakdown-value">{{ (result.purityFactor * 100) }}%</span></div>
        <div class="breakdown-row"><span class="breakdown-label">Conversion Factor</span><span class="breakdown-value">{{ result.conversionFactor }}</span></div>
        <div class="breakdown-row"><span class="breakdown-label">Weight</span><span class="breakdown-value">{{ result.weight }}g</span></div>
        <div class="breakdown-divider"></div>
        <div class="breakdown-row breakdown-row--formula"><span class="breakdown-label">Formula</span><span class="breakdown-value breakdown-value--formula">{{ result.formula }}</span></div>
      </div>
    </div>
  </Transition>
</template>
<style scoped>
.price-card { padding: 28px; animation: fadeInUp 0.5s ease; }
.price-card__title { font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); margin-bottom: 16px; }
.price-card__main { text-align: center; padding: 24px 0; margin-bottom: 20px; border-bottom: 1px solid var(--border-subtle); }
.price-card__breakdown { display: flex; flex-direction: column; gap: 12px; }
.breakdown-row { display: flex; justify-content: space-between; align-items: center; }
.breakdown-label { font-size: 0.9rem; color: var(--text-muted); }
.breakdown-value { font-size: 0.95rem; font-weight: 600; color: var(--text-primary); font-family: var(--font-display); }
.breakdown-divider { height: 1px; background: var(--border-subtle); margin: 4px 0; }
.breakdown-value--formula { font-size: 0.8rem; color: var(--text-muted); font-family: monospace; }
.card-fade-enter-active, .card-fade-leave-active { transition: all 0.4s ease; }
.card-fade-enter-from, .card-fade-leave-to { opacity: 0; transform: translateY(16px); }
</style>
