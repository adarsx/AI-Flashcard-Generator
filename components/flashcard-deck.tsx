"use client"

import { useState } from "react"
import { FlashcardComponent } from "./flashcard-component"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, RotateCcw, CheckCircle } from "lucide-react"

interface Flashcard {
  front: string
  back: string
}

interface FlashcardDeckProps {
  flashcards: Flashcard[]
  currentIndex: number
  onIndexChange: (index: number) => void
  onCardStudied: (index: number) => void
  studiedCards: Set<number>
}

export function FlashcardDeck({
  flashcards,
  currentIndex,
  onIndexChange,
  onCardStudied,
  studiedCards,
}: FlashcardDeckProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  const currentCard = flashcards[currentIndex]
  const isCurrentStudied = studiedCards.has(currentIndex)

  const goToPrevious = () => {
    if (currentIndex > 0) {
      onIndexChange(currentIndex - 1)
      setIsFlipped(false)
    }
  }

  const goToNext = () => {
    if (currentIndex < flashcards.length - 1) {
      onIndexChange(currentIndex + 1)
      setIsFlipped(false)
    }
  }

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  const markAsStudied = () => {
    onCardStudied(currentIndex)
  }

  const resetCard = () => {
    setIsFlipped(false)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Flashcard */}
      <div className="mb-8">
        <FlashcardComponent
          front={currentCard.front}
          back={currentCard.back}
          isFlipped={isFlipped}
          onFlip={handleFlip}
          isStudied={isCurrentStudied}
        />
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4">
        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={goToPrevious}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 bg-transparent"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} of {flashcards.length}
            </span>
          </div>

          <Button
            variant="outline"
            onClick={goToNext}
            disabled={currentIndex === flashcards.length - 1}
            className="flex items-center gap-2 bg-transparent"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4">
          <Button variant="outline" onClick={resetCard} className="flex items-center gap-2 bg-transparent">
            <RotateCcw className="h-4 w-4" />
            Reset Card
          </Button>

          <Button
            onClick={markAsStudied}
            disabled={isCurrentStudied}
            className={`flex items-center gap-2 ${
              isCurrentStudied ? "bg-green-600 hover:bg-green-700" : "bg-cyan-600 hover:bg-cyan-700"
            }`}
          >
            <CheckCircle className="h-4 w-4" />
            {isCurrentStudied ? "Studied" : "Mark as Studied"}
          </Button>
        </div>
      </div>

      {/* Progress Indicators */}
      <div className="mt-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {flashcards.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                onIndexChange(index)
                setIsFlipped(false)
              }}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex ? "bg-cyan-600" : studiedCards.has(index) ? "bg-green-500" : "bg-muted"
              }`}
              title={`Card ${index + 1}${studiedCards.has(index) ? " (Studied)" : ""}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
