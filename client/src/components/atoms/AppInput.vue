<script setup>
const props = defineProps({
  modelValue: { type: [Number, String], default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: 'Enter value...' },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 99999 },
  step: { type: Number, default: 0.1 },
})
const emit = defineEmits(['update:modelValue'])
function onInput(event) {
  const val = event.target.value
  emit('update:modelValue', val === '' ? '' : Number(val))
}
</script>
<template>
  <div class="input-group">
    <label v-if="label" class="input-label">{{ label }}</label>
    <input type="number" class="app-input" :value="modelValue" :placeholder="placeholder" :min="min" :max="max" :step="step" @input="onInput" />
  </div>
</template>
<style scoped>
.input-group { display: flex; flex-direction: column; gap: 6px; }
.input-label { font-size: 0.8rem; font-weight: 500; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
.app-input { padding: 12px 16px; background: rgba(18,18,26,0.6); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); color: var(--text-primary); font-family: var(--font-body); font-size: 1rem; transition: all var(--transition-fast); outline: none; backdrop-filter: blur(4px); width: 100%; }
.app-input:focus { border-color: var(--gold-primary); box-shadow: 0 0 0 3px rgba(212,168,83,0.1); }
.app-input::placeholder { color: var(--text-muted); }
.app-input::-webkit-outer-spin-button, .app-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.app-input[type='number'] { -moz-appearance: textfield; }
</style>
