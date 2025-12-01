'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Database } from '@/lib/types/database'

type Meal = Database['public']['Tables']['meals']['Row']

export default function MealItem({ meal }: { meal: Meal }) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this meal?')) {
      return
    }

    setIsDeleting(true)
    const supabase = createClient()

    const { error } = await supabase
      .from('meals')
      .delete()
      .eq('id', meal.id)

    if (error) {
      alert('Error deleting meal: ' + error.message)
      setIsDeleting(false)
      return
    }

    router.refresh()
  }

  const time = new Date(meal.consumed_at).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })

  const getMealTypeColor = (type: string) => {
    switch (type) {
      case 'breakfast':
        return 'bg-yellow-100 text-yellow-800'
      case 'lunch':
        return 'bg-green-100 text-green-800'
      case 'dinner':
        return 'bg-blue-100 text-blue-800'
      case 'snack':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900">{meal.name}</h3>
            <span className={`text-xs px-2 py-1 rounded-full ${getMealTypeColor(meal.meal_type)}`}>
              {meal.meal_type}
            </span>
          </div>
          <p className="text-sm text-gray-500">{time}</p>
        </div>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="text-red-600 hover:text-red-800 text-sm font-medium disabled:text-gray-400"
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2 text-sm mt-3">
        <div>
          <p className="font-semibold text-gray-900">{meal.calories}</p>
          <p className="text-gray-500 text-xs">cal</p>
        </div>
        {meal.protein !== null && (
          <div>
            <p className="font-semibold text-gray-900">{meal.protein}g</p>
            <p className="text-gray-500 text-xs">protein</p>
          </div>
        )}
        {meal.carbs !== null && (
          <div>
            <p className="font-semibold text-gray-900">{meal.carbs}g</p>
            <p className="text-gray-500 text-xs">carbs</p>
          </div>
        )}
        {meal.fats !== null && (
          <div>
            <p className="font-semibold text-gray-900">{meal.fats}g</p>
            <p className="text-gray-500 text-xs">fats</p>
          </div>
        )}
      </div>

      {meal.serving_size && (
        <p className="text-sm text-gray-600 mt-2">Serving: {meal.serving_size}</p>
      )}

      {meal.notes && (
        <p className="text-sm text-gray-600 mt-2 italic">{meal.notes}</p>
      )}
    </div>
  )
}
