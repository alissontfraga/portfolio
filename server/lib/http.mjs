import { PayloadTooLargeError, ValidationError } from './errors.mjs'

export function setCommonHeaders(res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'no-referrer')
}

export function sendJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  })
  res.end(body)
}

export function sendEmpty(res, status = 204) {
  res.writeHead(status)
  res.end()
}

export async function readBody(req, limit) {
  const declared = Number(req.headers['content-length'])
  if (Number.isFinite(declared) && declared > limit) {
    throw new PayloadTooLargeError()
  }

  const chunks = []
  let total = 0

  for await (const chunk of req) {
    total += chunk.length
    if (total > limit) {
      throw new PayloadTooLargeError()
    }
    chunks.push(chunk)
  }

  return Buffer.concat(chunks)
}

export async function readJson(req, limit) {
  const buffer = await readBody(req, limit)
  if (buffer.length === 0) {
    throw new ValidationError('O corpo da requisição está vazio')
  }

  try {
    return JSON.parse(buffer.toString('utf8'))
  } catch {
    throw new ValidationError('JSON inválido')
  }
}
