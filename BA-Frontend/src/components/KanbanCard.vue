<template>
  <div v-if="tableStore.selectedTable === task.table_name" class="card">
    <div class="title">
      <h3>{{ task.title }}</h3>
      <div class="actionButtons">
        <div v-if="!task.concluded" @click="todoStore.completeTask(task.id)" class="iconDiv green">
          <img class="icon" src="../assets/check.svg" alt="" />
        </div>
        <div v-else @click="todoStore.redoTask(task.id)" class="iconDiv green">
          <img class="icon" src="../assets/replay.svg" alt="" />
        </div>
        <div @click="todoStore.toggleEditTask(task)" class="iconDiv yellow">
          <img class="icon" src="../assets/pencil.svg" alt="" />
        </div>
        <div @click="todoStore.deleteTask(task.id)" class="iconDiv red">
          <img class="icon" src="../assets/trash.svg" alt="" />
        </div>
      </div>
    </div>
    <p>{{ task.description }}</p>
    <p class="day">
      <img class="icon" src="../assets/calendar.svg" alt="calendar" />{{
        todoStore.formatDate(task.final_date)
      }}
    </p>
  </div>
</template>

<script lang="ts" setup>
import { useTableStore } from '@/stores/tablesStore'
import { useTodoStore, type ITask } from '@/stores/todoStore'

const { task } = defineProps<{
  task: ITask
}>()

const tableStore = useTableStore()
const todoStore = useTodoStore()
</script>

<style scoped>
.card {
  width: 100%;
  border-radius: 1em;
  padding: 1em;
  margin-bottom: 1em;
  border: solid 1px;

  .title {
    border: solid;
    border-width: 0 0 3px 0;
    word-wrap: break-word;
    overflow-wrap: break-word;
    word-break: break-all; /* quebra em qualquer caractere */
    word-break: break-word; /* quebra apenas quando necessário */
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
.title {
  width: 100%;
  justify-content: space-between;
  display: flex;
}
.actionButtons {
  display: flex;
  gap: 1em;
}
.iconDiv {
  width: 1.5em;
  height: 1.5em;
  display: flex;
  justify-content: center;
  align-items: center;
}
.icon {
  width: 1em;
}
</style>
