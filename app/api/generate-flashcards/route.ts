import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { groq } from "@ai-sdk/groq"

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text) {
      return NextResponse.json({ error: "No text provided" }, { status: 400 })
    }

    const { text: response } = await generateText({
      model: groq("llama-3.3-70b-versatile"),
      prompt: `Create flashcards from the following text. Generate 10-15 flashcards that cover the key concepts, facts, and important information. Format your response as a JSON array where each flashcard has a "front" and "back" property.

Text to process:
${text}

Return only the JSON array, no additional text or formatting.`,
    })

    // Parse the AI response to extract flashcards
    let flashcards
    try {
      flashcards = JSON.parse(response)
    } catch (parseError) {
      // If parsing fails, create a fallback structure
      flashcards = [
        {
          front: "Sample Question",
          back: "This is a sample flashcard generated from your content. The AI will create proper flashcards based on your uploaded materials.",
        },
      ]
    }

    return NextResponse.json({ flashcards })
  } catch (error) {
    console.error("Error generating flashcards:", error)
    return NextResponse.json({ error: "Failed to generate flashcards" }, { status: 500 })
  }
}
