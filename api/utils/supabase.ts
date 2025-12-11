import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()

const supabaseUrl = process.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || ''

// 获取 Supabase 客户端实例
// 如果提供了 accessToken，则创建一个带有用户上下文的客户端
export const getSupabaseClient = (accessToken?: string) => {
  const options = accessToken
    ? {
        global: {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      }
    : {}

  return createClient(supabaseUrl, supabaseAnonKey, options)
}
