import { useEffect, type ReactNode } from 'react'
import { Button } from '../../../src/components/ui/Button'
import { Card } from '../../../src/components/ui/Card'
import { CloseIcon } from '../../../src/components/icons'

interface ModalProps {
  title: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}

export function Modal({ title, onClose, children, wide = false }: ModalProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
      <Card
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={wide ? 'my-6 w-full max-w-5xl p-6 sm:p-8' : 'my-6 w-full max-w-xl p-6 sm:p-8'}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-xl font-semibold tracking-tight">{title}</h2>
          <Button type="button" variant="ghost" onClick={onClose} aria-label="Fechar" className="h-9 w-9 px-0">
            <CloseIcon className="h-5 w-5" />
          </Button>
        </div>

        <div className="mt-6">{children}</div>
      </Card>
    </div>
  )
}
