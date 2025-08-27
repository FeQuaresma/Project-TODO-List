<template>
  <header><TopMenu /></header>
  <main>
    <div class="content">
      <LeftMenu class="left-menu" />
      <NoTable v-if="tableStore.selectedTable === ''" />
      <KanbanView v-else-if="todoStore.viewType === 'kanban'" />
      <ListView v-else />
    </div>
  </main>
  <PlusTask v-if="tableStore.selectedTable !== ''" />
  <NewTask v-if="todoStore.isModalOpen" />
  <ToastMessage
    v-if="tableStore.toast.isOpen"
    :message="tableStore.toast.message"
    :type="tableStore.toast.type"
  />
</template>

<script setup lang="ts">
import TopMenu from './components/TopMenu.vue'
import LeftMenu from './components/LeftMenu.vue'
import KanbanView from './components/KanbanView.vue'
import PlusTask from './components/PlusTask.vue'
import ListView from './components/ListView.vue'
import NoTable from './components/NoTable.vue'
import { useTodoStore } from './stores/todoStore'
import NewTask from './components/NewTask.vue'
import ToastMessage from './components/ToastMessage.vue'
import { onMounted } from 'vue'
import { useTableStore } from './stores/tablesStore'

const todoStore = useTodoStore()
const tableStore = useTableStore()

onMounted(() => {
  todoStore.getTasks()
})
</script>

<style>
.content {
  display: flex;
  width: 100%;
  height: 100%;
}

.left-menu {
  display: block;
}

</style>
