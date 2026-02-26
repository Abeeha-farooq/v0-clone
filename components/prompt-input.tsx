"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

const SUGGESTIONS = [
  "A SaaS landing page for an AI writing tool",
  "Modern portfolio website for a designer",
  "E-commerce homepage for a coffee brand",
  "Startup landing page with pricing section",
  "Blog homepage with dark theme",
  "Restaurant website with menu section",
]

export function PromptInput() {
  const [prompt, setPrompt] = useState("")
  const router = useRouter()

  function handleSubmit() {
    if (!prompt.trim()) return
    router.push(`/generate?prompt=${encodeURIComponent(prompt.trim())}`)
  }

  function handleSuggestion(suggestion: string) {
    setPrompt(suggestion)
    router.push(`/generate?prompt=${encodeURIComponent(suggestion)}`)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <div className="relative w-full">
        <div className="group relative rounded-xl border border-border bg-card p-1 shadow-lg transition-colors focus-within:border-muted-foreground/40">
          <div className="flex items-start gap-2 p-2">
            <Sparkles className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe the website you want to build..."
              rows={3}
              className="w-full resize-none bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
          <div className="flex items-center justify-end border-t border-border/50 p-2">
            <Button
              onClick={handleSubmit}
              disabled={!prompt.trim()}
              size="sm"
              className="gap-1.5 bg-foreground text-background hover:bg-foreground/90 disabled:opacity-40"
            >
              Generate
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => handleSuggestion(suggestion)}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-muted-foreground/40 hover:text-foreground"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  )
}
