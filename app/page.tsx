import { FileUpload } from "@/components/file-upload"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Unlock Your Learning Potential with <span className="text-cyan-600">AI-Powered Flashcards</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Upload your materials, create personalized flashcards, and study smarter with the power of artificial
              intelligence.
            </p>
          </div>

          <FileUpload />
        </div>
      </main>
    </div>
  )
}
