<template>
  <div class="card text-center">
    <div class="text-3xl mb-2">{{ icon }}</div>
    <div class="text-3xl font-extrabold text-brand-light">{{ value }}</div>
    <div class="text-brand-muted text-sm mt-1">{{ label }}</div>
  </div>
</template>

<script setup>
defineProps(['value', 'label', 'icon'])
</script>
