import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (import.meta.env.DEV && (!url || !anonKey)) {
  console.warn(
    '[supabase] Thiếu VITE_SUPABASE_URL hoặc VITE_SUPABASE_ANON_KEY. Sao chép .env.example → .env và điền giá trị từ Supabase Dashboard.',
  )
}

/** Client Supabase dùng trên trình duyệt (anon key — phải bật RLS phù hợp). */
export const supabase = createClient(url ?? '', anonKey ?? '')
