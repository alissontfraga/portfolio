export interface Project {
  id: string
  tech: string[]
  repo: string
  demo: string
  image: string
  titlePt: string
  titleEn: string
  descriptionPt: string
  descriptionEn: string
  highlightsPt: string[]
  highlightsEn: string[]
}

export interface Certificate {
  id: string
  name: string
  issuer: string
  url: string
  date: string
  image: string
  descriptionPt: string
  descriptionEn: string
}

export type UploadType = 'project' | 'certificate'
export type Tab = 'projects' | 'certificates'
export type Language = 'pt' | 'en'

export interface ToastMessage {
  id: number
  type: 'success' | 'error'
  message: string
}
