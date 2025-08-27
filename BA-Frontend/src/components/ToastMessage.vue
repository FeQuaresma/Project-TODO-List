<template>
  <div :class="`toastBody ${type}`">
    <span>{{ message }}</span>
  </div>
</template>

<script setup lang="ts">
const { message, type } = defineProps<{ message: string; type: 'error' | 'success' }>()
</script>

<style scoped>
.toastBody {
  font-size: 1.3em;
  padding: 1em;
  border-radius: 1em;
  margin-bottom: 2em;
  position: absolute;
  max-width: 500px;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  text-align: justify;
}

.error {
  background-color: var(--color-red-1);
}
.success {
  background-color: var(--color-green-1);
}
</style>
