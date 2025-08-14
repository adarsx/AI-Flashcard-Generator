import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Brain, Sparkles } from "lucide-react"
import { ExportMenu } from "./export-menu"
import Link from "next/link"

interface Flashcard {
  front: string
  back: string
}

interface StudyHeaderProps {
  currentIndex: number
  totalCards: number
  studiedCount: number
  flashcards: Flashcard[]
}

export function StudyHeader({ currentIndex, totalCards, studiedCount, flashcards }: StudyHeaderProps) {
  const progressPercentage = (studiedCount / totalCards) * 100

  return (
    <header className="border-b border-border bg-card sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Upload
              </Button>
            </Link>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Brain className="h-6 w-6 text-cyan-600" />
                <Sparkles className="h-3 w-3 text-pink-500 absolute -top-1 -right-1" />
              </div>
              <h1 className="text-lg font-bold text-foreground">Study Mode</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ExportMenu flashcards={flashcards} />

            <div className="text-right">
              <p className="text-sm font-medium">
                Card {currentIndex + 1} of {totalCards}
              </p>
              <p className="text-xs text-muted-foreground">
                {studiedCount} studied ({Math.round(progressPercentage)}% complete)
              </p>
            </div>
          </div>
        </div>

        <Progress value={progressPercentage} className="h-2" />
      </div>
    </header>
  )
}
