import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { useTodoStore } from '../store/useTodoStore'
import { useNavigate } from 'react-router-dom'
import { LogOut, Trash2, Plus } from 'lucide-react'

export default function Home() {
  const { user, signOut } = useAuthStore()
  const { todos, fetchTodos, addTodo, toggleTodo, deleteTodo, loading, error } = useTodoStore()
  const [newTodo, setNewTodo] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      fetchTodos()
    }
  }, [user, fetchTodos])

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTodo.trim()) return
    await addTodo(newTodo)
    setNewTodo('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800">⏰ To do List</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600 text-sm">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
            >
              <LogOut size={18} />
              退出
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <form onSubmit={handleAddTodo} className="flex gap-2">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="添加新任务..."
              className="flex-1 rounded-md border-gray-300 border p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
            >
              <Plus size={20} />
              添加
            </button>
          </form>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {loading && todos.length === 0 ? (
            <div className="p-8 text-center text-gray-500">加载中...</div>
          ) : todos.length === 0 ? (
            <div className="p-8 text-center text-gray-500">暂无代办事项</div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {todos.map((todo) => (
                <li key={todo.id} className="p-4 hover:bg-gray-50 flex items-center gap-3 group">
                  <input
                    type="checkbox"
                    checked={todo.is_completed}
                    onChange={(e) => toggleTodo(todo.id, e.target.checked)}
                    className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                  <span className={`flex-1 ${todo.is_completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                    {todo.title}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="删除"
                  >
                    <Trash2 size={18} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  )
}
