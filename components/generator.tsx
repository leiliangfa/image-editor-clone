"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Sparkles, ArrowRight, Loader2, AlertCircle, Download } from "lucide-react"
import { toast } from "sonner"

export function Generator() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedResult, setGeneratedResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size exceeds 10MB limit")
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
        setGeneratedResult(null)
        setError(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt")
      return
    }

    if (!uploadedImage) {
      toast.error("Please upload an image first")
      return
    }

    setIsGenerating(true)
    setError(null)
    setGeneratedResult(null)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          image: uploadedImage,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Generation failed")
      }

      setGeneratedResult(data.result)
      toast.success("Image generated successfully!")
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to generate image"
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = () => {
    if (generatedResult) {
      const link = document.createElement("a")
      link.href = generatedResult
      link.download = `nano-banana-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      toast.success("Image downloaded!")
    }
  }

  return (
    <section id="generator" className="px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-5xl">Get Started</h2>
          <p className="text-balance text-lg text-muted-foreground">Try The AI Editor</p>
          <p className="text-balance text-muted-foreground">
            Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
            commands
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Input section */}
          <Card className="p-6">
            <h3 className="mb-6 text-xl font-semibold">Prompt Engine</h3>
            <p className="mb-6 text-sm text-muted-foreground">Transform your image with AI-powered editing</p>

            {/* Image upload */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium">Upload Image</label>
              <div className="relative">
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" />
                <label
                  htmlFor="image-upload"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary/50 p-8 transition-colors hover:bg-secondary"
                >
                  {uploadedImage ? (
                    <div className="relative">
                      <img
                        src={uploadedImage || "/placeholder.svg"}
                        alt="Uploaded"
                        className="max-h-48 rounded-lg object-contain"
                      />
                      <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50 opacity-0 transition-opacity hover:opacity-100">
                        <p className="text-sm font-medium text-white">Click to change</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="mb-2 h-10 w-10 text-muted-foreground" />
                      <p className="text-sm font-medium">Click to upload image</p>
                      <p className="text-xs text-muted-foreground">Max 10MB</p>
                    </>
                  )}
                </label>
              </div>
            </div>

            {/* Prompt input */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium">Main Prompt</label>
              <Textarea
                placeholder="Describe your desired edits in natural language..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[120px] resize-none"
                disabled={isGenerating}
              />
            </div>

            {/* Generate button */}
            <Button
              className="w-full gap-2"
              size="lg"
              onClick={handleGenerate}
              disabled={!uploadedImage || !prompt.trim() || isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" />
                  Generate Now
                </>
              )}
            </Button>
          </Card>

          {/* Output section */}
          <Card className="flex flex-col items-center justify-center p-6">
            <h3 className="mb-6 text-xl font-semibold">Output Gallery</h3>
            <p className="mb-4 text-center text-sm text-muted-foreground">
              Your ultra-fast AI creations appear here instantly
            </p>

            {error ? (
              <div className="mb-6 flex flex-col items-center justify-center rounded-lg border border-destructive/50 bg-destructive/10 p-12 text-center">
                <AlertCircle className="mb-4 h-12 w-12 text-destructive" />
                <p className="mb-2 font-medium text-destructive">Generation Failed</p>
                <p className="text-sm text-destructive/80">{error}</p>
              </div>
            ) : generatedResult ? (
              <div className="flex w-full flex-col items-center">
                <div className="mb-6 overflow-hidden rounded-lg border-2 border-border">
                  <img
                    src={generatedResult}
                    alt="Generated result"
                    className="max-h-80 w-full object-contain"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleDownload} className="gap-2">
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setGeneratedResult(null)
                      setError(null)
                    }}
                  >
                    Clear
                  </Button>
                </div>
              </div>
            ) : isGenerating ? (
              <div className="mb-6 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary/50 p-12 text-center">
                <Loader2 className="mb-4 h-12 w-12 animate-spin text-primary" />
                <p className="mb-2 font-medium">Generating your image...</p>
                <p className="text-sm text-muted-foreground">This may take a few moments</p>
              </div>
            ) : (
              <div className="mb-6 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary/50 p-12 text-center">
                <div className="mb-4 text-6xl">🍌</div>
                <p className="mb-2 font-medium">Ready for instant generation</p>
                <p className="text-sm text-muted-foreground">Enter your prompt and unleash the power</p>
              </div>
            )}

            <Button variant="outline" className="gap-2 bg-transparent">
              Visit Full Generator
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Card>
        </div>
      </div>
    </section>
  )
}
