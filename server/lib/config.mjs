import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))

export const PROJECT_ROOT = path.resolve(here, '../..')
export const DATA_DIR = process.env.ADMIN_DATA_DIR
  ? path.resolve(process.env.ADMIN_DATA_DIR)
  : path.join(PROJECT_ROOT, 'src/data')
export const UPLOADS_DIR = process.env.ADMIN_UPLOADS_DIR
  ? path.resolve(process.env.ADMIN_UPLOADS_DIR)
  : path.join(PROJECT_ROOT, 'public/uploads')

export const HOST = '127.0.0.1'
export const PORT = Number(process.env.ADMIN_PORT ?? 3001)

export const ADMIN_ORIGINS = (
  process.env.ADMIN_ORIGINS ?? 'http://127.0.0.1:5174,http://localhost:5174'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

export const MAX_JSON_BYTES = 1024 * 1024
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024
