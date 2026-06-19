<script setup>
import PriceHeader from '../components/organisms/PriceHeader.vue'
import GoldCalculator from '../components/organisms/GoldCalculator.vue'
</script>
<template>
  <main class="home"><div class="container"><PriceHeader /><GoldCalculator /></div></main>
</template>
<style scoped>
.home { min-height: 100vh; padding: 40px 0 60px; }
.container { display: flex; flex-direction: column; gap: 32px; }
@media (max-width: 640px) { .home { padding: 24px 0 40px; } .container { gap: 24px; } }
</style>
