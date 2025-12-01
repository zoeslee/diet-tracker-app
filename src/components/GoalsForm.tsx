'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Database } from '@/lib/types/database'

type DailyGoal = Database['public']['Tables']['daily_goals']['Row']

export default function GoalsForm({ currentGoal }: { currentGoal: DailyGoal | null }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const supabase = createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError('You must be logged in')
      setLoading(false)
      return
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const goalData = {
      user_id: user.id,
      calories: parseInt(formData.get('calories') as string),
      protein: parseFloat(formData.get('protein') as string) || null,
      carbs: parseFloat(formData.get('carbs') as string) || null,
      fats: parseFloat(formData.get('fats') as string) || null,
      start_date: today.toISOString().split('T')[0],
      end_date: null,
    }

    if (currentGoal) {
      // End the current goal and create a new one
      const { error: updateError } = await supabase
        .from('daily_goals')
        .update({ end_date: new Date(today.getTime() - 1).toISOString().split('T')[0] })
        .eq('id', currentGoal.id)

      if (updateError) {
        setError(updateError.message)
        setLoading(false)
        return
      }
    }

    const { error: insertError } = await supabase
      .from('daily_goals')
      .insert([goalData])

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
      return
    }

    setLoading(false)
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="text-sm text-red-800">{error}</div>
        </div>
      )}

      <div>
        <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-2">
          Daily Calorie Goal *
        </label>
        <input
          type="number"
          id="calories"
          name="calories"
          required
          min="0"
          defaultValue={currentGoal?.calories}
          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
          placeholder="2000"
        />
        <p className="mt-1 text-sm text-gray-500">Enter your target daily calorie intake</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="protein" className="block text-sm font-medium text-gray-700 mb-2">
            Protein Goal (g)
          </label>
          <input
            type="number"
            id="protein"
            name="protein"
            step="0.1"
            min="0"
            defaultValue={currentGoal?.protein || ''}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
            placeholder="150"
          />
        </div>

        <div>
          <label htmlFor="carbs" className="block text-sm font-medium text-gray-700 mb-2">
            Carbs Goal (g)
          </label>
          <input
            type="number"
            id="carbs"
            name="carbs"
            step="0.1"
            min="0"
            defaultValue={currentGoal?.carbs || ''}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
            placeholder="200"
          />
        </div>

        <div>
          <label htmlFor="fats" className="block text-sm font-medium text-gray-700 mb-2">
            Fats Goal (g)
          </label>
          <input
            type="number"
            id="fats"
            name="fats"
            step="0.1"
            min="0"
            defaultValue={currentGoal?.fats || ''}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
            placeholder="65"
          />
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-md">
        <h3 className="text-sm font-medium text-blue-900 mb-2">Tip</h3>
        <p className="text-sm text-blue-700">
          These goals will apply starting today. Your progress will be tracked against these targets on your dashboard.
        </p>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
        >
          {loading ? 'Saving...' : currentGoal ? 'Update Goals' : 'Set Goals'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/dashboard')}
          className="px-6 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
