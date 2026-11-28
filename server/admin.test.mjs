import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { createAdminServer } from './admin.mjs'
import { PROJECT_ROOT } from './lib/config.mjs'
import { createStore } from './lib/store.mjs'
import { deleteUploadFile, saveUpload } from './lib/uploads.mjs'
import { normalizeCertificate, normalizeProject } from './lib/validate.mjs'

const DATA_FILES = ['profile.json', 'content.pt.json', 'content.en.json']
const PNG = Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d49444154789c6360000002000154a24f6d0000000049454e44ae426082',
  'hex',
)

async function withFixture(run) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'portfolio-admin-'))
  const dataDir = path.join(root, 'data')
  const uploadsDir = path.join(root, 'uploads')

  try {
    await fs.mkdir(dataDir, { recursive: true })
    await fs.mkdir(path.join(uploadsDir, 'projects'), { recursive: true })
    await fs.mkdir(path.join(uploadsDir, 'certificates'), { recursive: true })

    for (const file of DATA_FILES) {
      await fs.copyFile(path.join(PROJECT_ROOT, 'src/data', file), path.join(dataDir, file))
    }

    const store = createStore({ dataDir, uploadsDir })
    return await run({ root, dataDir, uploadsDir, store })
  } finally {
    await fs.rm(root, { recursive: true, force: true })
  }
}

async function readJson(dataDir, file) {
  return JSON.parse(await fs.readFile(path.join(dataDir, file), 'utf8'))
}

test('lists the existing projects and certificates', async () => {
  await withFixture(async ({ store }) => {
    const projects = await store.listProjects()
    const certificates = await store.listCertificates()

    assert.equal(projects.length, 3)
    assert.equal(projects[0].id, 'expenses')
    assert.equal(projects[0].titlePt, 'Controle de Gastos Residenciais')

    assert.equal(certificates.length, 3)
    assert.equal(certificates[0].id, 'cs50x')
    assert.equal(certificates[0].issuer, 'Harvard University')
  })
})

test('creates, updates and deletes a project in both languages', async () => {
  await withFixture(async ({ store, dataDir }) => {
    const input = normalizeProject({
      titlePt: 'Projeto Teste',
      titleEn: 'Test Project',
      descriptionPt: 'Descrição em português.',
      descriptionEn: 'Description in English.',
      highlightsPt: ['Primeiro destaque'],
      highlightsEn: ['First highlight'],
      tech: ['React', 'Node.js'],
      repo: 'https://github.com/example/project',
      demo: '',
      image: '',
    })

    const created = await store.createProject(input)
    assert.equal(created.id, 'projeto-teste')

    let profile = await readJson(dataDir, 'profile.json')
    let pt = await readJson(dataDir, 'content.pt.json')
    let en = await readJson(dataDir, 'content.en.json')

    assert.equal(profile.projects.at(-1).id, 'projeto-teste')
    assert.equal(pt.projects.items['projeto-teste'].title, 'Projeto Teste')
    assert.equal(en.projects.items['projeto-teste'].title, 'Test Project')

    const updated = await store.updateProject(created.id, {
      ...input,
      titlePt: 'Projeto Atualizado',
      descriptionPt: 'Nova descrição.',
    })
    assert.equal(updated.titlePt, 'Projeto Atualizado')

    profile = await readJson(dataDir, 'profile.json')
    pt = await readJson(dataDir, 'content.pt.json')
    assert.equal(profile.projects.at(-1).id, 'projeto-teste')
    assert.equal(pt.projects.items['projeto-teste'].title, 'Projeto Atualizado')

    await store.deleteProject(created.id)

    profile = await readJson(dataDir, 'profile.json')
    pt = await readJson(dataDir, 'content.pt.json')
    en = await readJson(dataDir, 'content.en.json')

    assert.equal(profile.projects.some((project) => project.id === 'projeto-teste'), false)
    assert.equal(pt.projects.items['projeto-teste'], undefined)
    assert.equal(en.projects.items['projeto-teste'], undefined)
  })
})

test('creates, updates and deletes a certificate in both languages', async () => {
  await withFixture(async ({ store, dataDir }) => {
    const input = normalizeCertificate({
      name: 'Certificado Teste',
      issuer: 'Instituição Teste',
      url: 'https://example.com/certificado',
      date: '2026',
      descriptionPt: 'Descrição do certificado.',
      descriptionEn: 'Certificate description.',
    })

    const created = await store.createCertificate(input)
    assert.equal(created.id, 'certificado-teste')

    let pt = await readJson(dataDir, 'content.pt.json')
    let en = await readJson(dataDir, 'content.en.json')
    assert.equal(pt.education.certifications.at(-1).id, 'certificado-teste')
    assert.equal(en.education.certifications.at(-1).id, 'certificado-teste')

    await store.updateCertificate(created.id, {
      ...input,
      name: 'Certificado Atualizado',
      descriptionPt: 'Nova descrição.',
    })

    pt = await readJson(dataDir, 'content.pt.json')
    en = await readJson(dataDir, 'content.en.json')
    assert.equal(pt.education.certifications.at(-1).name, 'Certificado Atualizado')
    assert.equal(en.education.certifications.at(-1).name, 'Certificado Atualizado')

    await store.deleteCertificate(created.id)

    pt = await readJson(dataDir, 'content.pt.json')
    en = await readJson(dataDir, 'content.en.json')
    assert.equal(pt.education.certifications.some((item) => item.id === 'certificado-teste'), false)
    assert.equal(en.education.certifications.some((item) => item.id === 'certificado-teste'), false)
  })
})

test('stores uploads once and rejects invalid files and traversal', async () => {
  await withFixture(async ({ uploadsDir }) => {
    const options = {
      uploadsDir,
      type: 'project',
      filename: 'capa.png',
      buffer: PNG,
      declaredType: 'image/png',
      maxBytes: 5 * 1024 * 1024,
    }

    const first = await saveUpload(options)
    const second = await saveUpload(options)

    assert.equal(first, second)
    assert.match(first, /^\/uploads\/projects\/capa-[a-f0-9]{8}\.png$/)
    assert.equal((await fs.readdir(path.join(uploadsDir, 'projects'))).length, 1)

    await assert.rejects(
      saveUpload({ ...options, filename: 'capa.gif', declaredType: 'image/gif' }),
      /Extensão não permitida/,
    )

    await assert.rejects(
      saveUpload({ ...options, buffer: Buffer.from('not an image') }),
      /não é uma imagem suportada/,
    )

    await assert.rejects(deleteUploadFile(uploadsDir, '/uploads/../../etc/passwd'), /Caminho de upload inválido/)
  })
})

test('enforces origin checks and exposes CRUD over HTTP', async () => {
  await withFixture(async ({ dataDir, uploadsDir }) => {
    const server = createAdminServer({
      dataDir,
      uploadsDir,
      allowedOrigins: ['http://127.0.0.1:5174'],
    })

    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
    const { port } = server.address()
    const base = `http://127.0.0.1:${port}`

    try {
      const health = await fetch(`${base}/api/health`)
      assert.equal(health.status, 200)

      const body = {
        titlePt: 'Projeto HTTP',
        titleEn: 'HTTP Project',
        descriptionPt: 'Descrição.',
        descriptionEn: 'Description.',
        highlightsPt: ['Destaque'],
        highlightsEn: ['Highlight'],
        tech: ['React'],
        repo: '#',
        demo: '',
        image: '',
      }

      const withoutOrigin = await fetch(`${base}/api/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      assert.equal(withoutOrigin.status, 403)

      const badOrigin = await fetch(`${base}/api/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: 'http://evil.example' },
        body: JSON.stringify(body),
      })
      assert.equal(badOrigin.status, 403)

      const createdResponse = await fetch(`${base}/api/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: 'http://127.0.0.1:5174' },
        body: JSON.stringify(body),
      })
      assert.equal(createdResponse.status, 201)
      const created = await createdResponse.json()
      assert.equal(created.project.id, 'projeto-http')

      const updatedResponse = await fetch(`${base}/api/projects/projeto-http`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Request': '1' },
        body: JSON.stringify({ ...body, titlePt: 'Projeto HTTP Atualizado' }),
      })
      assert.equal(updatedResponse.status, 200)

      const uploadResponse = await fetch(`${base}/api/uploads?type=project`, {
        method: 'POST',
        headers: {
          'Content-Type': 'image/png',
          'X-Filename': encodeURIComponent('capa.png'),
          'X-Admin-Request': '1',
        },
        body: PNG,
      })
      assert.equal(uploadResponse.status, 201)
      const upload = await uploadResponse.json()
      assert.match(upload.url, /^\/uploads\/projects\//)

      const traversal = await fetch(
        `${base}/api/uploads?path=${encodeURIComponent('/uploads/../../etc/passwd')}`,
        { method: 'DELETE', headers: { 'X-Admin-Request': '1' } },
      )
      assert.equal(traversal.status, 400)

      const deleteResponse = await fetch(`${base}/api/projects/projeto-http`, {
        method: 'DELETE',
        headers: { 'X-Admin-Request': '1' },
      })
      assert.equal(deleteResponse.status, 204)
    } finally {
      await new Promise((resolve) => server.close(resolve))
    }
  })
})
