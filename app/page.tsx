import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function HomePage() {
  const supabase = await createClient()

  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (user) {
      redirect('/app')
    } else {
      redirect('/landing')
    }
  } catch (error) {
    redirect('/landing')
  }
}
