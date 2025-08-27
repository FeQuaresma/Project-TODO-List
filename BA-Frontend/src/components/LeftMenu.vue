<template>
  <div class="leftMenu">
    <div class="switch" @click="toggleView">
      <div :class="todoStore.viewType === 'list' ? 'left active' : 'left'">
        <img src="../assets/list.svg" alt="list" />
      </div>
      <div :class="todoStore.viewType === 'kanban' ? 'right active' : 'right'">
        <img src="../assets/kanban.svg" alt="kanban" />
      </div>
    </div>
    <h2>Suas Tabelas</h2>
    <div class="tableName" v-for="table in tableStore.tableArray" :key="table">
      <div @click="() => toggleTable(table)">
        <img
          v-if="table === tableStore.selectedTable"
          class="icon"
          src="../assets/bigdot.svg"
          alt=""
        />
        <img v-else class="icon" src="../assets/smalldot.svg" alt="" />
        <span>
          {{ table }}
        </span>
      </div>
      <img @click="tableStore.deleteTable(table)" class="icon" src="../assets/cross.svg" alt="" />
    </div>
    <div v-if="!newTable" @click="toggleNewTable" class="newTable">
      <img class="icon" src="../assets/plus.svg" alt="plus" />
      <span>Nova Tabela</span>
    </div>
    <form @submit="submitTable" v-if="newTable" class="newTable">
      <img class="icon" src="../assets/plus.svg" alt="plus" />
      <input v-model="tableStore.newTableInput" type="text" />
    </form>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import { useTableStore } from '@/stores/tablesStore'

onMounted(() => {
  tableStore.getTables()
})

const todoStore = useTodoStore()
const tableStore = useTableStore()
const newTable = ref(false)

const toggleTable = (table: string) => {
  tableStore.selectedTable = table
}

const toggleNewTable = () => {
  newTable.value = !newTable.value
}

const toggleView = () => {
  if (todoStore.viewType === 'kanban') {
    todoStore.viewType = 'list'
  } else {
    todoStore.viewType = 'kanban'
  }
}

const submitTable = (e: Event) => {
  e.preventDefault()
  toggleNewTable()
  tableStore.createTable()
}
</script>

<style scoped>
span {
  color: var(--color-text-2);
  margin-left: 0.3em;
  font-size: 1.2em;
}

.tableName {
  display: flex;
  justify-content: space-between;
}

.newTable {
  input {
    font-family: 'Jersey 20';
  }
}

.switch {
  display: flex;
  justify-content: end;
  img {
    height: 2em;
    width: 2em;
    margin: 0.5em;
  }
  .active {
    background-color: var(--color-background);
  }
  div {
    display: flex;
    justify-content: center;
    background-color: var(--color-menu);
  }
  .left {
    border-radius: 1em 0 0 1em;
  }
  .right {
    border-radius: 0 1em 1em 0;
  }
}

.leftMenu {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--color-submenu);
  padding: 1em;
  min-width: 20%;
  border-style: solid;
  border-width: 0 4px 0 0;
  border-color: var(--color-menu);
}

.newTable {
  margin-top: 1.5em;
}

.icon {
  width: 1em;
}
</style>
