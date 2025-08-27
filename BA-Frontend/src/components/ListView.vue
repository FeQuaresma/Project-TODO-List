<template>
  <div class="list">
    <div class="row">
      <span class="title">Título</span>
      <span class="desc">Descrição</span>
      <span class="date">
        <img class="icon" src="../assets/calendar.svg" alt="calendar" />
        Data
      </span>
      <span class="action"> Ações </span>
    </div>

    <div class="col red">
      <div class="colTitle">
        <h2>Atrasados</h2>
        <plus-icon />
      </div>
      <ListCard v-for="task in todoStore.lateTasks" :key="task.id" :task="task" />
    </div>

    <div class="col yellow">
      <div class="colTitle">
        <h2>Em Aberto</h2>
        <plus-icon />
      </div>
      <ListCard v-for="task in todoStore.openTasks" :key="task.id" :task="task" />
    </div>
    <div class="col green">
      <div class="colTitle">
        <h2>Finalizados</h2>
        <plus-icon />
      </div>
      <ListCard v-for="task in todoStore.completedTasks" :key="task.id" :task="task" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import PlusIcon from './PlusIcon.vue'
import ListCard from './ListCard.vue'
import { useTodoStore } from '@/stores/todoStore'

const todoStore = useTodoStore()
</script>

<style scoped>
.colTitle {
  display: flex;
  align-items: center;
  gap: 1em;
}
.list {
  width: 100%;
  padding: 1em;
}

.row {
  padding: 0.5em 1em;
  display: flex;

  span {
    font-size: 1.2em;
  }

  .title {
    flex: 2;
  }

  .desc {
    padding-left: 1em;
    flex: 7;
    border-style: solid;
    border-width: 0 3px;
    border-color: var(--color-background);
  }

  .date {
    margin-left: 1em;
    flex: 1;
    border-style: solid;
    border-width: 0 3px 0 0;
    border-color: var(--color-background);
  }
  .action {
    margin-left: 1em;
    flex: 1;
  }
}

.col {
  display: flex;
  flex-direction: column;
  flex: 1;
  border-radius: 1em 1em 0 0;
  height: fit-content;
  margin-bottom: 2em;

  h2 {
    padding-left: 1em;
  }
}

.card {
  display: flex;
  align-items: center;
  color: black;
  width: 100%;
  background-color: var(--color-background);

  h3 {
    border-radius: 1em;
    background-color: var(--color-menu);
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
    .icon {
      height: 1em;
      margin-right: 0.5em;
    }
  }
}

.card:nth-child(even) {
  background-color: white;
}

.card:nth-child(odd) {
  background-color: #f0f0f0;
}

.icon {
  height: 0.8em;
}
</style>
