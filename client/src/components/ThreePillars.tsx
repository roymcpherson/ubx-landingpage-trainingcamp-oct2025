import { Card } from "@/components/ui/card";
import { Dumbbell, Apple, Brain } from "lucide-react";
import CTASection from "@/components/CTASection";

export default function ThreePillars() {
  const pillars = [
    {
      icon: Dumbbell,
      title: "TRAINING",
      points: [
        "Commit to at least 3 workouts a week",
        "Complete Fitness Benchmarks in WK01 and beat them in WK06",
        "Track your workouts via the app and Fight Card",
        "Incorporate active recovery",
        "Understanding our Training Phases",
      ],
    },
    {
      icon: Apple,
      title: "NUTRITION",
      points: [
        "Seasonal, balanced macro and micro-nutrient meal plan",
        "Average daily caloric intakes for Males and Females",
        "Choose from standard, vegan or vegetarian meal plan",
        "Weekly recipes and shopping lists",
        "Sports nutritionist guidance",
      ],
    },
    {
      icon: Brain,
      title: "MINDSET",
      points: [
        "Goal-Setting for short and long-term success",
        "Meditation techniques",
        "Mobility and flexibility focus",
        "Recovery strategies",
        "Journalling for self-reflection",
        "Online Facebook Group community",
      ],
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-4 sm:mb-6 px-2">
            OUR 3 PILLARS
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:gap-4 text-lg xs:text-xl sm:text-2xl lg:text-3xl font-display font-bold mb-4 sm:mb-6 px-2">
            <span>TRAINING</span>
            <span className="text-primary">+</span>
            <span>NUTRITION</span>
            <span className="text-primary">+</span>
            <span>MINDSET</span>
            <span className="text-primary">=</span>
            <span className="text-primary">RESULTS</span>
          </div>
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-3xl mx-auto px-4">
            Your goal is to focus on these 3 key pillars. Our team is here to support you, guide you, keep you motivated and help you stay accountable.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <Card
              key={index}
              className="p-6 border-card-border hover:shadow-xl transition-shadow"
              data-testid={`pillar-${pillar.title.toLowerCase()}`}
            >
              <div className="w-16 h-16 rounded-xl bg-background flex items-center justify-center mb-6 border-2 border-green-accent">
                <pillar.icon className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-6">{pillar.title}</h3>
              <ul className="space-y-3">
                {pillar.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-accent flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <CTASection 
          title="Commit to Your Transformation"
          subtitle="Training, Nutrition, and Mindset support all included in your 6 week journey."
        />
      </div>
    </section>
  );
}
