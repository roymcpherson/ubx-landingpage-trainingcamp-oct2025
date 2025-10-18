import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function TrainingPhases() {
  const phases = [
    {
      name: "Base Phase",
      weeks: "WK01 + WK02",
      color: "bg-chart-1",
      description: "Full-body movements with high reps, longer durations, limited recovery and intentionally dramatic tempo changes to quickly boost your fitness level.",
      exercises: ["Row & Bike Sprints", "Full Makers", "Battle Ropes"],
    },
    {
      name: "Strength Phase",
      weeks: "WK03 + WK04",
      color: "bg-chart-2",
      description: "Reps drop and weight increases for targeted muscular development, enforcing greater control in major movements and increased range.",
      exercises: ["Bent Over Row", "Weighted Squats", "Chest Press"],
    },
    {
      name: "Power Phase",
      weeks: "WK05 + WK06",
      color: "bg-chart-4",
      description: "Strength and speed are combined to create higher outputs through explosive movement and quicker transitions.",
      exercises: ["Clean & Press", "Box Jumps", "Burpees"],
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-black mb-4">
            TRAINING PHASES
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your 6-week journey is scientifically designed to progress through three distinct phases, each building on the last.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {phases.map((phase, index) => (
            <Card
              key={index}
              className="p-8 border-card-border relative overflow-hidden"
              data-testid={`phase-${index + 1}`}
            >
              <div className={`absolute top-0 left-0 right-0 h-2 ${phase.color}`} />
              
              <Badge variant="secondary" className="mb-4">
                {phase.weeks}
              </Badge>
              
              <h3 className="text-2xl font-display font-bold mb-4">{phase.name}</h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {phase.description}
              </p>
              
              <div>
                <p className="text-sm font-semibold mb-3">Exercises include:</p>
                <div className="flex flex-wrap gap-2">
                  {phase.exercises.map((exercise, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {exercise}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-12 h-1 bg-chart-1 rounded" />
            <span className="text-sm text-muted-foreground">Base</span>
          </div>
          <div className="text-muted-foreground">→</div>
          <div className="flex items-center gap-2">
            <div className="w-12 h-1 bg-chart-2 rounded" />
            <span className="text-sm text-muted-foreground">Strength</span>
          </div>
          <div className="text-muted-foreground">→</div>
          <div className="flex items-center gap-2">
            <div className="w-12 h-1 bg-chart-4 rounded" />
            <span className="text-sm text-muted-foreground">Power</span>
          </div>
        </div>
      </div>
    </section>
  );
}
