import type { Generation } from "./types"

const generations = new Map<string, Generation>()

export function saveGeneration(generation: Generation): void {
  generations.set(generation.id, generation)
}

export function getGeneration(id: string): Generation | undefined {
  return generations.get(id)
}

export function getUserGenerations(userId: string): Generation[] {
  return Array.from(generations.values())
    .filter((g) => g.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function generateId(): string {
  return `gen_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
}
