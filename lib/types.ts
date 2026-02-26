export interface GeneratedPage {
  name: string
  description: string
  html: string
}

export interface ProjectFile {
  path: string
  content: string
  type: "tsx" | "css" | "json" | "ts"
}

export interface Generation {
  id: string
  userId: string
  prompt: string
  pages: GeneratedPage[]
  projectFiles: ProjectFile[]
  createdAt: string
  status: "pending" | "generating" | "complete" | "error"
}

export interface GenerateRequest {
  prompt: string
}

export interface GenerateResponse {
  id: string
  pages: GeneratedPage[]
  projectFiles: ProjectFile[]
}
