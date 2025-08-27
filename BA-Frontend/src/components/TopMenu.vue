<template>
  <div class="topMenu">
    <img @click="toggleSubmenu" class="icon" src="../assets/menu.svg" alt="menu">
    <h1>To-Do List{{tableStore.selectedTable ? ` / ${tableStore.selectedTable}`:''}}</h1>
  </div>
</template>

<script setup lang="ts">
import { useTableStore } from '@/stores/tablesStore';

const tableStore = useTableStore()

const toggleSubmenu = () => {
  tableStore.openSubMenu = !tableStore.openSubMenu
}
</script>

<style scoped>
.topMenu {
  display: flex;
  align-items: center;
  justify-content: center;
  position: sticky;
  padding: 0.5em;
  background-color: var(--color-menu);
  width: 100%;
}

.icon {
  width: 2em;
  position: absolute;
  left: 1em;
}

h1 {
  margin: 0 auto;
  @media (max-width: 400px) {
    font-size: 1.5em;
    
  }
  @media (max-width: 350) {
    font-size: 1.2em;
    
  }
}

.logo {
  height: 3em;
}
</style>
