import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  ADMIN_ORIGINS,
  DATA_DIR,
  HOST,
  MAX_JSON_BYTES,
  MAX_UPLOAD_BYTES,
  PORT,
  UPLOADS_DIR,
} from './lib/config.mjs'
import { createRequestHandler } from './lib/router.mjs'
import { createStore } from './lib/store.mjs'

export function createAdminServer({
  dataDir = DATA_DIR,
  uploadsDir = UPLOADS_DIR,
  allowedOrigins = ADMIN_ORIGINS,
  maxJsonBytes = MAX_JSON_BYTES,
  maxUploadBytes = MAX_UPLOAD_BYTES,
} = {}) {
  const store = createStore({ dataDir, uploadsDir })
  const handler = createRequestHandler({
    store,
    uploadsDir,
    allowedOrigins,
    maxJsonBytes,
    maxUploadBytes,
  })

  return http.createServer(handler)
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (isMain) {
  if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    console.error(`Porta administrativa inválida: ${process.env.ADMIN_PORT}`)
    process.exit(1)
  }

  const server = createAdminServer()

  server.on('error', (error) => {
    console.error('Não foi possível iniciar a API administrativa:', error.message)
    process.exitCode = 1
  })

  server.listen(PORT, HOST, () => {
    console.log(`API administrativa em http://${HOST}:${PORT}`)
    console.log(`Dados: ${DATA_DIR}`)
    console.log(`Uploads: ${UPLOADS_DIR}`)
  })

  const shutdown = () => {
    server.close(() => process.exit(0))
  }

  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}
