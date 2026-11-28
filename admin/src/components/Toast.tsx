import { useEffect } from 'react'
import { cn } from '../../../src/lib/cn'
import type { ToastMessage } from '../types'

interface ToastProps {
  toast: ToastMessage
  onClose: () => void
}

export function Toast({ toast, onClose }: ToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 4000)
    return () => window.clearTimeout(timer)
  }, [toast.id, onClose])

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'fixed bottom-5 right-5 z-[60] max-w-sm rounded-xl border px-4 py-3 text-sm shadow-2xl',
        toast.type === 'success'
          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
          : 'border-accent/40 bg-accent/15 text-red-200',
      )}
    >
      {toast.message}
    </div>
  )
}
