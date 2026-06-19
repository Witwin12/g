<template>
  <div class="spinner-container"><div class="spinner"></div></div>
</template>
<style scoped>
.spinner-container { display: flex; align-items: center; justify-content: center; padding: 16px; }
.spinner { width: 32px; height: 32px; border: 3px solid rgba(212,168,83,0.15); border-top-color: var(--gold-primary); border-radius: 50%; animation: spin 0.8s linear infinite; }
</style>
