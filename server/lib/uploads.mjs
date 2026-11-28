import { createHash } from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { UnsupportedMediaTypeError, ValidationError } from './errors.mjs'
import { slugify } from './validate.mjs'

const ALLOWED_EXTENSIONS = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  avif: 'image/avif',
}

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

function detectImage(buffer) {
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return { ext: 'png', mime: 'image/png' }
  }

  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' }
  }

  if (
    buffer.length >= 12 &&
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp' }
  }

  if (
    buffer.length >= 12 &&
    buffer.toString('ascii', 4, 8) === 'ftyp' &&
    ['avif', 'avis'].includes(buffer.toString('ascii', 8, 12))
  ) {
    return { ext: 'avif', mime: 'image/avif' }
  }

  return null
}

function uploadSubdir(type) {
  if (type === 'project') return 'projects'
  if (type === 'certificate') return 'certificates'
  throw new ValidationError('Tipo de upload inválido')
}

async function findDuplicate(directory, hash) {
  let entries
  try {
    entries = await fs.readdir(directory, { withFileTypes: true })
  } catch {
    return null
  }

  for (const entry of entries) {
    if (!entry.isFile()) continue
    const filePath = path.join(directory, entry.name)
    const content = await fs.readFile(filePath)
    if (createHash('sha256').update(content).digest('hex') === hash) {
      return entry.name
    }
  }

  return null
}

export async function saveUpload({ uploadsDir, type, filename, buffer, declaredType, maxBytes }) {
  const subdir = uploadSubdir(type)

  if (!buffer || buffer.length === 0) {
    throw new ValidationError('O arquivo enviado está vazio')
  }

  if (buffer.length > maxBytes) {
    throw new ValidationError(`A imagem deve ter no máximo ${Math.round(maxBytes / 1024 / 1024)} MB`)
  }

  const safeFilename = String(filename || 'image').split(/[\\/]/).pop() || 'image'
  const extension = path.extname(safeFilename).slice(1).toLowerCase()
  const expectedMime = ALLOWED_EXTENSIONS[extension]

  if (!expectedMime) {
    throw new UnsupportedMediaTypeError('Extensão não permitida. Use PNG, JPG, WEBP ou AVIF.')
  }

  const detected = detectImage(buffer)
  if (!detected) {
    throw new UnsupportedMediaTypeError('O conteúdo do arquivo não é uma imagem suportada')
  }

  if (detected.mime !== expectedMime) {
    throw new UnsupportedMediaTypeError('A extensão do arquivo não corresponde ao conteúdo')
  }

  if (declaredType) {
    const normalizedType = declaredType.split(';')[0].trim().toLowerCase()
    if (normalizedType !== detected.mime) {
      throw new UnsupportedMediaTypeError('O Content-Type não corresponde ao conteúdo do arquivo')
    }
  }

  const directory = path.join(uploadsDir, subdir)
  await fs.mkdir(directory, { recursive: true })

  const hash = createHash('sha256').update(buffer).digest('hex')
  const duplicate = await findDuplicate(directory, hash)
  if (duplicate) {
    return `/uploads/${subdir}/${duplicate}`
  }

  const base = slugify(path.basename(safeFilename, path.extname(safeFilename))).slice(0, 60) || 'image'
  let name = `${base}-${hash.slice(0, 8)}.${detected.ext}`
  let counter = 1

  while (true) {
    const target = path.join(directory, name)
    try {
      await fs.writeFile(target, buffer, { flag: 'wx' })
      return `/uploads/${subdir}/${name}`
    } catch (error) {
      if (error.code !== 'EEXIST') throw error
      const existing = await fs.readFile(target)
      if (createHash('sha256').update(existing).digest('hex') === hash) {
        return `/uploads/${subdir}/${name}`
      }
      counter += 1
      name = `${base}-${hash.slice(0, 8)}-${counter}.${detected.ext}`
    }
  }
}

export function isUploadUrl(value) {
  return typeof value === 'string' && value.startsWith('/uploads/')
}

export async function deleteUploadFile(uploadsDir, url) {
  if (!isUploadUrl(url)) {
    throw new ValidationError('Caminho de upload inválido')
  }

  const relative = url.slice('/uploads/'.length)
  if (!relative || relative.includes('\0')) {
    throw new ValidationError('Caminho de upload inválido')
  }

  const root = path.resolve(uploadsDir)
  const resolved = path.resolve(root, relative)

  if (resolved !== root && !resolved.startsWith(root + path.sep)) {
    throw new ValidationError('Caminho de upload inválido')
  }

  const stat = await fs.stat(resolved).catch(() => null)
  if (!stat || !stat.isFile()) return false

  await fs.unlink(resolved)
  return true
}
