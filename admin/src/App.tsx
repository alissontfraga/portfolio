import { useCallback, useEffect, useState } from 'react'
import { Button } from '../../src/components/ui/Button'
import { cn } from '../../src/lib/cn'
import { deleteCertificate, deleteProject, listCertificates, listProjects } from './api'
import { CertificateForm } from './components/CertificateForm'
import { CertificateList } from './components/CertificateList'
import { ConfirmDialog } from './components/ConfirmDialog'
import { ProjectForm } from './components/ProjectForm'
import { ProjectList } from './components/ProjectList'
import { Toast } from './components/Toast'
import type { Certificate, Project, Tab, ToastMessage } from './types'

interface ConfirmState {
  kind: 'project' | 'certificate'
  id: string
  title: string
  message: string
}

export default function App() {
  const [tab, setTab] = useState<Tab>('projects')
  const [projects, setProjects] = useState<Project[]>([])
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const [projectForm, setProjectForm] = useState<{ open: boolean; project: Project | null }>({
    open: false,
    project: null,
  })
  const [certificateForm, setCertificateForm] = useState<{
    open: boolean
    certificate: Certificate | null
  }>({ open: false, certificate: null })
  const [confirm, setConfirm] = useState<ConfirmState | null>(null)
  const [busy, setBusy] = useState(false)

  const notify = useCallback((type: ToastMessage['type'], message: string) => {
    setToast({ id: Date.now(), type, message })
  }, [])

  const closeToast = useCallback(() => setToast(null), [])

  const load = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const [projectList, certificateList] = await Promise.all([listProjects(), listCertificates()])
      setProjects(projectList)
      setCertificates(certificateList)
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Não foi possível carregar os dados.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  function handleProjectSaved(saved: Project) {
    setProjects((current) => {
      if (current.some((project) => project.id === saved.id)) {
        return current.map((project) => (project.id === saved.id ? saved : project))
      }
      return [...current, saved]
    })
    setProjectForm({ open: false, project: null })
    notify('success', 'Projeto salvo com sucesso.')
  }

  function handleCertificateSaved(saved: Certificate) {
    setCertificates((current) => {
      if (current.some((certificate) => certificate.id === saved.id)) {
        return current.map((certificate) => (certificate.id === saved.id ? saved : certificate))
      }
      return [...current, saved]
    })
    setCertificateForm({ open: false, certificate: null })
    notify('success', 'Certificado salvo com sucesso.')
  }

  function askDeleteProject(project: Project) {
    setConfirm({
      kind: 'project',
      id: project.id,
      title: 'Excluir projeto',
      message: `Tem certeza que deseja excluir “${project.titlePt}”? Essa ação não pode ser desfeita.`,
    })
  }

  function askDeleteCertificate(certificate: Certificate) {
    setConfirm({
      kind: 'certificate',
      id: certificate.id,
      title: 'Excluir certificado',
      message: `Tem certeza que deseja excluir “${certificate.name}”? Essa ação não pode ser desfeita.`,
    })
  }

  async function confirmDelete() {
    if (!confirm) return

    setBusy(true)

    try {
      if (confirm.kind === 'project') {
        await deleteProject(confirm.id)
        setProjects((current) => current.filter((project) => project.id !== confirm.id))
        notify('success', 'Projeto excluído.')
      } else {
        await deleteCertificate(confirm.id)
        setCertificates((current) => current.filter((certificate) => certificate.id !== confirm.id))
        notify('success', 'Certificado excluído.')
      }

      setConfirm(null)
    } catch (deleteError) {
      notify('error', deleteError instanceof Error ? deleteError.message : 'Não foi possível excluir.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="border-b border-line bg-surface/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 font-display text-sm font-bold text-accent ring-1 ring-accent/30">
              A
            </span>
            <div>
              <p className="font-display text-sm font-semibold tracking-tight">Painel administrativo</p>
              <p className="text-xs text-muted">Portfólio · uso local</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="http://127.0.0.1:5173"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line bg-white/[0.03] px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-ink"
            >
              Abrir site
            </a>
            <Button
              type="button"
              variant="outline"
              className="h-9 px-3 text-xs"
              onClick={() => void load()}
              disabled={loading}
            >
              {loading ? 'Atualizando...' : 'Atualizar'}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="inline-flex rounded-full border border-line bg-surface p-1" role="tablist" aria-label="Seções">
          {(
            [
              ['projects', 'Projetos'],
              ['certificates', 'Certificados'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={tab === value}
              onClick={() => setTab(value)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                tab === value ? 'bg-accent text-white' : 'text-muted hover:text-ink',
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {tab === 'projects' ? (
          <ProjectList
            projects={projects}
            loading={loading}
            onCreate={() => setProjectForm({ open: true, project: null })}
            onEdit={(project) => setProjectForm({ open: true, project })}
            onDelete={askDeleteProject}
          />
        ) : (
          <CertificateList
            certificates={certificates}
            loading={loading}
            onCreate={() => setCertificateForm({ open: true, certificate: null })}
            onEdit={(certificate) => setCertificateForm({ open: true, certificate })}
            onDelete={askDeleteCertificate}
          />
        )}
      </main>

      {projectForm.open && (
        <ProjectForm
          key={projectForm.project?.id ?? 'new-project'}
          project={projectForm.project}
          onCancel={() => setProjectForm({ open: false, project: null })}
          onSaved={handleProjectSaved}
        />
      )}

      {certificateForm.open && (
        <CertificateForm
          key={certificateForm.certificate?.id ?? 'new-certificate'}
          certificate={certificateForm.certificate}
          onCancel={() => setCertificateForm({ open: false, certificate: null })}
          onSaved={handleCertificateSaved}
        />
      )}

      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm?.title ?? ''}
        message={confirm?.message ?? ''}
        busy={busy}
        onCancel={() => {
          if (!busy) setConfirm(null)
        }}
        onConfirm={() => void confirmDelete()}
      />

      {toast && <Toast toast={toast} onClose={closeToast} />}
    </div>
  )
}
