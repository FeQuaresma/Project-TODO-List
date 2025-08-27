import { defineStore } from 'pinia'

const API_URL = 'http://localhost:3000/tables'

export const useTableStore = defineStore('tableStore', {
  state: () => ({
    selectedTable: '',
    tableArray: [] as string[],
    newTableInput: '',
    toast: { isOpen: false, message: '', type: 'error' as 'error' | 'success' },
    openSubMenu: true,
  }),
  actions: {
    showToast(message: string, type: 'error' | 'success') {
      this.toast.message = message
      this.toast.type = type
      this.toast.isOpen = true
      setTimeout(() => {
        this.toast.isOpen = false
      }, 5000)
    },
    async getTables() {
      try {
        const response = await fetch(API_URL) // O método padrão é GET
        if (!response.ok) {
          throw new Error(`Erro na requisição: ${response.statusText}`)
        }

        const tables = await response.json()
        this.tableArray = []
        for (const table of tables) {
          if (table.table_name) {
            console.log(table.table_name)
            this.tableArray.push(table.table_name)
          }
        }

        if (this.tableArray.length > 0) {
          this.selectedTable = this.tableArray[0]
        } else {
          this.selectedTable = ''
        }
      } catch (error) {
        console.error('Falha ao buscar as tableas:', error)
      }
    },
    async createTable() {
      console.log(this.newTableInput)
      if(this.newTableInput === ''){
        this.showToast('Escolha um nome antes de criar a tabela', 'error')
        return
      }
      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ table_name: this.newTableInput }),
        })
        console.log(response)
        await this.getTables()
        this.selectedTable = this.newTableInput
        this.newTableInput = ''
      } catch (error) {
        console.log(error)
      }
    },
    async deleteTable(tableId: string) {
      console.log(tableId)
      try {
        const response = await fetch(`${API_URL}/${tableId}`, {
          method: 'DELETE', // Define o método como DELETE
        })

        if (!response.ok) {
          throw new Error(`Erro na requisição: ${response.statusText}`)
        }

        console.log(`Tarefa com ID ${tableId} excluída com sucesso!`)
        await this.getTables()
      } catch (error) {
        this.showToast('Apague as tarefas dessa tabela antes de deleta-lá', 'error')
        console.error('Falha ao excluir a tabela:', error)
      }
    },
  },
})
