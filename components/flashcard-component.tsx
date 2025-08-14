"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface FlashcardComponentProps {
  front: string
  back: string
  isFlipped: boolean
  onFlip: () => void
  isStudied: boolean
}

export function FlashcardComponent({ front, back, isFlipped, onFlip, isStudied }: FlashcardComponentProps) {
  return (
    <div className="perspective-1000 w-full h-80">
      <div
        className={cn(
          "relative w-full h-full transition-transform duration-700 transform-style-preserve-3d cursor-pointer",
          isFlipped && "rotate-y-180",
        )}
        onClick={onFlip}
      >
        {/* Front of card */}
        <Card
          className={cn(
            "absolute inset-0 w-full h-full backface-hidden border-2 transition-colors",
            isStudied
              ? "border-green-500 bg-green-50 dark:bg-green-900/10"
              : "border-cyan-600 bg-cyan-50 dark:bg-cyan-900/10",
          )}
        >
          <CardContent className="flex items-center justify-center h-full p-8">
            <div className="text-center">
              <p className="text-lg font-medium text-foreground mb-4">{front}</p>
              <p className="text-sm text-muted-foreground">Click to reveal answer</p>
            </div>
          </CardContent>
        </Card>

        {/* Back of card */}
        <Card
          className={cn(
            "absolute inset-0 w-full h-full backface-hidden rotate-y-180 border-2 transition-colors",
            isStudied
              ? "border-green-500 bg-green-50 dark:bg-green-900/10"
              : "border-pink-500 bg-pink-50 dark:bg-pink-900/10",
          )}
        >
          <CardContent className="flex items-center justify-center h-full p-8">
            <div className="text-center">
              <p className="text-lg font-medium text-foreground mb-4">{back}</p>
              <p className="text-sm text-muted-foreground">Click to flip back</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
