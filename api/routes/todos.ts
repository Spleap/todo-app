import { Router, type Request, type Response } from 'express'
import { requireAuth } from '../middlewares/auth.js'

const router = Router()

// 应用认证中间件，确保所有路由都需要登录
router.use(requireAuth)

// 获取待办事项列表
router.get('/', async (req: Request, res: Response) => {
  const supabase = res.locals.supabase
  
  // 查询 todos 表，按创建时间倒序
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    res.status(500).json({ error: error.message })
    return 
  }

  res.json(data)
})

// 创建待办事项
router.post('/', async (req: Request, res: Response) => {
  const supabase = res.locals.supabase
  const user = res.locals.user
  const { title } = req.body

  if (!title) {
    res.status(400).json({ error: '标题不能为空' })
    return 
  }

  const { data, error } = await supabase
    .from('todos')
    .insert([
      { 
        title, 
        user_id: user.id 
      }
    ])
    .select()
    .single()

  if (error) {
    res.status(500).json({ error: error.message })
    return 
  }

  res.status(201).json(data)
})

// 更新待办事项
router.put('/:id', async (req: Request, res: Response) => {
  const supabase = res.locals.supabase
  const { id } = req.params
  const { title, is_completed } = req.body

  const updates: any = {}
  if (title !== undefined) updates.title = title
  if (is_completed !== undefined) updates.is_completed = is_completed

  const { data, error } = await supabase
    .from('todos')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    res.status(500).json({ error: error.message })
    return 
  }

  res.json(data)
})

// 删除待办事项
router.delete('/:id', async (req: Request, res: Response) => {
  const supabase = res.locals.supabase
  const { id } = req.params

  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id)

  if (error) {
    res.status(500).json({ error: error.message })
    return 
  }

  res.json({ message: '删除成功' })
})

export default router
