import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";

export default function VideoSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-display font-black mb-4">
            SEE UBX IN ACTION
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Watch how UBX Training transforms lives through boxing and strength training
          </p>
        </div>

        <Card className="overflow-hidden border-card-border shadow-2xl">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/00mA8v61dTw"
              title="Boxing Is For Everyone 2025 | UBX x adidas Boxing"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              data-testid="video-youtube"
            />
          </div>
        </Card>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Play className="h-4 w-4" />
          <p>Experience the energy, community, and results that make UBX different</p>
        </div>
      </div>
    </section>
  );
}
