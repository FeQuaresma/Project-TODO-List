<template>
  <div class="bg-modal">
    <div class="modal">
      <div>
        <h2>Título</h2>
        <input type="text" v-model="todoStore.modal.title" />
      </div>
      <div>
        <h2>Descrição</h2>
        <textarea type="text" v-model="todoStore.modal.description" />
      </div>
      <div>
        <h2>Entrega</h2>
        <input
          type="date"
          :value="todoStore.modal.final_date"
          @input="
            (e) => {
              const target = e.target as HTMLInputElement
              todoStore.modal.final_date = target.value
            }
          "
        />
      </div>
      <button @click="todoStore.checkBeforeSaving" class="green">Salvar</button>
      <button @click="todoStore.toggleModal" class="red">Cancelar</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTodoStore } from '@/stores/todoStore'

const todoStore = useTodoStore()
</script>

<style scoped>
.bg-modal {
  display: flex;
  width: 100%;
  height: 100%;
  position: absolute;
  background-color: #00000096;
  justify-content: center;
  align-items: center;
}

.modal {
  display: flex;
  flex-direction: column;
  gap: 1em;
  padding: 1em;
  border-radius: 1em;
  background-color: var(--color-submenu);

  input,
  button,
  textarea {
    border-radius: 0.5em;
    min-width: 250px;
    font-size: 1.5em;
    font-family: 'Jersey 20';
  }
}
</style>
