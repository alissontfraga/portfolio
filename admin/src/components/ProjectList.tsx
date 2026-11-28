import { Badge } from '../../../src/components/ui/Badge'
import { Button } from '../../../src/components/ui/Button'
import { Card } from '../../../src/components/ui/Card'
import type { Project } from '../types'

interface ProjectListProps {
  projects: Project[]
  loading: boolean
  onCreate: () => void
  onEdit: (project: Project) => void
  onDelete: (project: Project) => void
}

export function ProjectList({ projects, loading, onCreate, onEdit, onDelete }: ProjectListProps) {
  return (
    <section className="mt-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold tracking-tight">Projetos</h2>
          <p className="mt-1 text-sm text-muted">
            {projects.length} {projects.length === 1 ? 'projeto cadastrado' : 'projetos cadastrados'}
          </p>
        </div>
        <Button type="button" onClick={onCreate}>
          Novo projeto
        </Button>
      </div>

      {loading ? (
        <p className="mt-8 text-sm text-muted">Carregando projetos...</p>
      ) : projects.length === 0 ? (
        <Card className="mt-5 p-8 text-center text-sm text-muted">
          Nenhum projeto cadastrado ainda. Use “Novo projeto” para começar.
        </Card>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="flex h-full flex-col overflow-hidden">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.titlePt}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
              ) : (
                <div className="grid aspect-video place-items-center bg-surface-2 text-xs text-muted">Sem imagem</div>
              )}

              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-base font-semibold leading-snug">{project.titlePt}</h3>
                <p className="mt-0.5 font-mono text-[11px] text-muted">{project.id}</p>

                {project.tech.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                    {project.tech.length > 4 && <Badge>+{project.tech.length - 4}</Badge>}
                  </div>
                )}

                <div className="mt-auto flex gap-2 pt-5">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-9 px-3 text-xs"
                    onClick={() => onEdit(project)}
                  >
                    Editar
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-9 px-3 text-xs text-red-300 hover:bg-accent/10 hover:text-red-200"
                    onClick={() => onDelete(project)}
                  >
                    Excluir
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}
