import { Suspense } from "react"

export default function GenerateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <Suspense fallback={
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-muted-foreground/20 border-t-foreground" />
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  }>{children}</Suspense>
}
