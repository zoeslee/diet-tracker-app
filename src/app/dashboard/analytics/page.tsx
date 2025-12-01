import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { logout } from '@/app/auth/actions'
import Link from 'next/link'
import CalorieChart from '@/components/CalorieChart'
import MacroChart from '@/components/MacroChart'

export default async function AnalyticsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Get meals from the last 7 days
  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
  sevenDaysAgo.setHours(0, 0, 0, 0)

  const { data: meals } = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', user.id)
    .gte('consumed_at', sevenDaysAgo.toISOString())
    .order('consumed_at', { ascending: true })

  // Get current goal
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const { data: goal } = await supabase
    .from('daily_goals')
    .select('*')
    .eq('user_id', user.id)
    .lte('start_date', today.toISOString())
    .or(`end_date.is.null,end_date.gte.${today.toISOString()}`)
    .single()

  // Get supplement logs from the last 7 days
  const { data: supplements } = await supabase
    .from('supplements')
    .select('*')
    .eq('user_id', user.id)
    .gte('taken_at', sevenDaysAgo.toISOString())
    .order('taken_at', { ascending: false })

  // Group supplements by name and count
  const supplementCounts = supplements?.reduce((acc, supp) => {
    acc[supp.name] = (acc[supp.name] || 0) + 1
    return acc
  }, {} as Record<string, number>) || {}

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-8">
              <h1 className="text-2xl font-bold text-gray-900">Diet Tracker</h1>
              <div className="flex gap-4">
                <Link
                  href="/dashboard"
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Meals
                </Link>
                <Link
                  href="/dashboard/supplements"
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Supplements
                </Link>
                <Link
                  href="/dashboard/analytics"
                  className="text-blue-600 px-3 py-2 rounded-md text-sm font-medium bg-blue-50"
                >
                  Analytics
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user.email}</span>
              <form action={logout}>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
                >
                  Sign Out
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-semibold mb-6">Last 7 Days Analytics</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Daily Calories</h3>
            <CalorieChart meals={meals || []} goal={goal} />
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Macronutrients Breakdown</h3>
            <MacroChart meals={meals || []} />
          </div>
        </div>

        {supplements && supplements.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Supplement Tracking (Last 7 Days)</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(supplementCounts).map(([name, count]) => (
                <div key={name} className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{count}</p>
                  <p className="text-sm text-gray-600 mt-1">{name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
