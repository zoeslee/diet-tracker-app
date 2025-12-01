'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Database } from '@/lib/types/database'

type Meal = Database['public']['Tables']['meals']['Row']

interface MacroChartProps {
  meals: Meal[]
}

export default function MacroChart({ meals }: MacroChartProps) {
  // Group meals by date and calculate total macros
  const dailyData: Record<string, { date: string; protein: number; carbs: number; fats: number }> = {}

  meals.forEach((meal) => {
    const date = new Date(meal.consumed_at).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
    if (!dailyData[date]) {
      dailyData[date] = { date, protein: 0, carbs: 0, fats: 0 }
    }
    dailyData[date].protein += meal.protein || 0
    dailyData[date].carbs += meal.carbs || 0
    dailyData[date].fats += meal.fats || 0
  })

  const chartData = Object.values(dailyData).map(day => ({
    ...day,
    protein: parseFloat(day.protein.toFixed(1)),
    carbs: parseFloat(day.carbs.toFixed(1)),
    fats: parseFloat(day.fats.toFixed(1)),
  }))

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No macro data available for the last 7 days
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis label={{ value: 'Grams', angle: -90, position: 'insideLeft' }} />
        <Tooltip />
        <Legend />
        <Bar dataKey="protein" fill="#ef4444" name="Protein (g)" />
        <Bar dataKey="carbs" fill="#3b82f6" name="Carbs (g)" />
        <Bar dataKey="fats" fill="#f59e0b" name="Fats (g)" />
      </BarChart>
    </ResponsiveContainer>
  )
}
