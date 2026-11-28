import { useRef, useState, type ChangeEvent } from 'react'
import { Button } from '../../../src/components/ui/Button'
import { uploadImage } from '../api'
import type { UploadType } from '../types'

const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/avif']
const MAX_BYTES = 5 * 1024 * 1024

interface ImageFieldProps {
  value: string
  onChange: (value: string) => void
  type: UploadType
  label?: string
}

export function ImageField({ value, onChange, type, label = 'Imagem' }: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setError('')

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Formato não permitido. Use PNG, JPG, WEBP ou AVIF.')
      return
    }

    if (file.size > MAX_BYTES) {
      setError('A imagem deve ter no máximo 5 MB.')
      return
    }

    setUploading(true)
    try {
      const url = await uploadImage(type, file)
      onChange(url)
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Não foi possível enviar a imagem.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</span>

      <div className="flex flex-wrap items-start gap-4">
        <div className="grid h-28 w-44 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-surface-2">
          {value ? (
            <img src={value} alt="Prévia da imagem" className="h-full w-full object-cover" />
          ) : (
            <span className="px-3 text-center text-xs text-muted">Sem imagem</span>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_TYPES.join(',')}
            className="hidden"
            onChange={handleFile}
          />

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
            >
              {uploading ? 'Enviando...' : value ? 'Trocar imagem' : 'Escolher imagem'}
            </Button>

            {value && (
              <Button type="button" variant="ghost" onClick={() => onChange('')} disabled={uploading}>
                Remover
              </Button>
            )}
          </div>

          <p className="text-xs leading-relaxed text-muted">PNG, JPG, WEBP ou AVIF · até 5 MB</p>
          {error && <p className="text-xs leading-relaxed text-red-300">{error}</p>}
        </div>
      </div>
    </div>
  )
}
