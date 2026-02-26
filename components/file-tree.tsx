"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { ChevronRight, ChevronDown, FileCode2, FileText, Folder, FolderOpen } from "lucide-react"
import type { ProjectFile } from "@/lib/types"

interface FileTreeNode {
  name: string
  path: string
  type: "file" | "folder"
  children?: FileTreeNode[]
  fileType?: string
}

function buildTree(files: ProjectFile[]): FileTreeNode[] {
  const root: FileTreeNode[] = []

  for (const file of files) {
    const parts = file.path.split("/")
    let current = root

    for (let i = 0; i < parts.length; i++) {
      const name = parts[i]
      const isFile = i === parts.length - 1
      const path = parts.slice(0, i + 1).join("/")

      const existing = current.find((n) => n.name === name)

      if (existing) {
        if (existing.children) {
          current = existing.children
        }
      } else {
        const node: FileTreeNode = {
          name,
          path,
          type: isFile ? "file" : "folder",
          ...(isFile ? { fileType: file.type } : { children: [] }),
        }
        current.push(node)
        if (node.children) {
          current = node.children
        }
      }
    }
  }

  return root
}

function getFileIcon(fileType?: string) {
  switch (fileType) {
    case "tsx":
    case "ts":
      return <FileCode2 className="h-3.5 w-3.5 text-blue-400" />
    case "css":
      return <FileCode2 className="h-3.5 w-3.5 text-purple-400" />
    case "json":
      return <FileText className="h-3.5 w-3.5 text-yellow-400" />
    default:
      return <FileText className="h-3.5 w-3.5 text-muted-foreground" />
  }
}

function TreeNode({
  node,
  depth,
  selectedPath,
  onSelect,
}: {
  node: FileTreeNode
  depth: number
  selectedPath: string
  onSelect: (path: string) => void
}) {
  const [expanded, setExpanded] = useState(true)
  const isSelected = selectedPath === node.path

  if (node.type === "folder") {
    return (
      <div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center gap-1.5 rounded-sm px-1 py-0.5 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
          style={{ paddingLeft: `${depth * 12 + 4}px` }}
        >
          {expanded ? (
            <ChevronDown className="h-3 w-3 shrink-0" />
          ) : (
            <ChevronRight className="h-3 w-3 shrink-0" />
          )}
          {expanded ? (
            <FolderOpen className="h-3.5 w-3.5 shrink-0 text-blue-400" />
          ) : (
            <Folder className="h-3.5 w-3.5 shrink-0 text-blue-400" />
          )}
          <span className="truncate">{node.name}</span>
        </button>
        {expanded && node.children && (
          <div>
            {node.children.map((child) => (
              <TreeNode
                key={child.path}
                node={child}
                depth={depth + 1}
                selectedPath={selectedPath}
                onSelect={onSelect}
              />
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <button
      onClick={() => onSelect(node.path)}
      className={cn(
        "flex w-full items-center gap-1.5 rounded-sm px-1 py-0.5 text-xs transition-colors",
        isSelected
          ? "bg-accent text-foreground"
          : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
      )}
      style={{ paddingLeft: `${depth * 12 + 20}px` }}
    >
      {getFileIcon(node.fileType)}
      <span className="truncate">{node.name}</span>
    </button>
  )
}

interface FileTreeProps {
  files: ProjectFile[]
  selectedPath: string
  onSelectFile: (path: string) => void
}

export function FileTree({ files, selectedPath, onSelectFile }: FileTreeProps) {
  const tree = buildTree(files)

  return (
    <div className="flex flex-col gap-0.5 py-2">
      <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        Explorer
      </div>
      {tree.map((node) => (
        <TreeNode
          key={node.path}
          node={node}
          depth={0}
          selectedPath={selectedPath}
          onSelect={onSelectFile}
        />
      ))}
    </div>
  )
}
