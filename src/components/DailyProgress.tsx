import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function DailyProgress() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const { data: goal } = await supabase
    .from('daily_goals')
    .select('*')
    .eq('user_id', user.id)
    .lte('start_date', today.toISOString())
    .or(`end_date.is.null,end_date.gte.${today.toISOString()}`)
    .single()

  if (!goal) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 mb-4">No daily goals set yet.</p>
        <Link
          href="/dashboard/goals"
          className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Set Goals
        </Link>
      </div>
    )
  }

  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const { data: meals } = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', user.id)
    .gte('consumed_at', today.toISOString())
    .lt('consumed_at', tomorrow.toISOString())

  const totalCalories = meals?.reduce((sum, meal) => sum + meal.calories, 0) || 0
  const totalProtein = meals?.reduce((sum, meal) => sum + (meal.protein || 0), 0) || 0
  const totalCarbs = meals?.reduce((sum, meal) => sum + (meal.carbs || 0), 0) || 0
  const totalFats = meals?.reduce((sum, meal) => sum + (meal.fats || 0), 0) || 0

  const caloriesProgress = (totalCalories / goal.calories) * 100
  const proteinProgress = goal.protein ? (totalProtein / goal.protein) * 100 : 0
  const carbsProgress = goal.carbs ? (totalCarbs / goal.carbs) * 100 : 0
  const fatsProgress = goal.fats ? (totalFats / goal.fats) * 100 : 0

  const ProgressBar = ({ label, current, target, progress }: {
    label: string
    current: number
    target: number
    progress: number
  }) => (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-gray-700">{label}</span>
        <span className="text-gray-600">
          {current.toFixed(0)} / {target.toFixed(0)}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${
            progress >= 100 ? 'bg-green-500' : 'bg-blue-500'
          }`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
    </div>
  )

  return (
    <div>
      <ProgressBar
        label="Calories"
        current={totalCalories}
        target={goal.calories}
        progress={caloriesProgress}
      />
      {goal.protein && (
        <ProgressBar
          label="Protein"
          current={totalProtein}
          target={goal.protein}
          progress={proteinProgress}
        />
      )}
      {goal.carbs && (
        <ProgressBar
          label="Carbs"
          current={totalCarbs}
          target={goal.carbs}
          progress={carbsProgress}
        />
      )}
      {goal.fats && (
        <ProgressBar
          label="Fats"
          current={totalFats}
          target={goal.fats}
          progress={fatsProgress}
        />
      )}
      <Link
        href="/dashboard/goals"
        className="text-sm text-blue-600 hover:text-blue-800 mt-4 inline-block"
      >
        Edit Goals
      </Link>
    </div>
  )
}
