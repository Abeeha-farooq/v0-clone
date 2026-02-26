"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Monitor, Tablet, Smartphone } from "lucide-react"
import type { GeneratedPage } from "@/lib/types"

const DEVICE_SIZES = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
} as const

type DeviceType = keyof typeof DEVICE_SIZES

interface PreviewPanelProps {
  pages: GeneratedPage[]
  activePageIndex: number
  onPageChange: (index: number) => void
  isLoading: boolean
}

export function PreviewPanel({ pages, activePageIndex, onPageChange, isLoading }: PreviewPanelProps) {
  const [device, setDevice] = useState<DeviceType>("desktop")

  if (isLoading) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-card">
        <div className="relative flex items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-muted-foreground/20 border-t-foreground" />
        </div>
        <div className="flex flex-col items-center gap-1">
          <p className="text-sm font-medium text-foreground">Generating your pages...</p>
          <p className="text-xs text-muted-foreground">This may take a moment</p>
        </div>
      </div>
    )
  }

  if (pages.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 bg-card">
        <Monitor className="h-10 w-10 text-muted-foreground/40" />
        <p className="text-sm text-muted-foreground">Preview will appear here</p>
      </div>
    )
  }

  const activePage = pages[activePageIndex]

  return (
    <div className="flex h-full flex-col overflow-hidden bg-card">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        {/* Page Tabs */}
        <div className="flex items-center gap-1">
          {pages.map((page, index) => (
            <button
              key={index}
              onClick={() => onPageChange(index)}
              className={cn(
                "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                activePageIndex === index
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {page.name}
            </button>
          ))}
        </div>

        {/* Device Toggle */}
        <div className="flex items-center gap-0.5 rounded-lg border border-border p-0.5">
          <button
            onClick={() => setDevice("desktop")}
            className={cn(
              "rounded-md p-1.5 transition-colors",
              device === "desktop" ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
            title="Desktop"
          >
            <Monitor className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setDevice("tablet")}
            className={cn(
              "rounded-md p-1.5 transition-colors",
              device === "tablet" ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
            title="Tablet"
          >
            <Tablet className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setDevice("mobile")}
            className={cn(
              "rounded-md p-1.5 transition-colors",
              device === "mobile" ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
            title="Mobile"
          >
            <Smartphone className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Description */}
      {activePage && (
        <div className="border-b border-border/50 px-3 py-1.5">
          <p className="text-[11px] text-muted-foreground">{activePage.description}</p>
        </div>
      )}

      {/* Preview iframe */}
      <div className="flex flex-1 items-start justify-center overflow-auto bg-background/50 p-4">
        <div
          className={cn(
            "h-full overflow-hidden rounded-lg border border-border bg-foreground/5 shadow-lg transition-all duration-300",
            device === "desktop" && "w-full",
          )}
          style={{
            width: device !== "desktop" ? DEVICE_SIZES[device] : undefined,
            maxWidth: "100%",
          }}
        >
          {activePage && (
            <iframe
              key={`${activePageIndex}-${device}`}
              srcDoc={activePage.html}
              className="h-full w-full"
              sandbox="allow-scripts"
              title={activePage.name}
            />
          )}
        </div>
      </div>
    </div>
  )
}
