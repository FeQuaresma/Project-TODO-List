<template>
  <div class="newTask" @click="todoStore.toggleModal">
    <img class="icon" src="../assets/plus.svg" alt="" />
    <h1>Criar nova tarefa</h1>
  </div>
</template>

<script setup lang="ts">
import { useTodoStore } from '@/stores/todoStore'

const todoStore = useTodoStore()
</script>

<style scoped>
h1 {
  display: none;
}
.newTask {
  display: flex;
  position: fixed;
  background-color: var(--color-green-1);
  border-radius: 1em;
  margin: 2em;
  padding: 0.3em;
  width: 60px;
  height: 60px;
  bottom: 0;
  right: 0;
  transition: width 0.3s ease;
}
.newTask:hover {
  display: flex;
  width: auto;

  h1 {
    color: var(--color-text-3);
    filter: invert(100%);
    margin-left: 0.6em;
    margin-right: 0.6em;
    display: inline;
  }
}
</style>
