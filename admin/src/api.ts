import type { Certificate, Project, UploadType } from './types'

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function readError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: string }
    if (typeof data.error === 'string' && data.error) return data.error
  } catch {
    /* resposta sem JSON */
  }

  return `Erro ${response.status}`
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: {
      'X-Admin-Request': '1',
      ...init.headers,
    },
  })

  if (!response.ok) {
    throw new ApiError(await readError(response), response.status)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}

export async function listProjects(): Promise<Project[]> {
  const data = await request<{ projects: Project[] }>('/api/projects')
  return data.projects
}

export async function createProject(project: Omit<Project, 'id'> & { id: string }): Promise<Project> {
  const data = await request<{ project: Project }>('/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(project),
  })
  return data.project
}

export async function updateProject(id: string, project: Omit<Project, 'id'> & { id: string }): Promise<Project> {
  const data = await request<{ project: Project }>(`/api/projects/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(project),
  })
  return data.project
}

export async function deleteProject(id: string): Promise<void> {
  await request<void>(`/api/projects/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export async function listCertificates(): Promise<Certificate[]> {
  const data = await request<{ certificates: Certificate[] }>('/api/certificates')
  return data.certificates
}

export async function createCertificate(
  certificate: Omit<Certificate, 'id'> & { id: string },
): Promise<Certificate> {
  const data = await request<{ certificate: Certificate }>('/api/certificates', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(certificate),
  })
  return data.certificate
}

export async function updateCertificate(
  id: string,
  certificate: Omit<Certificate, 'id'> & { id: string },
): Promise<Certificate> {
  const data = await request<{ certificate: Certificate }>(`/api/certificates/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(certificate),
  })
  return data.certificate
}

export async function deleteCertificate(id: string): Promise<void> {
  await request<void>(`/api/certificates/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export async function uploadImage(type: UploadType, file: File): Promise<string> {
  const response = await fetch(`/api/uploads?type=${type}`, {
    method: 'POST',
    headers: {
      'X-Admin-Request': '1',
      'Content-Type': file.type,
      'X-Filename': encodeURIComponent(file.name),
    },
    body: file,
  })

  if (!response.ok) {
    throw new ApiError(await readError(response), response.status)
  }

  const data = (await response.json()) as { url: string }
  return data.url
}

export async function deleteUpload(path: string): Promise<void> {
  await request<void>(`/api/uploads?path=${encodeURIComponent(path)}`, { method: 'DELETE' })
}
