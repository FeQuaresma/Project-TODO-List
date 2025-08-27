<template>
  <div class="kanban-wrapper">
    <div class="kanban">
      <div class="col red">
        <div class="title">
          <h2>Atrasados</h2>
          <PlusIcon />
        </div>
        <KanbanCard v-for="task in todoStore.lateTasks" :key="task.id" :task="task" />
      </div>

      <div class="col yellow">
        <div class="title">
          <h2>Em Aberto</h2>
          <PlusIcon />
        </div>
        <KanbanCard v-for="task in todoStore.openTasks" :key="task.id" :task="task" />
      </div>

      <div class="col green">
        <div class="title">
          <h2>Finalizado</h2>
          <PlusIcon />
        </div>
        <KanbanCard v-for="task in todoStore.completedTasks" :key="task.id" :task="task" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PlusIcon from './PlusIcon.vue'
import KanbanCard from './KanbanCard.vue'
import { useTodoStore } from '@/stores/todoStore'

const todoStore = useTodoStore()
</script>

<style scoped>
.kanban-wrapper {
  width: 100%;
  overflow-x: auto;
}

.kanban {
  display: flex;
  min-width: 1000px;
  /* ou width: 1000px; se quiser sempre fixo */
}

.col {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 1em;
  flex: 1;
  border-radius: 1em 1em 0 0;
  height: fit-content;
  padding: 1em;
}

.icon {
  width: 1em;
}

.iconDiv {
  width: 1.5em;
  height: 1.5em;
  display: flex;
  justify-content: center;
  align-items: center;
}

.actionButtons {
  display: flex;
  gap: 1em;
}

.title {
  width: 100%;
  padding: 0 1em;
  justify-content: space-between;
  display: flex;
}

</style>
