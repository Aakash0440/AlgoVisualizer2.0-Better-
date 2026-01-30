import { createClient } from '@/lib/supabase/server'

export async function GET(req: Request) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return new Response('Unauthorized', { status: 401 })
    }

    // Get progress for each algorithm
    const { data: progress, error } = await supabase
      .from('algorithm_progress')
      .select('*')
      .eq('user_id', user.id)

    if (error) throw error

    // Get achievements
    const { data: achievements, error: achievementError } = await supabase
      .from('achievements')
      .select('*')
      .eq('user_id', user.id)

    if (achievementError) throw achievementError

    return Response.json({
      progress: progress || [],
      achievements: achievements || [],
    })
  } catch (error) {
    console.error('Progress API error:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { algorithm, completed, timeSpent } = await req.json()

    // Update or create progress record
    const { data: existingProgress } = await supabase
      .from('algorithm_progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('algorithm', algorithm)
      .single()

    if (existingProgress) {
      const { error } = await supabase
        .from('algorithm_progress')
        .update({
          times_completed: existingProgress.times_completed + (completed ? 1 : 0),
          total_time_spent: existingProgress.total_time_spent + timeSpent,
          last_completed_at: completed ? new Date().toISOString() : existingProgress.last_completed_at,
        })
        .eq('id', existingProgress.id)

      if (error) throw error
    } else {
      const { error } = await supabase.from('algorithm_progress').insert({
        user_id: user.id,
        algorithm,
        times_completed: completed ? 1 : 0,
        total_time_spent: timeSpent,
        last_completed_at: completed ? new Date().toISOString() : null,
      })

      if (error) throw error
    }

    // Check for achievements
    const { data: allProgress } = await supabase
      .from('algorithm_progress')
      .select('*')
      .eq('user_id', user.id)

    const completedCount = allProgress?.filter((p: any) => p.times_completed > 0).length || 0

    // Award achievements
    if (completedCount === 1) {
      await awardAchievement(supabase, user.id, 'first_sort', 'First Sort', 'Complete your first sorting algorithm!')
    }
    if (completedCount === 4) {
      await awardAchievement(supabase, user.id, 'all_sorts', 'Master Sorter', 'Complete all sorting algorithms!')
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error('Progress POST error:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}

async function awardAchievement(supabase: any, userId: string, id: string, name: string, description: string) {
  const { data: existing } = await supabase
    .from('achievements')
    .select('*')
    .eq('user_id', userId)
    .eq('achievement_id', id)
    .single()

  if (!existing) {
    await supabase.from('achievements').insert({
      user_id: userId,
      achievement_id: id,
      name,
      description,
      earned_at: new Date().toISOString(),
    })
  }
}
