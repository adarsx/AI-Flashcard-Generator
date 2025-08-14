import { Brain, Sparkles } from "lucide-react"

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Brain className="h-8 w-8 text-cyan-600" />
              <Sparkles className="h-4 w-4 text-pink-500 absolute -top-1 -right-1" />
            </div>
            <h1 className="text-xl font-bold text-foreground">AI Flashcard Generator</h1>
          </div>
        </div>
      </div>
    </header>
  )
}
