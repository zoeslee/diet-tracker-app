'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Database } from '@/lib/types/database'

type Supplement = Database['public']['Tables']['supplements']['Row']

export default function SupplementItem({ supplement }: { supplement: Supplement }) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this supplement log?')) {
      return
    }

    setIsDeleting(true)
    const supabase = createClient()

    const { error } = await supabase
      .from('supplements')
      .delete()
      .eq('id', supplement.id)

    if (error) {
      alert('Error deleting supplement: ' + error.message)
      setIsDeleting(false)
      return
    }

    router.refresh()
  }

  const time = new Date(supplement.taken_at).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{supplement.name}</h3>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="font-medium">
              {supplement.dosage}
              {supplement.unit && ` ${supplement.unit}`}
            </span>
            {supplement.frequency && (
              <>
                <span className="text-gray-400">•</span>
                <span>{supplement.frequency}</span>
              </>
            )}
            <span className="text-gray-400">•</span>
            <span>{time}</span>
          </div>
          {supplement.notes && (
            <p className="text-sm text-gray-600 mt-2 italic">{supplement.notes}</p>
          )}
        </div>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="text-red-600 hover:text-red-800 text-sm font-medium disabled:text-gray-400 ml-4"
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  )
}
