import { defineStore } from 'pinia'
import { useTableStore } from './tablesStore'

export interface ITask {
  id: string
  title: string
  description?: string
  table_name: string
  final_date: string
  concluded: boolean
}

const API_URL = 'http://localhost:3000/tasks'

export const useTodoStore = defineStore('todoStore', {
  state: () => ({
    viewType: 'list',
    isModalOpen: false,
    modal: {
      id: '',
      title: '',
      description: '',
      final_date: '',
    },
    tasks: [] as ITask[],
    lateTasks: [] as ITask[],
    openTasks: [] as ITask[],
    completedTasks: [] as ITask[],
  }),
  actions: {
    async checkBeforeSaving() {
      console.log(this.modal.id)
      if (this.modal.id !== '') {
        await this.updateTask(this.modal as ITask)
      } else {
        await this.createTask()
      }
    },
    formatDate(stringDate: string) {
      const arrayDate = stringDate.split('T')[0].split('-')
      // console.log(stringDate.getDay)
      // return stringDate
      return `${arrayDate[2]}/${arrayDate[1]}/${arrayDate[0]}`
    },

    toggleEditTask(task: ITask) {
      this.isModalOpen = true
      this.modal = {
        id: task.id,
        title: task.title,
        description: task.description ?? '',
        final_date: task.final_date.split('T')[0],
      }
    },
    clearModal() {
      this.modal = {
        id: '',
        title: '',
        description: '',
        final_date: '',
      }
    },
    toggleModal() {
      this.clearModal()
      this.isModalOpen = !this.isModalOpen
    },
    async createTask() {
      const tableStore = useTableStore()
      if (this.modal.title === '' || this.modal.final_date === '') {
        tableStore.showToast('É necessário Nome e Data para criar uma tarefa', 'error')
        return
      }
      const newTask = {
        title: this.modal.title,
        description: this.modal.description,
        table_name: tableStore.selectedTable,
        final_date: this.modal.final_date,
        concluded: false,
      }
      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newTask),
        })
        this.toggleModal()
        console.log(response)
        await this.getTasks()
      } catch (error) {
        console.log(error)
      }
    },
    async getTasks() {
      try {
        const response = await fetch(API_URL) // O método padrão é GET
        console.log(response)
        // Se a resposta não for bem-sucedida
        if (!response.ok) {
          throw new Error(`Erro na requisição: ${response.statusText}`)
        }

        // Analisa a resposta JSON (um array de tarefas)
        const tasks = await response.json()

        this.tasks = tasks
        this.lateTasks = []
        this.openTasks = []
        this.completedTasks = []

        for (const task of this.tasks) {
          if (task.concluded) {
            this.completedTasks.push(task)
          } else {
            const today = new Date(new Date().setHours(0, 0, 0, 0))
            const taskDate = new Date(new Date(task.final_date).setHours(24, 0, 0, 0))

            if (today > taskDate) {
              this.lateTasks.push(task)
            } else {
              this.openTasks.push(task)
            }
          }
        }
      } catch (error) {
        console.error('Falha ao buscar as tarefas:', error)
      }
    },

    async completeTask(taskId: string) {
      try {
        const response = await fetch(`${API_URL}/${taskId}`, {
          method: 'PUT', // Define o método como PUT
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ concluded: true }),
        })

        if (!response.ok) {
          throw new Error(`Erro na requisição: ${response.statusText}`)
        }

        const updatedTask = await response.json()
        console.log('Tarefa atualizada:', updatedTask)
        await this.getTasks()
      } catch (error) {
        console.error('Falha ao atualizar a tarefa:', error)
      }
    },
    async redoTask(taskId: string) {
      try {
        const response = await fetch(`${API_URL}/${taskId}`, {
          method: 'PUT', // Define o método como PUT
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ concluded: false }),
        })

        if (!response.ok) {
          throw new Error(`Erro na requisição: ${response.statusText}`)
        }

        const updatedTask = await response.json()
        console.log('Tarefa atualizada:', updatedTask)
        await this.getTasks()
      } catch (error) {
        console.error('Falha ao atualizar a tarefa:', error)
      }
    },

    async updateTask(data: ITask) {
      try {
        const response = await fetch(`${API_URL}/${data.id}`, {
          method: 'PUT', // Define o método como PUT
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        })

        if (!response.ok) {
          throw new Error(`Erro na requisição: ${response.statusText}`)
        }

        const updatedTask = await response.json()
        console.log('Tarefa atualizada:', updatedTask)
        this.toggleModal()
        await this.getTasks()
      } catch (error) {
        console.error('Falha ao atualizar a tarefa:', error)
      }
    },

    async deleteTask(taskId: string) {
      try {
        const response = await fetch(`${API_URL}/${taskId}`, {
          method: 'DELETE', // Define o método como DELETE
        })

        if (!response.ok) {
          throw new Error(`Erro na requisição: ${response.statusText}`)
        }

        console.log(`Tarefa com ID ${taskId} excluída com sucesso!`)
        await this.getTasks()
      } catch (error) {
        console.error('Falha ao excluir a tarefa:', error)
      }
    },
  },
})
