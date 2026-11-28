import { HttpError, UnsupportedMediaTypeError, ValidationError } from './errors.mjs'
import { readBody, readJson, sendEmpty, sendJson, setCommonHeaders } from './http.mjs'
import { saveUpload } from './uploads.mjs'
import { normalizeCertificate, normalizeProject } from './validate.mjs'

function methodNotAllowed(res, allowed) {
  res.setHeader('Allow', allowed.join(', '))
  throw new HttpError(405, 'Método não permitido')
}

function assertTrustedRequest(req, allowedOrigins) {
  const origin = req.headers.origin

  if (origin) {
    if (!allowedOrigins.includes(origin)) {
      throw new HttpError(403, 'Origem não autorizada')
    }
    return
  }

  if (req.headers['x-admin-request'] !== '1') {
    throw new HttpError(403, 'Requisição não autorizada')
  }
}

function assertJsonContentType(req) {
  const type = String(req.headers['content-type'] ?? '')
    .split(';')[0]
    .trim()
    .toLowerCase()

  if (type !== 'application/json') {
    throw new UnsupportedMediaTypeError('Use Content-Type: application/json')
  }
}

function handleError(res, error) {
  if (res.headersSent) {
    res.end()
    return
  }

  if (error instanceof HttpError) {
    sendJson(res, error.status, {
      error: error.message,
      ...(error.details ? { details: error.details } : {}),
    })
    return
  }

  console.error(error)
  sendJson(res, 500, { error: 'Erro interno do servidor' })
}

export function createRequestHandler({
  store,
  uploadsDir,
  allowedOrigins,
  maxJsonBytes,
  maxUploadBytes,
}) {
  async function handle(req, res) {
    setCommonHeaders(res)

    const url = new URL(req.url ?? '/', 'http://127.0.0.1')
    const parts = url.pathname.split('/').filter(Boolean)
    const method = req.method ?? 'GET'

    if (parts[0] !== 'api') {
      sendJson(res, 404, { error: 'Rota não encontrada' })
      return
    }

    if (method !== 'GET' && method !== 'HEAD') {
      assertTrustedRequest(req, allowedOrigins)
    }

    if (parts.length === 2 && parts[1] === 'health') {
      if (method !== 'GET') methodNotAllowed(res, ['GET'])
      sendJson(res, 200, { ok: true })
      return
    }

    if (parts[1] === 'projects') {
      if (parts.length === 2) {
        if (method === 'GET') {
          sendJson(res, 200, { projects: await store.listProjects() })
          return
        }

        if (method === 'POST') {
          assertJsonContentType(req)
          const input = await readJson(req, maxJsonBytes)
          const project = normalizeProject(input)
          const created = await store.createProject(project)
          sendJson(res, 201, { project: created })
          return
        }

        methodNotAllowed(res, ['GET', 'POST'])
      }

      if (parts.length === 3) {
        const id = decodeURIComponent(parts[2])

        if (method === 'PUT') {
          assertJsonContentType(req)
          const input = await readJson(req, maxJsonBytes)
          const project = normalizeProject(input, { currentId: id })
          const updated = await store.updateProject(id, project)
          sendJson(res, 200, { project: updated })
          return
        }

        if (method === 'DELETE') {
          await store.deleteProject(id)
          sendEmpty(res, 204)
          return
        }

        methodNotAllowed(res, ['PUT', 'DELETE'])
      }
    }

    if (parts[1] === 'certificates') {
      if (parts.length === 2) {
        if (method === 'GET') {
          sendJson(res, 200, { certificates: await store.listCertificates() })
          return
        }

        if (method === 'POST') {
          assertJsonContentType(req)
          const input = await readJson(req, maxJsonBytes)
          const certificate = normalizeCertificate(input)
          const created = await store.createCertificate(certificate)
          sendJson(res, 201, { certificate: created })
          return
        }

        methodNotAllowed(res, ['GET', 'POST'])
      }

      if (parts.length === 3) {
        const id = decodeURIComponent(parts[2])

        if (method === 'PUT') {
          assertJsonContentType(req)
          const input = await readJson(req, maxJsonBytes)
          const certificate = normalizeCertificate(input, { currentId: id })
          const updated = await store.updateCertificate(id, certificate)
          sendJson(res, 200, { certificate: updated })
          return
        }

        if (method === 'DELETE') {
          await store.deleteCertificate(id)
          sendEmpty(res, 204)
          return
        }

        methodNotAllowed(res, ['PUT', 'DELETE'])
      }
    }

    if (parts.length === 2 && parts[1] === 'uploads') {
      if (method === 'POST') {
        const type = url.searchParams.get('type')
        if (type !== 'project' && type !== 'certificate') {
          throw new ValidationError('O parâmetro type deve ser project ou certificate')
        }

        const filenameHeader = req.headers['x-filename']
        if (typeof filenameHeader !== 'string' || !filenameHeader) {
          throw new ValidationError('Informe o nome do arquivo no cabeçalho X-Filename')
        }

        let filename
        try {
          filename = decodeURIComponent(filenameHeader)
        } catch {
          throw new ValidationError('Nome de arquivo inválido')
        }

        const buffer = await readBody(req, maxUploadBytes)
        const publicUrl = await saveUpload({
          uploadsDir,
          type,
          filename,
          buffer,
          declaredType: req.headers['content-type'],
          maxBytes: maxUploadBytes,
        })

        sendJson(res, 201, { url: publicUrl })
        return
      }

      if (method === 'DELETE') {
        const path = url.searchParams.get('path')
        if (!path) throw new ValidationError('Informe o caminho da imagem')
        await store.deleteUpload(path)
        sendEmpty(res, 204)
        return
      }

      methodNotAllowed(res, ['POST', 'DELETE'])
    }

    sendJson(res, 404, { error: 'Rota não encontrada' })
  }

  return (req, res) => {
    handle(req, res).catch((error) => handleError(res, error))
  }
}
