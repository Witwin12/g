<script setup>
import { ref } from 'vue'
import WeightSelector from '../molecules/WeightSelector.vue'
import PriceCard from '../molecules/PriceCard.vue'
import LoadingSpinner from '../atoms/LoadingSpinner.vue'
import { useGoldPrice } from '../../composables/useGoldPrice.js'

const { calculationResult, loading, error, calculatePrice } = useGoldPrice()
const currentWeight = ref(null)
async function onWeightSelect(weight) { currentWeight.value = weight; await calculatePrice(weight) }
</script>
<template>
  <section class="gold-calculator">
    <div class="gold-calculator__selector glass"><WeightSelector @select="onWeightSelect" /></div>
    <LoadingSpinner v-if="loading" />
    <div v-if="error" class="gold-calculator__error">⚠️ {{ error }}</div>
    <PriceCard :result="calculationResult" />
  </section>
</template>
<style scoped>
.gold-calculator { display: flex; flex-direction: column; gap: 24px; animation: fadeInUp 0.6s ease 0.1s both; }
.gold-calculator__error { font-size: 0.85rem; color: #f87171; padding: 12px 16px; background: rgba(248,113,113,0.1); border-radius: var(--radius-md); border: 1px solid rgba(248,113,113,0.15); }
</style>
