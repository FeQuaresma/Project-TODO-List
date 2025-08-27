<template>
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
</template>

<script setup lang="ts">
import PlusIcon from './PlusIcon.vue'
import KanbanCard from './KanbanCard.vue'
import { useTodoStore } from '@/stores/todoStore'

const todoStore = useTodoStore()
</script>

<style scoped>
.kanban {
  margin: 1em;
  display: flex;
  width: 100%;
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

.card {
  width: 100%;
  border-radius: 1em;
  padding: 1em;
  margin-bottom: 1em;
  background-color: var(--color-background);

  .title {
    border: solid;
    border-width: 0 0 3px 0;
  }

  p {
    font-size: 1.2em;
    word-wrap: break-word;
    overflow-wrap: break-word;
    word-break: break-all; /* quebra em qualquer caractere */
    word-break: break-word; /* quebra apenas quando necessário */
    text-align: justify;
  }

  .day {
    display: flex;
    justify-content: end;
    .icon {
      margin-right: 0.5em;
    }
  }
}
</style>
