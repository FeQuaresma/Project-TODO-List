<template>
  <div v-if="tableStore.selectedTable === task.table_name" class="card row">
    <span class="title">{{ task.title }}</span>
    <span class="desc">{{ task.description ?? '' }}</span>
    <span class="date day"> {{ todoStore.formatDate(task.final_date) }} </span>
    <span class="action">
      <div class="actionButtons">
        <div v-if="!task.concluded" @click="todoStore.completeTask(task.id)" class="iconDiv green">
          <img class="icon" src="../assets/check.svg" alt="" />
        </div>
        <div @click="todoStore.toggleEditTask(task)" class="iconDiv yellow">
          <img class="icon" src="../assets/pencil.svg" alt="" />
        </div>
        <div @click="todoStore.deleteTask(task.id)" class="iconDiv red">
          <img class="icon" src="../assets/trash.svg" alt="" />
        </div>
      </div>
    </span>
  </div>
</template>

<script setup lang="ts">
import { useTableStore } from '@/stores/tablesStore';
import { useTodoStore, type ITask } from '@/stores/todoStore'


const { task } = defineProps<{
  task: ITask
}>()

const tableStore = useTableStore()
const todoStore = useTodoStore()
</script>

<style scoped>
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
.iconDiv {
  width: 1.3em;
  height: 1.3em;
  display: flex;
  justify-content: center;
  align-items: center;
}

.actionButtons {
  display: flex;
  justify-content: center;
  gap: 1em;
}

.icon {
  height: 1em;
}
</style>
