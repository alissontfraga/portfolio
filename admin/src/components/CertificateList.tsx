import { Button } from '../../../src/components/ui/Button'
import { Card } from '../../../src/components/ui/Card'
import type { Certificate } from '../types'

interface CertificateListProps {
  certificates: Certificate[]
  loading: boolean
  onCreate: () => void
  onEdit: (certificate: Certificate) => void
  onDelete: (certificate: Certificate) => void
}

export function CertificateList({
  certificates,
  loading,
  onCreate,
  onEdit,
  onDelete,
}: CertificateListProps) {
  return (
    <section className="mt-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold tracking-tight">Certificados</h2>
          <p className="mt-1 text-sm text-muted">
            {certificates.length}{' '}
            {certificates.length === 1 ? 'certificado cadastrado' : 'certificados cadastrados'}
          </p>
        </div>
        <Button type="button" onClick={onCreate}>
          Novo certificado
        </Button>
      </div>

      {loading ? (
        <p className="mt-8 text-sm text-muted">Carregando certificados...</p>
      ) : certificates.length === 0 ? (
        <Card className="mt-5 p-8 text-center text-sm text-muted">
          Nenhum certificado cadastrado ainda. Use “Novo certificado” para começar.
        </Card>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {certificates.map((certificate) => (
            <Card key={certificate.id} className="flex h-full flex-col p-5">
              <div className="flex items-start gap-3">
                {certificate.image ? (
                  <img
                    src={certificate.image}
                    alt=""
                    loading="lazy"
                    className="h-14 w-14 shrink-0 rounded-lg border border-line object-cover"
                  />
                ) : (
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                )}

                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-semibold leading-snug">{certificate.name}</h3>
                  <p className="mt-0.5 text-xs text-muted">
                    {certificate.issuer}
                    {certificate.date ? ` · ${certificate.date}` : ''}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">{certificate.id}</p>
                  {certificate.descriptionPt && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                      {certificate.descriptionPt}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-auto flex gap-2 pt-5">
                <Button
                  type="button"
                  variant="outline"
                  className="h-9 px-3 text-xs"
                  onClick={() => onEdit(certificate)}
                >
                  Editar
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="h-9 px-3 text-xs text-red-300 hover:bg-accent/10 hover:text-red-200"
                  onClick={() => onDelete(certificate)}
                >
                  Excluir
                </Button>
                <a
                  href={certificate.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto self-center text-xs font-medium text-muted transition-colors hover:text-accent"
                >
                  Ver credencial
                </a>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}
