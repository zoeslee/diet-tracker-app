import { createClient } from '@/lib/supabase/server'
import MealItem from './MealItem'

export default async function MealList() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const { data: meals, error } = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', user.id)
    .gte('consumed_at', today.toISOString())
    .lt('consumed_at', tomorrow.toISOString())
    .order('consumed_at', { ascending: false })

  if (error) {
    return <div className="text-red-600">Error loading meals: {error.message}</div>
  }

  if (!meals || meals.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No meals logged today. Add your first meal above!
      </div>
    )
  }

  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0)
  const totalProtein = meals.reduce((sum, meal) => sum + (meal.protein || 0), 0)
  const totalCarbs = meals.reduce((sum, meal) => sum + (meal.carbs || 0), 0)
  const totalFats = meals.reduce((sum, meal) => sum + (meal.fats || 0), 0)

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 p-4 rounded-lg mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Today's Totals</h3>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-blue-600">{totalCalories}</p>
            <p className="text-xs text-gray-600">Calories</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-600">{totalProtein.toFixed(1)}g</p>
            <p className="text-xs text-gray-600">Protein</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-600">{totalCarbs.toFixed(1)}g</p>
            <p className="text-xs text-gray-600">Carbs</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-600">{totalFats.toFixed(1)}g</p>
            <p className="text-xs text-gray-600">Fats</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {meals.map((meal) => (
          <MealItem key={meal.id} meal={meal} />
        ))}
      </div>
    </div>
  )
}
