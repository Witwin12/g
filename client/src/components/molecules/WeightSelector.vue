<script setup>
import { ref } from 'vue'
import AppButton from '../atoms/AppButton.vue'
import AppInput from '../atoms/AppInput.vue'

const emit = defineEmits(['select'])
const presets = [
  { label: '0.5g', value: 0.5 },
  { label: '1g', value: 1 },
  { label: '0.25 Baht (3.79g)', value: 3.79 },
  { label: '0.5 Baht (7.58g)', value: 7.58 },
  { label: '1 Baht (15.16g)', value: 15.16 },
  { label: '2 Baht (30.32g)', value: 30.32 },
  { label: '3 Baht (45.48g)', value: 45.48 },
  { label: '4 Baht (60.64g)', value: 60.64 },
  { label: '5 Baht (75.8g)', value: 75.8 },
]
const selectedWeight = ref(null)
const customWeight = ref('')

function selectPreset(value) {
  selectedWeight.value = value
  customWeight.value = ''
  emit('select', value)
}

function onCustomInput(value) {
  customWeight.value = value
  if (value && value > 0) {
    selectedWeight.value = null
    emit('select', value)
  }
}
</script>
<template>
  <div class="weight-selector">
    <h3 class="weight-selector__title">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
      Select Weight
    </h3>
    <div class="weight-selector__presets">
      <AppButton v-for="preset in presets" :key="preset.value" :label="preset.label" variant="secondary" :active="selectedWeight === preset.value && !customWeight" @click="selectPreset(preset.value)" />
    </div>
    <div class="weight-selector__custom">
      <AppInput :model-value="customWeight" label="Custom weight (grams)" placeholder="Enter weight in grams..." :min="0.01" :max="99999" :step="0.01" @update:model-value="onCustomInput" />
    </div>
  </div>
</template>
<style scoped>
.weight-selector { padding: 24px; }
.weight-selector__title { display: flex; align-items: center; gap: 10px; font-size: 1rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 20px; }
.weight-selector__title svg { color: var(--gold-primary); }
.weight-selector__presets { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; margin-bottom: 20px; }
.weight-selector__custom { max-width: 300px; }
@media (max-width: 640px) { .weight-selector { padding: 16px; } .weight-selector__presets { grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); } }
</style>
