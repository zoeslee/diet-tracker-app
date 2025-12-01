'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts'
import { Database } from '@/lib/types/database'

type Meal = Database['public']['Tables']['meals']['Row']
type DailyGoal = Database['public']['Tables']['daily_goals']['Row']

interface CalorieChartProps {
  meals: Meal[]
  goal: DailyGoal | null
}

export default function CalorieChart({ meals, goal }: CalorieChartProps) {
  // Group meals by date and calculate total calories
  const dailyData: Record<string, { date: string; calories: number }> = {}

  meals.forEach((meal) => {
    const date = new Date(meal.consumed_at).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
    if (!dailyData[date]) {
      dailyData[date] = { date, calories: 0 }
    }
    dailyData[date].calories += meal.calories
  })

  const chartData = Object.values(dailyData)

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No data available for the last 7 days
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        {goal && (
          <ReferenceLine
            y={goal.calories}
            stroke="#10b981"
            strokeDasharray="5 5"
            label="Goal"
          />
        )}
        <Line
          type="monotone"
          dataKey="calories"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={{ fill: '#3b82f6' }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
