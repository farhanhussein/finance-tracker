'use client'
import dynamic from 'next/dynamic'
import { Loader2 } from 'lucide-react'

const FinanceTracker = dynamic(() => import('./FinanceTracker'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3">
      <Loader2 size={28} className="animate-spin text-emerald-500" />
      <p className="text-sm text-gray-400">Memuat...</p>
    </div>
  )
})

export default function Home() {
  return <FinanceTracker />
}
