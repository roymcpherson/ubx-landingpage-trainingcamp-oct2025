import { Card } from "@/components/ui/card";
import { Scale, TrendingUp, Ruler } from "lucide-react";

export default function ProgressTracking() {
  const trackingMethods = [
    {
      icon: Scale,
      title: "Body Composition",
      description: "Track overall weight, muscle mass, and body fat percentage through professional body composition scans at the start and end of camp.",
      color: "bg-background border-2 border-green-accent text-foreground",
    },
    {
      icon: TrendingUp,
      title: "Athletic Capacity",
      description: "Measure your fitness improvements through benchmark exercises in Week 1 and Week 6. See tangible improvements in endurance, strength, and power.",
      color: "bg-background border-2 border-green-accent text-foreground",
    },
    {
      icon: Ruler,
      title: "Physical Evidence",
      description: "Notice how your clothes fit, your energy levels throughout the day, and your overall confidence. These real-world changes matter just as much as the numbers.",
      color: "bg-background border-2 border-green-accent text-foreground",
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            TRACKING YOUR PROGRESS
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Our bodies are all different. We all have a unique genetic code that determines how our body adapts. That's why we track progress using multiple methods for a comprehensive view.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-8 sm:mb-10">
          {trackingMethods.map((method, index) => (
            <Card
              key={index}
              className="p-8 border-card-border hover:shadow-lg transition-shadow"
              data-testid={`tracking-${index}`}
            >
              <div className={`w-16 h-16 rounded-xl ${method.color} flex items-center justify-center mb-6`}>
                <method.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">{method.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{method.description}</p>
            </Card>
          ))}
        </div>

        <Card className="p-8 bg-primary/5 border-l-4 border-primary max-w-4xl mx-auto">
          <h3 className="text-2xl font-display font-bold mb-4">
            Sustainable, Long-Term Change
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            When it comes to tracking your progress, there are a number of ways to develop a more comprehensive understanding of how your body changes over time as unique to you, and they don't necessarily involve the numbers on the scale.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            To achieve sustainable, long-term change and an overall healthier outlook on progress, we recommend focusing on these three key areas together, not just one metric alone.
          </p>
        </Card>
      </div>
    </section>
  );
}
