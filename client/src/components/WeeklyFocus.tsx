import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Trophy } from "lucide-react";
import chevronIcon from '@assets/ubx_black_chevron_1760761178070.png';

export default function WeeklyFocus() {
  const weeks = [
    {
      week: "WK00",
      title: "PREP PHASE",
      subtitle: "Your challenge begins with preparation",
      focuses: [
        { pillar: "PREPARATION", items: ["Complete body composition scan", "Set short and long-term goals", "Join the Facebook Group", "Prepare pantry and fridge", "Complete Fight Card", "Commit to 4+ workouts/week"] },
      ],
    },
    {
      week: "WK01",
      title: "Base Phase + Benchmarks",
      focuses: [
        { pillar: "TRAINING", items: ["Set challenging benchmarks to beat in WK06"] },
        { pillar: "NUTRITION", items: ["System Reboot: Introduce nutrient-dense foods into your diet"] },
        { pillar: "MINDSET", items: ["Focus: Explore meditation to maximize your focus"] },
      ],
    },
    {
      week: "WK02",
      title: "Base Phase Continued",
      focuses: [
        { pillar: "TRAINING", items: ["Prioritize warm up and cool down on workout days"] },
        { pillar: "NUTRITION", items: ["Fuel for Results: Be intentional with hydration"] },
        { pillar: "MINDSET", items: ["Mobilise: Commit to 3 mobility sessions to avoid injury"] },
      ],
    },
    {
      week: "WK03",
      title: "Strength Phase",
      focuses: [
        { pillar: "TRAINING", items: ["Lift heavier on all of your exercises"] },
        { pillar: "NUTRITION", items: ["Strong and Lean: Consider additional protein and carbs post-workout"] },
        { pillar: "MINDSET", items: ["Recharge: Dedicate time to a fun and relaxing activity"] },
      ],
    },
    {
      week: "WK04",
      title: "Strength Phase Continued",
      focuses: [
        { pillar: "TRAINING", items: ["Focus on correct form, technique, and tempo during heavy exercises"] },
        { pillar: "NUTRITION", items: ["Energy Replenish: Calculate your BMR and workout output, fuel your body"] },
        { pillar: "MINDSET", items: ["Recover: Ensure 7-8 hours of sleep daily"] },
      ],
    },
    {
      week: "WK05",
      title: "Power Phase",
      focuses: [
        { pillar: "TRAINING", items: ["Move continuously and focus on explosive movement"] },
        { pillar: "NUTRITION", items: ["Peak Nutrition: Pay attention to portion control and nutritional balance"] },
        { pillar: "MINDSET", items: ["Reflection: Begin journaling to reflect on your progress"] },
      ],
    },
    {
      week: "WK06",
      title: "Power Phase - Final Push",
      focuses: [
        { pillar: "TRAINING", items: ["SMASH your WK01 benchmark scores!"] },
        { pillar: "NUTRITION", items: ["The Final Cut: Stay consistent with meal plan, consider meal prep"] },
        { pillar: "MINDSET", items: ["A Winning Mindset: Stay focused and be proud of how far you've come"] },
      ],
    },
    {
      week: "WK07",
      title: "FIGHT NIGHT",
      subtitle: "Your challenge ends with celebration",
      focuses: [
        { pillar: "CELEBRATION", items: ["Complete 'After' body composition scan", "Finalize Training Camp App entries", "Revisit your goals", "Celebrate with your gym community", "Enjoy your results!"] },
      ],
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            YOUR WEEKLY JOURNEY
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Each week gives you a focus across each pillar to help you gradually adapt for sustainable, long-term change.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {weeks.map((week, index) => (
            <AccordionItem
              key={index}
              value={`week-${index}`}
              className="border border-card-border rounded-lg overflow-hidden"
              data-testid={`week-${week.week}`}
            >
              <AccordionTrigger 
                className="px-6 py-4 hover:no-underline hover:bg-muted/50"
                customIcon={
                  <img 
                    src={chevronIcon} 
                    alt="" 
                    className="h-5 w-5 shrink-0 transition-transform duration-200"
                  />
                }
              >
                <div className="flex items-center gap-4 text-left">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">{week.week}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{week.title}</h3>
                    {week.subtitle && (
                      <p className="text-sm text-muted-foreground">{week.subtitle}</p>
                    )}
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="space-y-4 pt-4">
                  {week.focuses.map((focus, i) => (
                    <Card key={i} className="p-4 bg-muted/30 border-0">
                      <h4 className="font-bold text-sm mb-3 text-foreground">{focus.pillar}</h4>
                      <ul className="space-y-2">
                        {focus.items.map((item, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm">
                            <span className="font-bold flex-shrink-0">+</span>
                            <span className="text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <Card className="mt-12 p-8 bg-primary/5 border-l-4 border-primary">
          <div className="flex items-start gap-4">
            <Trophy className="h-8 w-8 text-primary flex-shrink-0" />
            <div>
              <h3 className="text-xl font-bold mb-2">Your Training Camp Journey</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your Training Camp may be a 6 week challenge, but your journey is ongoing. The process begins with preparation and ends in celebration, then continues with long-term commitment and change.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
