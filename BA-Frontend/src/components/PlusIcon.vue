<template>
  <img @click="todoStore.toggleModal" class="icon plus" src="../assets/plus.svg" alt="plus" />
</template>

<script lang="ts" setup>
import { useTodoStore } from '@/stores/todoStore'

const todoStore = useTodoStore()
</script>

<style scoped>
.plus {
  width: 1em;
}
</style>
