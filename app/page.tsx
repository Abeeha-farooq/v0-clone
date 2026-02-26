import { Header } from "@/components/header"
import { PromptInput } from "@/components/prompt-input"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4 pb-20">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            What can I help you Build?
          </h1>
          <p className="max-w-md text-balance text-sm text-muted-foreground">
            Describe your UI and watch it to come to life with AI.
          </p>
        </div>
        <PromptInput />
      </main>

    </div>
  )
}
