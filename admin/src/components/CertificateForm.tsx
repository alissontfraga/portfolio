import { useState, type FormEvent } from 'react'
import { Button } from '../../../src/components/ui/Button'
import { Card } from '../../../src/components/ui/Card'
import { cn } from '../../../src/lib/cn'
import { createCertificate, updateCertificate } from '../api'
import type { Certificate, Language } from '../types'
import { Field, TextArea, TextInput } from './FormField'
import { ImageField } from './ImageField'
import { Modal } from './Modal'

interface FormState {
  id: string
  name: string
  issuer: string
  date: string
  url: string
  image: string
  descriptionPt: string
  descriptionEn: string
}

function initialState(certificate?: Certificate | null): FormState {
  return {
    id: certificate?.id ?? '',
    name: certificate?.name ?? '',
    issuer: certificate?.issuer ?? '',
    date: certificate?.date ?? '',
    url: certificate?.url ?? '',
    image: certificate?.image ?? '',
    descriptionPt: certificate?.descriptionPt ?? '',
    descriptionEn: certificate?.descriptionEn ?? '',
  }
}

interface CertificateFormProps {
  certificate?: Certificate | null
  onCancel: () => void
  onSaved: (certificate: Certificate) => void
}

export function CertificateForm({ certificate, onCancel, onSaved }: CertificateFormProps) {
  const [state, setState] = useState<FormState>(() => initialState(certificate))
  const [lang, setLang] = useState<Language>('pt')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((current) => ({ ...current, [key]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSaving(true)

    const payload: Certificate = {
      id: state.id.trim(),
      name: state.name.trim(),
      issuer: state.issuer.trim(),
      date: state.date.trim(),
      url: state.url.trim(),
      image: state.image,
      descriptionPt: state.descriptionPt.trim(),
      descriptionEn: state.descriptionEn.trim(),
    }

    try {
      const saved = certificate
        ? await updateCertificate(certificate.id, payload)
        : await createCertificate(payload)
      onSaved(saved)
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Não foi possível salvar o certificado.')
    } finally {
      setSaving(false)
    }
  }

  const activeDescription = lang === 'pt' ? state.descriptionPt : state.descriptionEn

  return (
    <Modal title={certificate ? 'Editar certificado' : 'Novo certificado'} onClose={onCancel} wide>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="ID"
                hint={
                  certificate ? 'O ID não pode ser alterado.' : 'Opcional. Gerado a partir do nome se ficar vazio.'
                }
              >
                <TextInput
                  value={state.id}
                  onChange={(event) => update('id', event.target.value)}
                  placeholder="meu-certificado"
                  disabled={Boolean(certificate)}
                />
              </Field>

              <Field label="Data" hint="Texto livre, por exemplo: 2024 ou março/2025.">
                <TextInput
                  value={state.date}
                  onChange={(event) => update('date', event.target.value)}
                  placeholder="2024"
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nome">
                <TextInput
                  required
                  value={state.name}
                  onChange={(event) => update('name', event.target.value)}
                  placeholder="CS50x"
                />
              </Field>
              <Field label="Instituição">
                <TextInput
                  required
                  value={state.issuer}
                  onChange={(event) => update('issuer', event.target.value)}
                  placeholder="Harvard University"
                />
              </Field>
            </div>

            <Field label="URL de verificação" hint="Link público do certificado ou da credencial.">
              <TextInput
                required
                type="url"
                value={state.url}
                onChange={(event) => update('url', event.target.value)}
                placeholder="https://..."
              />
            </Field>

            <div>
              <div
                className="mb-3 inline-flex rounded-full border border-line bg-surface p-1"
                role="group"
                aria-label="Idioma"
              >
                {(['pt', 'en'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={cn(
                      'rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide transition-colors',
                      lang === code ? 'bg-accent text-white' : 'text-muted hover:text-ink',
                    )}
                  >
                    {code === 'pt' ? 'Português' : 'English'}
                  </button>
                ))}
              </div>

              {lang === 'pt' ? (
                <Field label="Descrição (PT)" hint="Opcional.">
                  <TextArea
                    value={state.descriptionPt}
                    onChange={(event) => update('descriptionPt', event.target.value)}
                    placeholder="O que o certificado cobre."
                  />
                </Field>
              ) : (
                <Field label="Descrição (EN)" hint="Opcional. Se ficar vazia, a descrição em português será usada.">
                  <TextArea
                    value={state.descriptionEn}
                    onChange={(event) => update('descriptionEn', event.target.value)}
                    placeholder="What the certificate covers."
                  />
                </Field>
              )}
            </div>

            <ImageField
              value={state.image}
              onChange={(image) => update('image', image)}
              type="certificate"
              label="Imagem do certificado"
            />
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Prévia</p>
            <Card className="p-4">
              <div className="flex items-start gap-3">
                {state.image ? (
                  <img
                    src={state.image}
                    alt=""
                    className="h-14 w-14 shrink-0 rounded-lg border border-line object-cover"
                  />
                ) : (
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-snug text-ink">{state.name || 'Nome do certificado'}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {state.issuer || 'Instituição'}
                    {state.date ? ` · ${state.date}` : ''}
                  </p>
                  {activeDescription && (
                    <p className="mt-1 text-xs leading-relaxed text-muted">{activeDescription}</p>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>

        {error && (
          <p className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-red-200">{error}</p>
        )}

        <div className="flex justify-end gap-3 border-t border-line pt-5">
          <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Salvando...' : 'Salvar certificado'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
