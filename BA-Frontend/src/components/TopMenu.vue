<template>
  <div class="topMenu">
    <h1>To-Do List{{tableStore.selectedTable ? ` / ${tableStore.selectedTable}`:''}}</h1>
  </div>
</template>

<script setup lang="ts">
import { useTableStore } from '@/stores/tablesStore';

const tableStore = useTableStore()
</script>

<style scoped>
.topMenu {
  display: flex;
  justify-content: center;
  padding: 0.5em;
  background-color: var(--color-menu);
}
.icon {
  width: 2em;
}

.logo {
  height: 3em;
}
</style>
