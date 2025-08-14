"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, RotateCcw, Upload } from "lucide-react"
import { ExportMenu } from "./export-menu"

interface Flashcard {
  front: string
  back: string
}

interface StudyCompleteProps {
  totalCards: number
  onRestart: () => void
  onBackToUpload: () => void
  flashcards: Flashcard[]
}

export function StudyComplete({ totalCards, onRestart, onBackToUpload, flashcards }: StudyCompleteProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="max-w-md w-full text-center">
        <CardContent className="p-8">
          <div className="mb-6">
            <div className="mx-auto w-16 h-16 bg-gradient-to-r from-cyan-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
              <Trophy className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Congratulations!</h1>
            <p className="text-muted-foreground">
              You've successfully studied all {totalCards} flashcards. Great job on completing your study session!
            </p>
          </div>

          <div className="space-y-3">
            <Button onClick={onRestart} className="w-full bg-cyan-600 hover:bg-cyan-700">
              <RotateCcw className="mr-2 h-4 w-4" />
              Study Again
            </Button>

            <Button onClick={onBackToUpload} variant="outline" className="w-full bg-transparent">
              <Upload className="mr-2 h-4 w-4" />
              Upload New Materials
            </Button>

            <div className="flex justify-center">
              <ExportMenu flashcards={flashcards} />
            </div>
          </div>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Study Tip:</strong> Regular review helps improve long-term retention. Consider studying these
              cards again tomorrow!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
