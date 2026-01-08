import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/20 px-4 py-20 md:py-32">
      {/* Banana decorations */}
      <div className="absolute -right-20 top-10 rotate-12 text-[200px] opacity-10">🍌</div>
      <div className="absolute -left-10 top-1/3 -rotate-45 text-[150px] opacity-10">🍌</div>
      <div className="absolute bottom-20 right-1/4 rotate-[30deg] text-[100px] opacity-10">🍌</div>

      <div className="container relative z-10 mx-auto max-w-6xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium">
          <span className="text-2xl">🍌</span>
          <span>The AI model that transforms images instantly</span>
          <ArrowRight className="h-4 w-4" />
        </div>

        {/* Main heading */}
        <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight md:text-7xl">Nano Banana</h1>

        <p className="mx-auto mb-10 max-w-2xl text-balance text-lg text-muted-foreground md:text-xl">
          Transform any image with simple text prompts. Advanced AI delivers consistent character editing and scene
          preservation. Experience the future of AI image editing.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="group gap-2">
            Start Editing
            <span className="text-xl transition-transform group-hover:scale-110">🍌</span>
          </Button>
          <Button size="lg" variant="outline">
            View Examples
          </Button>
        </div>

        {/* Features list */}
        <div className="mt-16 flex flex-wrap justify-center gap-6 text-sm font-medium">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary"></div>
            One-shot editing
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary"></div>
            Multi-image support
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary"></div>
            Natural language
          </div>
        </div>
      </div>
    </section>
  )
}
