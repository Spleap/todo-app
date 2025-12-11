import { create } from 'zustand'
import { useAuthStore } from './useAuthStore'

export interface Todo {
  id: string
  user_id: string
  title: string
  is_completed: boolean
  created_at: string
}

interface TodoState {
  todos: Todo[]
  loading: boolean
  error: string | null
  fetchTodos: () => Promise<void>
  addTodo: (title: string) => Promise<void>
  toggleTodo: (id: string, isCompleted: boolean) => Promise<void>
  deleteTodo: (id: string) => Promise<void>
}

const getHeaders = () => {
  const token = useAuthStore.getState().session?.access_token
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }
}

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  loading: false,
  error: null,

  fetchTodos: async () => {
    set({ loading: true, error: null })
    try {
      const res = await fetch('/api/todos', {
        headers: getHeaders()
      })
      if (!res.ok) throw new Error('获取待办事项失败')
      const todos = await res.json()
      set({ todos, loading: false })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  addTodo: async (title: string) => {
    try {
      const res = await fetch('/api/todos', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ title })
      })
      if (!res.ok) throw new Error('添加待办事项失败')
      const newTodo = await res.json()
      set((state) => ({ todos: [newTodo, ...state.todos] }))
    } catch (error: any) {
      set({ error: error.message })
    }
  },

  toggleTodo: async (id: string, isCompleted: boolean) => {
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ is_completed: isCompleted })
      })
      if (!res.ok) throw new Error('更新待办事项失败')
      const updatedTodo = await res.json()
      set((state) => ({
        todos: state.todos.map((t) => (t.id === id ? updatedTodo : t))
      }))
    } catch (error: any) {
      set({ error: error.message })
    }
  },

  deleteTodo: async (id: string) => {
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      })
      if (!res.ok) throw new Error('删除待办事项失败')
      set((state) => ({
        todos: state.todos.filter((t) => t.id !== id)
      }))
    } catch (error: any) {
      set({ error: error.message })
    }
  }
}))
