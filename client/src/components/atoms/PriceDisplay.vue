<script setup>
import { computed } from 'vue'
const props = defineProps({
  value: { type: Number, default: 0 },
  currency: { type: String, default: 'USD' },
  size: { type: String, default: 'md', validator: (v) => ['sm', 'md', 'lg'].includes(v) },
  prefix: { type: String, default: '$' },
})
const formattedValue = computed(() => {
  if (props.value === null || props.value === undefined) return '—'
  return props.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
})
</script>
<template>
  <span class="price-display" :class="`price-display--${size}`">
    <span class="price-display__prefix">{{ prefix }}</span>
    <span class="price-display__value">{{ formattedValue }}</span>
    <span class="price-display__currency">{{ currency }}</span>
  </span>
</template>
<style scoped>
.price-display { display: inline-flex; align-items: baseline; gap: 4px; font-family: var(--font-display); font-weight: 700; color: var(--gold-secondary); }
.price-display--sm { font-size: 1.1rem; }
.price-display--md { font-size: 1.8rem; }
.price-display--lg { font-size: 2.6rem; }
.price-display__prefix { font-weight: 500; opacity: 0.7; }
.price-display__currency { font-size: 0.5em; font-weight: 500; opacity: 0.6; text-transform: uppercase; }
</style>
