import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";
import CTASection from "@/components/CTASection";

export default function TrainingCampOverview() {
  const inclusions = [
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
    <section id="training-camp" className="py-12 sm:py-16 lg:py-20 bg-foreground text-background scroll-mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-4 sm:mb-6 px-2">
            WHAT IS THE TRAINING CAMP?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-background/90 max-w-4xl mx-auto leading-relaxed px-4">
            The UBX Training Camp is a coach-led, community-powered six week challenge designed to help people of all fitness levels push through their limits and achieve things they never thought possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr,300px] gap-8 max-w-6xl mx-auto items-stretch">
          <Card className="p-8 md:p-12 bg-background text-foreground flex flex-col">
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
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-background flex items-center justify-center mt-0.5 border-2 border-green-accent">
                    <Check className="h-4 w-4 text-foreground" />
                  </div>
                  <span className="text-foreground leading-relaxed">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-12">
              <div className="max-w-lg mx-auto p-6 bg-primary/5 rounded-lg border-l-4 border-primary">
                <p className="text-2xl font-black text-center mb-2">
                  // RETHINK IMPOSSIBLE
                </p>
                <p className="text-lg font-bold text-center">
                  Achieve Results You Never Thought Possible!
                </p>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden border-card-border bg-background lg:sticky lg:top-24">
            <div className="relative w-full" style={{ paddingBottom: '177.92%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/knxkf9qj_vg"
                title="UBX Co-Founder and Head of Boxing, Danny Green, breaks down what Training Camp is all about."
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                data-testid="video-training-camp-short"
              />
            </div>
            <div className="p-4 bg-background text-center">
              <p className="text-sm text-muted-foreground font-semibold">
                Danny Green explains Training Camp
              </p>
            </div>
          </Card>
        </div>

        <CTASection 
          variant="dark"
          title="All This For Just $299"
          subtitle="Secure your spot today and join the challenge when it kicks off October 27th."
        />
      </div>
    </section>
  );
}
