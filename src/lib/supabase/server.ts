import { createClient } from '@supabase/supabase-js'

// Herkese açık sayfalar için çerezsiz istemci.
// cookies() kullanılmadığı için sayfalar statik üretilir (ISR) ve
// her ziyarette Supabase'e gidilmez; içerik her 60 sn'de bir tazelenir.
export function createServerSupabaseClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}
