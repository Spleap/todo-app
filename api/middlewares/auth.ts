import { type Request, type Response, type NextFunction } from 'express'
import { getSupabaseClient } from '../utils/supabase.js'

// 认证中间件
// 验证请求头中的 Authorization Token
export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    res.status(401).json({ error: '缺少认证 Token' })
    return
  }

  // 提取 Bearer Token
  const token = authHeader.split(' ')[1]
  
  // 获取带有用户上下文的 Supabase 客户端
  const supabase = getSupabaseClient(token)

  // 验证用户
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    res.status(401).json({ error: '无效或过期的 Token' })
    return
  }

  // 将用户和 Supabase 客户端挂载到 res.locals
  res.locals.user = user
  res.locals.supabase = supabase

  next()
}
