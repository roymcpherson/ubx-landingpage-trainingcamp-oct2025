import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function TrainingCampOverview() {
  const inclusions = [
    "6 week gym membership and training program",
    "Fitness benchmarks to track progress",
    "Body composition analysis (2 scans)",
    "Coach support and guidance",
    "Sports nutritionist support",
    "Weekly meal plans",
    "Recipes and shopping lists",
    "Training Camp app subscription",
    "Online UBX Training Camp forum",
    "50% off boxing gloves and wraps",
    "50% off MyZone heart rate monitor",
    "Unlimited coach-led sessions",
    "Access to mid-camp fitness challenge",
    "End-of-camp Fight Night celebration",
    "Chance to win Bali Boxing Retreat",
  ];

  return (
    <section id="training-camp" className="py-20 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-black mb-6">
            WHAT IS THE TRAINING CAMP?
          </h2>
          <p className="text-xl text-background/90 max-w-4xl mx-auto leading-relaxed">
            The UBX Training Camp is a coach-led, community-powered six week challenge designed to help people of all fitness levels push through their limits and achieve things they never thought possible.
          </p>
        </div>

        <Card className="p-8 md:p-12 bg-background text-foreground max-w-5xl mx-auto">
          <h3 className="text-3xl font-display font-bold mb-8 text-center">
            What's Included
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {inclusions.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3"
                data-testid={`inclusion-${index}`}
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                  <Check className="h-4 w-4 text-primary" />
                </div>
                <span className="text-foreground leading-relaxed">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-primary/5 rounded-lg border-l-4 border-primary">
            <p className="text-lg font-semibold text-center">
              During the challenge, members get access to a world-class boxing and strength training program, nutrition guidance and full community support. All designed to maximize enjoyment and results.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
