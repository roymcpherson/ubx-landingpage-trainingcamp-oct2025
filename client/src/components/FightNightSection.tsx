import { Card } from "@/components/ui/card";
import { PartyPopper, Trophy, Star } from "lucide-react";

export default function FightNightSection() {
  const fightNightActivities = [
    "Complete your 'After' body composition scan",
    "Finalize your Training Camp App entries",
    "Revisit and celebrate achieving your goals",
    "Celebrate with your gym community",
    "Recognition for category winners",
    "Share your transformation story",
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 bg-background/10 text-background px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4 border border-background/20">
            <PartyPopper className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="text-xs sm:text-sm font-semibold">WEEK 7</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            FIGHT NIGHT CELEBRATION
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-background/80 max-w-3xl mx-auto px-4">
            Your challenge ends with celebration
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="p-8 bg-background text-foreground">
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="h-8 w-8 text-green-accent" />
              <h3 className="text-2xl font-display font-bold">The Moment You've Worked For</h3>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              "Fight Night" is symbolic of the moment a boxer steps into the ring ready to become a champion, confident in the work they've put into their training and nutrition, with a mind sharp and focused on their goals.
            </p>

            <div className="space-y-3">
              {fightNightActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                  data-testid={`fight-night-${index}`}
                >
                  <Star className="h-5 w-5 text-green-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{activity}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-green-accent/10 rounded-lg border-l-4 border-green-accent">
              <p className="font-semibold text-center">
                Sit back, relax, and enjoy your incredible results. You've earned this celebration!
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
