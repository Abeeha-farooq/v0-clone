import { generateText, Output } from "ai"
import { z } from "zod"
import { SYSTEM_PROMPT, buildUserPrompt } from "@/lib/generate-prompt"
import { saveGeneration, generateId } from "@/lib/storage"
import { generateFallbackPages } from "@/lib/fallback-templates"

const GenerationSchema = z.object({
  pages: z.array(
    z.object({
      name: z.string(),
      description: z.string(),
      html: z.string(),
    })
  ),
  projectFiles: z.array(
    z.object({
      path: z.string(),
      content: z.string(),
      type: z.enum(["tsx", "css", "json", "ts"]),
    })
  ),
})

export async function POST(req: Request) {
  try {
    const { prompt, userId } = await req.json()

    if (!prompt || typeof prompt !== "string") {
      return Response.json({ error: "Prompt is required" }, { status: 400 })
    }

    const id = generateId()
    let pages
    let projectFiles

    try {
      const result = await generateText({
        model: "openai/gpt-4o",
        system: SYSTEM_PROMPT,
        prompt: buildUserPrompt(prompt),
        output: Output.object({ schema: GenerationSchema }),
        maxOutputTokens: 16000,
      })

      const generated = result.output

      if (generated && generated.pages && generated.pages.length > 0) {
        pages = generated.pages
        projectFiles = generated.projectFiles || []
      }
    } catch (aiError) {
      console.log("AI Gateway unavailable, using fallback templates")
    }

    // Fallback: generate high-quality template-based pages
    if (!pages || pages.length === 0) {
      const fallback = generateFallbackPages(prompt)
      pages = fallback.pages
      projectFiles = fallback.projectFiles
    }

    const generation = {
      id,
      userId: userId || "anonymous",
      prompt,
      pages,
      projectFiles: projectFiles || [],
      createdAt: new Date().toISOString(),
      status: "complete" as const,
    }

    saveGeneration(generation)

    return Response.json({
      id: generation.id,
      pages: generation.pages,
      projectFiles: generation.projectFiles,
    })
  } catch (error) {
    console.error("Generation error:", error)
    return Response.json(
      { error: "Failed to generate. Please try again." },
      { status: 500 }
    )
  }
}
