"use client"

import { useState, useEffect } from "react"
import { FlashcardDeck } from "@/components/flashcard-deck"
import { StudyHeader } from "@/components/study-header"
import { StudyComplete } from "@/components/study-complete"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

interface Flashcard {
  front: string
  back: string
}

export default function FlashcardsPage() {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [studiedCards, setStudiedCards] = useState<Set<number>>(new Set())
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    // Load flashcards from localStorage
    const stored = localStorage.getItem("flashcards")
    if (stored) {
      try {
        const cards = JSON.parse(stored)
        setFlashcards(cards)
      } catch (error) {
        console.error("Error loading flashcards:", error)
      }
    }
  }, [])

  const handleCardStudied = (index: number) => {
    const newStudiedCards = new Set(studiedCards)
    newStudiedCards.add(index)
    setStudiedCards(newStudiedCards)

    if (newStudiedCards.size === flashcards.length) {
      setIsComplete(true)
    }
  }

  const resetStudy = () => {
    setStudiedCards(new Set())
    setCurrentIndex(0)
    setIsComplete(false)
  }

  if (flashcards.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No Flashcards Found</h1>
          <p className="text-muted-foreground mb-6">Please upload files and generate flashcards first.</p>
          <Link href="/">
            <Button className="bg-cyan-600 hover:bg-cyan-700">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Upload
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-background">
        <StudyComplete
          totalCards={flashcards.length}
          onRestart={resetStudy}
          onBackToUpload={() => (window.location.href = "/")}
          flashcards={flashcards}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <StudyHeader
        currentIndex={currentIndex}
        totalCards={flashcards.length}
        studiedCount={studiedCards.size}
        flashcards={flashcards}
      />

      <main className="container mx-auto px-4 py-8">
        <FlashcardDeck
          flashcards={flashcards}
          currentIndex={currentIndex}
          onIndexChange={setCurrentIndex}
          onCardStudied={handleCardStudied}
          studiedCards={studiedCards}
        />
      </main>
    </div>
  )
}
