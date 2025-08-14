"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Upload, File, FileText, ImageIcon, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface UploadedFile {
  file: File
  id: string
  status: "uploading" | "processing" | "completed" | "error"
  progress: number
  extractedText?: string
  error?: string
}

export function FileUpload() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadedFile[] = acceptedFiles.map((file) => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      status: "uploading",
      progress: 0,
    }))

    setUploadedFiles((prev) => [...prev, ...newFiles])

    // Simulate file processing
    newFiles.forEach((uploadedFile) => {
      processFile(uploadedFile)
    })
  }, [])

  const processFile = async (uploadedFile: UploadedFile) => {
    try {
      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100))
        setUploadedFiles((prev) => prev.map((f) => (f.id === uploadedFile.id ? { ...f, progress } : f)))
      }

      // Change to processing status
      setUploadedFiles((prev) =>
        prev.map((f) => (f.id === uploadedFile.id ? { ...f, status: "processing", progress: 0 } : f)),
      )

      // Extract text from file
      const formData = new FormData()
      formData.append("file", uploadedFile.file)

      const response = await fetch("/api/extract-text", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Failed to extract text")
      }

      const { text } = await response.json()

      setUploadedFiles((prev) =>
        prev.map((f) =>
          f.id === uploadedFile.id ? { ...f, status: "completed", extractedText: text, progress: 100 } : f,
        ),
      )
    } catch (error) {
      setUploadedFiles((prev) =>
        prev.map((f) => (f.id === uploadedFile.id ? { ...f, status: "error", error: "Failed to process file" } : f)),
      )
    }
  }

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const generateFlashcards = async () => {
    const completedFiles = uploadedFiles.filter((f) => f.status === "completed")
    if (completedFiles.length === 0) return

    setIsProcessing(true)

    try {
      const allText = completedFiles.map((f) => f.extractedText).join("\n\n")

      const response = await fetch("/api/generate-flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: allText }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate flashcards")
      }

      const { flashcards } = await response.json()

      // Store flashcards in localStorage for now
      localStorage.setItem("flashcards", JSON.stringify(flashcards))

      // Navigate to flashcards view (we'll implement this in the next task)
      window.location.href = "/flashcards"
    } catch (error) {
      console.error("Error generating flashcards:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/plain": [".txt"],
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("image/")) return <ImageIcon className="h-5 w-5" />
    if (file.type === "application/pdf") return <FileText className="h-5 w-5" />
    return <File className="h-5 w-5" />
  }

  const completedFiles = uploadedFiles.filter((f) => f.status === "completed")

  return (
    <div className="space-y-8">
      {/* Upload Area */}
      <Card className="border-2 border-dashed border-border hover:border-cyan-600/50 transition-colors">
        <CardContent className="p-8">
          <div
            {...getRootProps()}
            className={`text-center cursor-pointer transition-colors ${
              isDragActive ? "text-cyan-600" : "text-muted-foreground"
            }`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center gap-4">
              <div className={`p-4 rounded-full ${isDragActive ? "bg-cyan-100 dark:bg-cyan-900/20" : "bg-muted"}`}>
                <Upload className={`h-8 w-8 ${isDragActive ? "text-cyan-600" : "text-muted-foreground"}`} />
              </div>
              <div>
                <p className="text-lg font-medium mb-2">
                  {isDragActive ? "Drop your files here" : "Drag & drop your files here"}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  Support for PDF, TXT, DOCX, and image files (up to 10MB each)
                </p>
                <Button
                  variant="outline"
                  className="border-cyan-600 text-cyan-600 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 bg-transparent"
                >
                  Choose Files
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Uploaded Files</h3>
          <div className="space-y-3">
            {uploadedFiles.map((uploadedFile) => (
              <Card key={uploadedFile.id} className="p-4">
                <div className="flex items-center gap-3">
                  <div className="text-muted-foreground">{getFileIcon(uploadedFile.file)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{uploadedFile.file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    {uploadedFile.status !== "completed" && uploadedFile.status !== "error" && (
                      <Progress value={uploadedFile.progress} className="mt-2 h-2" />
                    )}
                    {uploadedFile.status === "error" && (
                      <p className="text-xs text-destructive mt-1">{uploadedFile.error}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {uploadedFile.status === "uploading" && <Loader2 className="h-4 w-4 animate-spin text-cyan-600" />}
                    {uploadedFile.status === "processing" && <Loader2 className="h-4 w-4 animate-spin text-pink-500" />}
                    {uploadedFile.status === "completed" && <div className="h-2 w-2 bg-green-500 rounded-full" />}
                    {uploadedFile.status === "error" && <div className="h-2 w-2 bg-destructive rounded-full" />}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(uploadedFile.id)}
                      className="h-8 w-8 p-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Generate Flashcards Button */}
      {completedFiles.length > 0 && (
        <div className="text-center">
          <Button
            onClick={generateFlashcards}
            disabled={isProcessing}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 text-lg"
          >
            {isProcessing ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating Flashcards...
              </>
            ) : (
              "Generate AI Flashcards"
            )}
          </Button>
          <p className="text-sm text-muted-foreground mt-2">
            {completedFiles.length} file{completedFiles.length !== 1 ? "s" : ""} ready for processing
          </p>
        </div>
      )}
    </div>
  )
}
