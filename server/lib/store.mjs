import fs from 'node:fs/promises'
import path from 'node:path'
import { ConflictError, NotFoundError } from './errors.mjs'
import { deleteUploadFile, isUploadUrl } from './uploads.mjs'

const FILES = {
  profile: 'profile.json',
  pt: 'content.pt.json',
  en: 'content.en.json',
}

export function createStore({ dataDir, uploadsDir }) {
  let queue = Promise.resolve()

  const dataPath = (name) => path.join(dataDir, name)

  function serial(task) {
    const run = queue.then(task, task)
    queue = run.then(
      () => undefined,
      () => undefined,
    )
    return run
  }

  async function readJson(name) {
    let raw
    try {
      raw = await fs.readFile(dataPath(name), 'utf8')
    } catch (error) {
      if (error.code === 'ENOENT') {
        throw new Error(`Arquivo de dados não encontrado: ${name}`)
      }
      throw error
    }

    try {
      return JSON.parse(raw)
    } catch {
      throw new Error(`JSON inválido em ${name}`)
    }
  }

  async function readAll() {
    const [profile, pt, en] = await Promise.all([
      readJson(FILES.profile),
      readJson(FILES.pt),
      readJson(FILES.en),
    ])
    return { profile, pt, en }
  }

  async function writeAll(data) {
    const entries = [
      [FILES.profile, data.profile],
      [FILES.pt, data.pt],
      [FILES.en, data.en],
    ]
    const staged = []

    for (const [name, value] of entries) {
      const target = dataPath(name)
      const temp = `${target}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2)}.tmp`
      await fs.writeFile(temp, `${JSON.stringify(value, null, 2)}\n`, 'utf8')
      staged.push([temp, target])
    }

    for (const [temp, target] of staged) {
      await fs.rename(temp, target)
    }
  }

  function projectMeta(project) {
    const meta = {
      id: project.id,
      tech: project.tech,
      repo: project.repo || '#',
    }
    if (project.demo) meta.demo = project.demo
    if (project.image) meta.image = project.image
    return meta
  }

  function projectCopy(project, lang) {
    return {
      title: lang === 'pt' ? project.titlePt : project.titleEn,
      description: lang === 'pt' ? project.descriptionPt : project.descriptionEn,
      highlights: lang === 'pt' ? project.highlightsPt : project.highlightsEn,
    }
  }

  function projectToApi(meta, pt, en) {
    const ptCopy = pt.projects.items?.[meta.id] ?? { title: '', description: '', highlights: [] }
    const enCopy = en.projects.items?.[meta.id] ?? { title: '', description: '', highlights: [] }

    return {
      id: meta.id,
      tech: meta.tech ?? [],
      repo: meta.repo ?? '',
      demo: meta.demo ?? '',
      image: meta.image ?? '',
      titlePt: ptCopy.title ?? '',
      titleEn: enCopy.title ?? '',
      descriptionPt: ptCopy.description ?? '',
      descriptionEn: enCopy.description ?? '',
      highlightsPt: ptCopy.highlights ?? [],
      highlightsEn: enCopy.highlights ?? [],
    }
  }

  function certificateToApi(ptCert, enCert) {
    const base = ptCert ?? enCert
    return {
      id: base.id,
      name: base.name,
      issuer: base.issuer,
      url: base.url,
      date: base.date ?? '',
      image: base.image ?? '',
      descriptionPt: ptCert?.description ?? '',
      descriptionEn: enCert?.description ?? '',
    }
  }

  function certificateRecord(certificate, lang) {
    const record = {
      id: certificate.id,
      name: certificate.name,
      issuer: certificate.issuer,
      url: certificate.url,
    }
    if (certificate.date) record.date = certificate.date
    if (certificate.image) record.image = certificate.image
    const description = lang === 'pt' ? certificate.descriptionPt : certificate.descriptionEn
    if (description) record.description = description
    return record
  }

  function upsertCertificate(list, record) {
    const index = list.findIndex((item) => item.id === record.id)
    if (index >= 0) {
      list[index] = record
    } else {
      list.push(record)
    }
  }

  function allCertificates(data) {
    return [
      ...(data.pt.education.certifications ?? []),
      ...(data.en.education.certifications ?? []),
    ]
  }

  function collectImages(data) {
    const images = new Set()
    for (const project of data.profile.projects ?? []) {
      if (isUploadUrl(project.image)) images.add(project.image)
    }
    for (const certificate of allCertificates(data)) {
      if (isUploadUrl(certificate.image)) images.add(certificate.image)
    }
    return images
  }

  async function cleanupImage(data, url) {
    if (!isUploadUrl(url) || collectImages(data).has(url)) return
    try {
      await deleteUploadFile(uploadsDir, url)
    } catch (error) {
      console.warn(`Não foi possível remover o upload ${url}:`, error.message)
    }
  }

  async function listProjects() {
    return serial(async () => {
      const data = await readAll()
      return data.profile.projects.map((project) => projectToApi(project, data.pt, data.en))
    })
  }

  async function createProject(project) {
    return serial(async () => {
      const data = await readAll()
      if (data.profile.projects.some((item) => item.id === project.id)) {
        throw new ConflictError('Já existe um projeto com esse ID')
      }

      const meta = projectMeta(project)
      data.profile.projects.push(meta)
      data.pt.projects.items[project.id] = projectCopy(project, 'pt')
      data.en.projects.items[project.id] = projectCopy(project, 'en')

      await writeAll(data)
      return projectToApi(meta, data.pt, data.en)
    })
  }

  async function updateProject(id, project) {
    return serial(async () => {
      const data = await readAll()
      const index = data.profile.projects.findIndex((item) => item.id === id)
      if (index < 0) throw new NotFoundError('Projeto não encontrado')

      const previous = data.profile.projects[index]
      const meta = projectMeta({ ...project, id })
      data.profile.projects[index] = meta
      data.pt.projects.items[id] = projectCopy(project, 'pt')
      data.en.projects.items[id] = projectCopy(project, 'en')

      await writeAll(data)
      await cleanupImage(data, previous.image)
      return projectToApi(meta, data.pt, data.en)
    })
  }

  async function deleteProject(id) {
    return serial(async () => {
      const data = await readAll()
      const index = data.profile.projects.findIndex((item) => item.id === id)
      if (index < 0) throw new NotFoundError('Projeto não encontrado')

      const [previous] = data.profile.projects.splice(index, 1)
      delete data.pt.projects.items[id]
      delete data.en.projects.items[id]

      await writeAll(data)
      await cleanupImage(data, previous.image)
    })
  }

  async function listCertificates() {
    return serial(async () => {
      const data = await readAll()
      const ptCertificates = data.pt.education.certifications ?? []
      const enCertificates = data.en.education.certifications ?? []
      const enById = new Map(enCertificates.map((certificate) => [certificate.id, certificate]))
      const seen = new Set()
      const result = []

      for (const certificate of ptCertificates) {
        seen.add(certificate.id)
        result.push(certificateToApi(certificate, enById.get(certificate.id)))
      }

      for (const certificate of enCertificates) {
        if (!seen.has(certificate.id)) {
          result.push(certificateToApi(undefined, certificate))
        }
      }

      return result
    })
  }

  async function createCertificate(certificate) {
    return serial(async () => {
      const data = await readAll()
      const exists = allCertificates(data).some((item) => item.id === certificate.id)
      if (exists) throw new ConflictError('Já existe um certificado com esse ID')

      const ptRecord = certificateRecord(certificate, 'pt')
      const enRecord = certificateRecord(certificate, 'en')
      data.pt.education.certifications.push(ptRecord)
      data.en.education.certifications.push(enRecord)

      await writeAll(data)
      return certificateToApi(ptRecord, enRecord)
    })
  }

  async function updateCertificate(id, certificate) {
    return serial(async () => {
      const data = await readAll()
      const previous = allCertificates(data).find((item) => item.id === id)
      if (!previous) throw new NotFoundError('Certificado não encontrado')

      const ptRecord = certificateRecord({ ...certificate, id }, 'pt')
      const enRecord = certificateRecord({ ...certificate, id }, 'en')
      upsertCertificate(data.pt.education.certifications, ptRecord)
      upsertCertificate(data.en.education.certifications, enRecord)

      await writeAll(data)
      await cleanupImage(data, previous.image)
      return certificateToApi(ptRecord, enRecord)
    })
  }

  async function deleteCertificate(id) {
    return serial(async () => {
      const data = await readAll()
      const previous = allCertificates(data).find((item) => item.id === id)
      if (!previous) throw new NotFoundError('Certificado não encontrado')

      data.pt.education.certifications = data.pt.education.certifications.filter((item) => item.id !== id)
      data.en.education.certifications = data.en.education.certifications.filter((item) => item.id !== id)

      await writeAll(data)
      await cleanupImage(data, previous.image)
    })
  }

  async function deleteUpload(url) {
    return serial(async () => {
      const data = await readAll()
      if (collectImages(data).has(url)) {
        throw new ConflictError('A imagem está em uso por um projeto ou certificado')
      }
      await deleteUploadFile(uploadsDir, url)
    })
  }

  return {
    listProjects,
    createProject,
    updateProject,
    deleteProject,
    listCertificates,
    createCertificate,
    updateCertificate,
    deleteCertificate,
    deleteUpload,
  }
}
