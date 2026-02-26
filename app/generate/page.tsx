"use client"

import { useState, useEffect, useCallback } from "react"
import { useSearchParams } from "next/navigation"
import { useUser } from "@clerk/nextjs"
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable"
import { Header } from "@/components/header"
import { FileTree } from "@/components/file-tree"
import { CodeViewer } from "@/components/code-viewer"
import { PreviewPanel } from "@/components/preview-panel"
import { Button } from "@/components/ui/button"
import { RefreshCw, Code2, Eye, Sparkles, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { GeneratedPage, ProjectFile } from "@/lib/types"

const DEFAULT_PROJECT_FILES: ProjectFile[] = [
  {
    path: "app/layout.tsx",
    content: `import type { Metadata } from 'next'\nimport { Inter } from 'next/font/google'\nimport './globals.css'\n\nconst inter = Inter({ subsets: ['latin'] })\n\nexport const metadata: Metadata = {\n  title: 'Generated App',\n  description: 'AI-generated landing page',\n}\n\nexport default function RootLayout({\n  children,\n}: {\n  children: React.ReactNode\n}) {\n  return (\n    <html lang="en">\n      <body className={inter.className}>{children}</body>\n    </html>\n  )\n}`,
    type: "tsx",
  },
  {
    path: "app/page.tsx",
    content: `// Main page component\nexport default function Home() {\n  return (\n    <main>\n      {/* Landing page content */}\n    </main>\n  )\n}`,
    type: "tsx",
  },
  {
    path: "app/globals.css",
    content: `@tailwind base;\n@tailwind components;\n@tailwind utilities;`,
    type: "css",
  },
  {
    path: "package.json",
    content: `{\n  "name": "generated-app",\n  "version": "0.1.0",\n  "private": true,\n  "scripts": {\n    "dev": "next dev",\n    "build": "next build",\n    "start": "next start"\n  },\n  "dependencies": {\n    "next": "14.0.0",\n    "react": "18.2.0",\n    "react-dom": "18.2.0"\n  }\n}`,
    type: "json",
  },
  {
    path: "tailwind.config.ts",
    content: `import type { Config } from 'tailwindcss'\n\nconst config: Config = {\n  content: [\n    './app/**/*.{js,ts,jsx,tsx}',\n    './components/**/*.{js,ts,jsx,tsx}',\n  ],\n  theme: { extend: {} },\n  plugins: [],\n}\nexport default config`,
    type: "ts",
  },
]

export default function GeneratePage() {
  const searchParams = useSearchParams()
  const { user } = useUser()
  const initialPrompt = searchParams.get("prompt") || ""

  const [prompt, setPrompt] = useState(initialPrompt)
  const [pages, setPages] = useState<GeneratedPage[]>([])
  const [projectFiles, setProjectFiles] = useState<ProjectFile[]>(DEFAULT_PROJECT_FILES)
  const [activePageIndex, setActivePageIndex] = useState(0)
  const [selectedFile, setSelectedFile] = useState("app/page.tsx")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [view, setView] = useState<"code" | "preview">("preview")
  const [hasGenerated, setHasGenerated] = useState(false)

  const generate = useCallback(
    async (promptText: string) => {
      if (!promptText.trim() || isLoading) return

      setIsLoading(true)
      setError(null)
      setPages([])
      setHasGenerated(true)

      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: promptText.trim(),
            userId: user?.id || "anonymous",
          }),
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.error || "Generation failed")
        }

        const data = await response.json()

        if (data.pages && data.pages.length > 0) {
          setPages(data.pages)
          setActivePageIndex(0)
        }

        if (data.projectFiles && data.projectFiles.length > 0) {
          setProjectFiles(data.projectFiles)
          if (data.projectFiles.length > 0) {
            setSelectedFile(data.projectFiles[0].path)
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unexpected error occurred")
      } finally {
        setIsLoading(false)
      }
    },
    [isLoading, user?.id]
  )

  useEffect(() => {
    if (initialPrompt && !hasGenerated) {
      generate(initialPrompt)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt])

  const selectedFileContent = projectFiles.find((f) => f.path === selectedFile)

  function handlePromptSubmit() {
    if (prompt.trim()) {
      generate(prompt.trim())
    }
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <Header />

      {/* Top bar with prompt */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-2">
        <Sparkles className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handlePromptSubmit()
          }}
          placeholder="Describe what you want to build..."
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        <Button
          onClick={handlePromptSubmit}
          disabled={isLoading || !prompt.trim()}
          size="sm"
          variant="ghost"
          className="gap-1.5 text-muted-foreground hover:text-foreground"
        >
          {isLoading ? (
            <>
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              Generate
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </Button>
        {pages.length > 0 && (
          <Button
            onClick={() => generate(prompt)}
            disabled={isLoading}
            size="sm"
            variant="outline"
            className="gap-1.5 border-border text-muted-foreground hover:text-foreground"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", isLoading && "animate-spin")} />
            Regenerate
          </Button>
        )}
      </div>

      {/* Error display */}
      {error && (
        <div className="border-b border-destructive/30 bg-destructive/10 px-4 py-2">
          <p className="text-xs text-red-400">{error}</p>
        </div>
      )}

      {/* Main content area */}
      <div className="flex-1 overflow-hidden">
        {!hasGenerated ? (
          <div className="flex h-full flex-col items-center justify-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card">
              <Sparkles className="h-8 w-8 text-muted-foreground/40" />
            </div>
            <div className="flex flex-col items-center gap-1.5 text-center">
              <p className="text-sm font-medium text-foreground">Ready to generate</p>
              <p className="max-w-sm text-xs text-muted-foreground">
                Enter a prompt above and click Generate to create 3 unique landing page variations
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Mobile view toggle */}
            <div className="flex items-center gap-1 border-b border-border p-1 md:hidden">
              <button
                onClick={() => setView("code")}
                className={cn(
                  "flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors",
                  view === "code"
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground"
                )}
              >
                <Code2 className="h-3.5 w-3.5" />
                Code
              </button>
              <button
                onClick={() => setView("preview")}
                className={cn(
                  "flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors",
                  view === "preview"
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground"
                )}
              >
                <Eye className="h-3.5 w-3.5" />
                Preview
              </button>
            </div>

            {/* Desktop: split panels */}
            <div className="hidden h-full md:block">
              <ResizablePanelGroup direction="horizontal">
                <ResizablePanel defaultSize={40} minSize={25}>
                  <div className="flex h-full">
                    {/* File tree sidebar */}
                    <div className="w-48 shrink-0 overflow-auto border-r border-border bg-card">
                      <FileTree
                        files={projectFiles}
                        selectedPath={selectedFile}
                        onSelectFile={setSelectedFile}
                      />
                    </div>
                    {/* Code viewer */}
                    <div className="flex-1 overflow-hidden">
                      <CodeViewer
                        code={selectedFileContent?.content || "// Select a file to view its code"}
                        fileName={selectedFile}
                      />
                    </div>
                  </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={60} minSize={30}>
                  <PreviewPanel
                    pages={pages}
                    activePageIndex={activePageIndex}
                    onPageChange={setActivePageIndex}
                    isLoading={isLoading}
                  />
                </ResizablePanel>
              </ResizablePanelGroup>
            </div>

            {/* Mobile: single view */}
            <div className="h-[calc(100%-37px)] md:hidden">
              {view === "code" ? (
                <div className="flex h-full">
                  <div className="w-40 shrink-0 overflow-auto border-r border-border bg-card">
                    <FileTree
                      files={projectFiles}
                      selectedPath={selectedFile}
                      onSelectFile={setSelectedFile}
                    />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <CodeViewer
                      code={selectedFileContent?.content || "// Select a file to view its code"}
                      fileName={selectedFile}
                    />
                  </div>
                </div>
              ) : (
                <PreviewPanel
                  pages={pages}
                  activePageIndex={activePageIndex}
                  onPageChange={setActivePageIndex}
                  isLoading={isLoading}
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
