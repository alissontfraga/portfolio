import { useState, type FormEvent } from 'react'
import { Badge } from '../../../src/components/ui/Badge'
import { Button } from '../../../src/components/ui/Button'
import { Card } from '../../../src/components/ui/Card'
import { cn } from '../../../src/lib/cn'
import { createProject, updateProject } from '../api'
import type { Language, Project } from '../types'
import { Field, TextArea, TextInput } from './FormField'
import { ImageField } from './ImageField'
import { Modal } from './Modal'

interface FormState {
  id: string
  titlePt: string
  titleEn: string
  descriptionPt: string
  descriptionEn: string
  highlightsPt: string
  highlightsEn: string
  tech: string
  repo: string
  demo: string
  image: string
}

function initialState(project?: Project | null): FormState {
  return {
    id: project?.id ?? '',
    titlePt: project?.titlePt ?? '',
    titleEn: project?.titleEn ?? '',
    descriptionPt: project?.descriptionPt ?? '',
    descriptionEn: project?.descriptionEn ?? '',
    highlightsPt: (project?.highlightsPt ?? []).join('\n'),
    highlightsEn: (project?.highlightsEn ?? []).join('\n'),
    tech: (project?.tech ?? []).join(', '),
    repo: project?.repo ?? '',
    demo: project?.demo ?? '',
    image: project?.image ?? '',
  }
}

function splitItems(value: string): string[] {
  return value
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean)
}

interface ProjectFormProps {
  project?: Project | null
  onCancel: () => void
  onSaved: (project: Project) => void
}

export function ProjectForm({ project, onCancel, onSaved }: ProjectFormProps) {
  const [state, setState] = useState<FormState>(() => initialState(project))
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

    const payload: Project = {
      id: state.id.trim(),
      titlePt: state.titlePt.trim(),
      titleEn: state.titleEn.trim(),
      descriptionPt: state.descriptionPt.trim(),
      descriptionEn: state.descriptionEn.trim(),
      highlightsPt: splitItems(state.highlightsPt),
      highlightsEn: splitItems(state.highlightsEn),
      tech: splitItems(state.tech),
      repo: state.repo.trim(),
      demo: state.demo.trim(),
      image: state.image,
    }

    try {
      const saved = project ? await updateProject(project.id, payload) : await createProject(payload)
      onSaved(saved)
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Não foi possível salvar o projeto.')
    } finally {
      setSaving(false)
    }
  }

  const activeTitle = lang === 'pt' ? state.titlePt : state.titleEn
  const activeDescription = lang === 'pt' ? state.descriptionPt : state.descriptionEn
  const activeHighlights = splitItems(lang === 'pt' ? state.highlightsPt : state.highlightsEn)
  const tech = splitItems(state.tech)

  return (
    <Modal title={project ? 'Editar projeto' : 'Novo projeto'} onClose={onCancel} wide>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="ID"
                hint={project ? 'O ID não pode ser alterado.' : 'Opcional. Gerado a partir do título se ficar vazio.'}
              >
                <TextInput
                  value={state.id}
                  onChange={(event) => update('id', event.target.value)}
                  placeholder="meu-projeto"
                  disabled={Boolean(project)}
                />
              </Field>

              <Field label="Tecnologias" hint="Separe por vírgulas.">
                <TextInput
                  value={state.tech}
                  onChange={(event) => update('tech', event.target.value)}
                  placeholder="React, TypeScript, PostgreSQL"
                />
              </Field>
            </div>

            <div>
              <div className="mb-3 inline-flex rounded-full border border-line bg-surface p-1" role="group" aria-label="Idioma">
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
                <div className="space-y-4">
                  <Field label="Título (PT)">
                    <TextInput
                      required
                      value={state.titlePt}
                      onChange={(event) => update('titlePt', event.target.value)}
                      placeholder="Controle de Gastos Residenciais"
                    />
                  </Field>
                  <Field label="Descrição (PT)">
                    <TextArea
                      required
                      value={state.descriptionPt}
                      onChange={(event) => update('descriptionPt', event.target.value)}
                      placeholder="O que o projeto faz e quais problemas resolve."
                    />
                  </Field>
                  <Field label="Destaques (PT)" hint="Um destaque por linha.">
                    <TextArea
                      value={state.highlightsPt}
                      onChange={(event) => update('highlightsPt', event.target.value)}
                      placeholder={'Transações e relatórios\nDesafio de 7 dias'}
                    />
                  </Field>
                </div>
              ) : (
                <div className="space-y-4">
                  <Field label="Título (EN)" hint="Se ficar vazio, o título em português será usado.">
                    <TextInput
                      value={state.titleEn}
                      onChange={(event) => update('titleEn', event.target.value)}
                      placeholder="Household Expense Tracker"
                    />
                  </Field>
                  <Field label="Descrição (EN)" hint="Se ficar vazia, a descrição em português será usada.">
                    <TextArea
                      value={state.descriptionEn}
                      onChange={(event) => update('descriptionEn', event.target.value)}
                      placeholder="What the project does and which problems it solves."
                    />
                  </Field>
                  <Field label="Destaques (EN)" hint="Um destaque por linha. Se ficar vazio, usa os destaques em PT.">
                    <TextArea
                      value={state.highlightsEn}
                      onChange={(event) => update('highlightsEn', event.target.value)}
                      placeholder={'Transactions and reports\nSeven-day challenge'}
                    />
                  </Field>
                </div>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Repositório" hint="Aceita # para projetos sem link público.">
                <TextInput
                  value={state.repo}
                  onChange={(event) => update('repo', event.target.value)}
                  placeholder="https://github.com/..."
                />
              </Field>
              <Field label="Demo">
                <TextInput
                  value={state.demo}
                  onChange={(event) => update('demo', event.target.value)}
                  placeholder="https://..."
                />
              </Field>
            </div>

            <ImageField
              value={state.image}
              onChange={(image) => update('image', image)}
              type="project"
              label="Imagem de capa"
            />
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Prévia</p>
            <Card className="overflow-hidden">
              {state.image && (
                <img src={state.image} alt="" className="aspect-video w-full object-cover" />
              )}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-xs text-accent">01</span>
                  {activeHighlights[0] && (
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted">
                      {activeHighlights[0]}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-base font-semibold leading-snug">
                  {activeTitle || 'Título do projeto'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {activeDescription || 'Descrição do projeto.'}
                </p>
                {tech.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tech.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                )}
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
            {saving ? 'Salvando...' : 'Salvar projeto'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
