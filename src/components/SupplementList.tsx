import { createClient } from '@/lib/supabase/server'
import SupplementItem from './SupplementItem'

export default async function SupplementList() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const { data: supplements, error } = await supabase
    .from('supplements')
    .select('*')
    .eq('user_id', user.id)
    .gte('taken_at', today.toISOString())
    .lt('taken_at', tomorrow.toISOString())
    .order('taken_at', { ascending: false })

  if (error) {
    return <div className="text-red-600">Error loading supplements: {error.message}</div>
  }

  if (!supplements || supplements.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No supplements logged today. Add your first supplement above!
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {supplements.map((supplement) => (
        <SupplementItem key={supplement.id} supplement={supplement} />
      ))}
    </div>
  )
}
