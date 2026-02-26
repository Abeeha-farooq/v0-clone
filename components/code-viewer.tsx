"use client"

import { useMemo } from "react"

interface CodeViewerProps {
  code: string
  fileName: string
}

function highlightLine(line: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = []
  let remaining = line

  const patterns: [RegExp, string][] = [
    [/^(\/\/.*)/, "text-emerald-400/70"],
    [/^(\/\*[\s\S]*?\*\/)/, "text-emerald-400/70"],
    [/^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/, "text-amber-300"],
    [/^(\b(?:import|export|from|default|const|let|var|function|return|if|else|for|while|class|extends|new|this|typeof|interface|type|async|await|try|catch|throw)\b)/, "text-purple-400"],
    [/^(\b(?:true|false|null|undefined|NaN|Infinity)\b)/, "text-orange-400"],
    [/^(\b\d+(?:\.\d+)?\b)/, "text-orange-400"],
    [/^(<\/?[a-zA-Z][a-zA-Z0-9]*|\/?>)/, "text-blue-400"],
    [/^(\{|\}|\(|\)|\[|\])/, "text-foreground/60"],
  ]

  let key = 0
  while (remaining.length > 0) {
    let matched = false
    for (const [pattern, className] of patterns) {
      const match = remaining.match(pattern)
      if (match) {
        tokens.push(
          <span key={key++} className={className}>
            {match[1]}
          </span>
        )
        remaining = remaining.slice(match[1].length)
        matched = true
        break
      }
    }
    if (!matched) {
      const nextSpecial = remaining.slice(1).search(/[/"'`<>{}\[\]()0-9]|\b(?:import|export|from|const|let|var|function|return|if|else|class|true|false|null|undefined)\b/)
      if (nextSpecial === -1) {
        tokens.push(<span key={key++}>{remaining}</span>)
        remaining = ""
      } else {
        tokens.push(<span key={key++}>{remaining.slice(0, nextSpecial + 1)}</span>)
        remaining = remaining.slice(nextSpecial + 1)
      }
    }
  }

  return tokens
}

export function CodeViewer({ code, fileName }: CodeViewerProps) {
  const lines = useMemo(() => code.split("\n"), [code])

  return (
    <div className="flex h-full flex-col overflow-hidden bg-card">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <div className="flex items-center gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="text-xs text-muted-foreground">{fileName}</span>
      </div>
      <div className="flex-1 overflow-auto p-4">
        <pre className="text-[13px] leading-5 font-mono">
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span className="code-line-number mr-4 inline-block w-8 shrink-0 text-right text-xs leading-5">
                {i + 1}
              </span>
              <code className="flex-1 text-foreground/90">{highlightLine(line)}</code>
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}
