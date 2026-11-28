import { ConflictError, ValidationError } from './errors.mjs'

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const MAX_TITLE = 120
const MAX_DESCRIPTION = 2000
const MAX_URL = 500
const MAX_TECH = 30
const MAX_HIGHLIGHTS = 8
const MAX_ITEM_LENGTH = 160

export function slugify(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
}

function assertObject(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new ValidationError('O corpo da requisição deve ser um objeto JSON')
  }
}

function stringField(input, key, { required = false, max = MAX_TITLE, label = key } = {}) {
  const value = input[key]

  if (value === undefined || value === null) {
    if (required) throw new ValidationError(`${label} é obrigatório`, { field: key })
    return ''
  }

  if (typeof value !== 'string') {
    throw new ValidationError(`${label} deve ser um texto`, { field: key })
  }

  const trimmed = value.trim()
  if (required && !trimmed) throw new ValidationError(`${label} é obrigatório`, { field: key })
  if (trimmed.length > max) {
    throw new ValidationError(`${label} deve ter no máximo ${max} caracteres`, { field: key })
  }

  return trimmed
}

function arrayField(input, key, { maxItems = MAX_HIGHLIGHTS, maxLength = MAX_ITEM_LENGTH, label = key } = {}) {
  const value = input[key]

  if (value === undefined || value === null) return []
  if (!Array.isArray(value)) {
    throw new ValidationError(`${label} deve ser uma lista`, { field: key })
  }

  const items = value
    .map((item) => {
      if (typeof item !== 'string') {
        throw new ValidationError(`${label} deve conter apenas textos`, { field: key })
      }
      const trimmed = item.trim()
      if (trimmed.length > maxLength) {
        throw new ValidationError(`${label} contém um item com mais de ${maxLength} caracteres`, { field: key })
      }
      return trimmed
    })
    .filter(Boolean)

  const unique = [...new Set(items)]
  if (unique.length > maxItems) {
    throw new ValidationError(`${label} deve ter no máximo ${maxItems} itens`, { field: key })
  }

  return unique
}

function assertLink(value, field, { required = false, allowHash = false } = {}) {
  if (!value) {
    if (required) throw new ValidationError(`${field} é obrigatório`, { field })
    return ''
  }

  if (allowHash && value === '#') return value

  let url
  try {
    url = new URL(value)
  } catch {
    throw new ValidationError(`${field} deve ser uma URL válida`, { field })
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new ValidationError(`${field} deve usar http:// ou https://`, { field })
  }

  return value
}

function assertImagePath(value, field, subdir) {
  if (!value) return ''

  const pattern = new RegExp(`^/uploads/${subdir}/[A-Za-z0-9][A-Za-z0-9._-]*$`)
  if (!pattern.test(value) || value.includes('..')) {
    throw new ValidationError(`${field} deve apontar para /uploads/${subdir}/`, { field })
  }

  return value
}

function assertId(value, label = 'ID') {
  if (!ID_PATTERN.test(value) || value.length < 2) {
    throw new ValidationError(
      `${label} deve conter apenas letras minúsculas, números e hífens (mínimo 2 caracteres)`,
      { field: 'id' },
    )
  }
  return value
}

export function normalizeProject(input, { currentId, existingIds = [] } = {}) {
  assertObject(input)

  const titlePt = stringField(input, 'titlePt', { required: true, label: 'Título (PT)' })
  const titleEn = stringField(input, 'titleEn', { label: 'Título (EN)' }) || titlePt
  const descriptionPt = stringField(input, 'descriptionPt', {
    required: true,
    max: MAX_DESCRIPTION,
    label: 'Descrição (PT)',
  })
  const descriptionEn = stringField(input, 'descriptionEn', {
    max: MAX_DESCRIPTION,
    label: 'Descrição (EN)',
  }) || descriptionPt
  const highlightsPt = arrayField(input, 'highlightsPt', { label: 'Destaques (PT)' })
  const highlightsEn = arrayField(input, 'highlightsEn', { label: 'Destaques (EN)' })
  const tech = arrayField(input, 'tech', { maxItems: MAX_TECH, maxLength: 40, label: 'Tecnologias' })
  const repo = assertLink(stringField(input, 'repo', { max: MAX_URL, label: 'Repositório' }), 'Repositório', {
    allowHash: true,
  })
  const demo = assertLink(stringField(input, 'demo', { max: MAX_URL, label: 'Demo' }), 'Demo', {
    allowHash: true,
  })
  const image = assertImagePath(stringField(input, 'image', { max: MAX_URL, label: 'Imagem' }), 'Imagem', 'projects')

  const rawId = currentId ?? stringField(input, 'id', { max: 64, label: 'ID' }) ?? ''
  const id = assertId(currentId ?? (rawId ? slugify(rawId) : slugify(titlePt)))

  if (!currentId && existingIds.includes(id)) {
    throw new ConflictError('Já existe um projeto com esse ID')
  }

  return {
    id,
    titlePt,
    titleEn,
    descriptionPt,
    descriptionEn,
    highlightsPt,
    highlightsEn: highlightsEn.length > 0 ? highlightsEn : highlightsPt,
    tech,
    repo,
    demo,
    image,
  }
}

export function normalizeCertificate(input, { currentId, existingIds = [] } = {}) {
  assertObject(input)

  const name = stringField(input, 'name', { required: true, label: 'Nome' })
  const issuer = stringField(input, 'issuer', { required: true, label: 'Instituição' })
  const url = assertLink(stringField(input, 'url', { required: true, max: MAX_URL, label: 'URL' }), 'URL', {
    required: true,
  })
  const date = stringField(input, 'date', { max: 40, label: 'Data' })
  const image = assertImagePath(
    stringField(input, 'image', { max: MAX_URL, label: 'Imagem' }),
    'Imagem',
    'certificates',
  )
  const descriptionPt = stringField(input, 'descriptionPt', {
    max: MAX_DESCRIPTION,
    label: 'Descrição (PT)',
  })
  const descriptionEn = stringField(input, 'descriptionEn', {
    max: MAX_DESCRIPTION,
    label: 'Descrição (EN)',
  }) || descriptionPt

  const rawId = currentId ?? stringField(input, 'id', { max: 64, label: 'ID' }) ?? ''
  const id = assertId(currentId ?? (rawId ? slugify(rawId) : slugify(name)))

  if (!currentId && existingIds.includes(id)) {
    throw new ConflictError('Já existe um certificado com esse ID')
  }

  return { id, name, issuer, url, date, image, descriptionPt, descriptionEn }
}
