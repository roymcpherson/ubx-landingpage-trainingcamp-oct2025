import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";

export default function VideoSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            SEE UBX IN ACTION
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Watch how UBX Training transforms lives through boxing and strength training
          </p>
        </div>

        <Card className="overflow-hidden border-card-border shadow-2xl">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/39Itz0BQ9OI"
              title="UBX: World Class Workouts, Ready When You Are"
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
