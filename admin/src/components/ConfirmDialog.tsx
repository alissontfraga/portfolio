import { Button } from '../../../src/components/ui/Button'
import { Modal } from './Modal'

interface ConfirmDialogProps {
  open: boolean
  title: string
  message: string
  busy?: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDialog({
  open,
  title,
  message,
  busy = false,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  if (!open) return null

  return (
    <Modal title={title} onClose={busy ? () => undefined : onCancel}>
      <p className="text-sm leading-relaxed text-muted">{message}</p>

      <div className="mt-6 flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel} disabled={busy}>
          Cancelar
        </Button>
        <Button type="button" onClick={onConfirm} disabled={busy}>
          {busy ? 'Excluindo...' : 'Excluir'}
        </Button>
      </div>
    </Modal>
  )
}
