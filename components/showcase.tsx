import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const showcaseItems = [
  {
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
    badge: "Nano Banana Speed",
    image: "/mountain-landscape-ai-generated.jpg",
  },
  {
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
    badge: "Nano Banana Speed",
    image: "/beautiful-garden-ai-generated.jpg",
  },
  {
    title: "Real-time Beach Synthesis",
    description: "Nano Banana delivers photorealistic results at lightning speed",
    badge: "Nano Banana Speed",
    image: "/tropical-beach-sunset-ai-generated.jpg",
  },
  {
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly with Nano Banana AI",
    badge: "Nano Banana Speed",
    image: "/northern-lights-aurora-ai-generated.jpg",
  },
]

export function Showcase() {
  return (
    <section className="px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-5xl">Showcase</h2>
          <p className="text-balance text-lg text-muted-foreground">Lightning-Fast AI Creations</p>
          <p className="text-balance text-muted-foreground">See what Nano Banana generates in milliseconds</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <div className="p-6">
                <Badge className="mb-2">{item.badge}</Badge>
                <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-6 text-muted-foreground">Experience the power of Nano Banana yourself</p>
          <Button size="lg" className="gap-2">
            Try Nano Banana Generator
            <span className="text-xl">🍌</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
