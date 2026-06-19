<script setup>
defineProps({
  label: { type: String, required: true },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  variant: { type: String, default: 'primary', validator: (v) => ['primary', 'secondary'].includes(v) },
  active: { type: Boolean, default: false },
})
defineEmits(['click'])
</script>
<template>
  <button class="app-btn" :class="[`app-btn--${variant}`, { 'app-btn--active': active, 'app-btn--loading': loading }]" :disabled="disabled || loading" @click="$emit('click')">
    <span v-if="loading" class="app-btn__spinner"></span>
    <span v-else class="app-btn__label">{{ label }}</span>
  </button>
</template>
<style scoped>
.app-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 20px; border: none; border-radius: var(--radius-md); font-family: var(--font-body); font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: all var(--transition-fast); outline: none; white-space: nowrap; }
.app-btn--primary { background: var(--gold-gradient); color: #0a0a0f; box-shadow: 0 2px 8px rgba(212,168,83,0.2); }
.app-btn--primary:hover:not(:disabled) { background: var(--gold-gradient-hover); transform: translateY(-1px); box-shadow: var(--shadow-gold); }
.app-btn--primary:active:not(:disabled) { transform: translateY(0); }
.app-btn--secondary { background: var(--bg-card); color: var(--text-primary); border: 1px solid var(--border-subtle); backdrop-filter: blur(8px); }
.app-btn--secondary:hover:not(:disabled) { border-color: var(--border-active); background: var(--bg-card-hover); transform: translateY(-1px); }
.app-btn--secondary.app-btn--active { border-color: var(--gold-primary); background: rgba(212,168,83,0.1); color: var(--gold-secondary); box-shadow: 0 0 12px rgba(212,168,83,0.1); }
.app-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.app-btn__spinner { width: 16px; height: 16px; border: 2px solid rgba(10,10,15,0.2); border-top-color: #0a0a0f; border-radius: 50%; animation: spin 0.7s linear infinite; }
</style>
