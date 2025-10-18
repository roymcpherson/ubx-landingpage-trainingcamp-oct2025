import { Card } from "@/components/ui/card";
import chevronIcon from '@assets/ubx_dark_grey_outline_chevron_1760759601904.png';

export default function TrainingPhases() {
  const phases = [
    {
      name: "BASE",
      phaseNumber: "01",
      weeks: "WK01 + WK02",
      description: "Full-body movements with high reps, longer durations, limited recovery and intentionally dramatic tempo changes to quickly boost your fitness level.",
      exercises: ["Row & Bike Sprints", "Full Makers", "Battle Ropes"],
    },
    {
      name: "STRENGTH",
      phaseNumber: "02",
      weeks: "WK03 + WK04",
      description: "Reps drop and weight increases for targeted muscular development, enforcing greater control in major movements and increased range.",
      exercises: ["Bent Over Row", "Weighted Squats", "Chest Press"],
    },
    {
      name: "POWER",
      phaseNumber: "03",
      weeks: "WK05 + WK06",
      description: "Strength and speed are combined to create higher outputs through explosive movement and quicker transitions.",
      exercises: ["Clean & Press", "Box Jumps", "Burpees"],
    },
  ];

  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-20 left-0 opacity-5">
        <img src={chevronIcon} alt="" className="w-32 h-32" />
      </div>
      <div className="absolute bottom-20 right-0 opacity-5">
        <img src={chevronIcon} alt="" className="w-32 h-32" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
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
              className="p-8 border-card-border bg-background shadow-lg hover:shadow-xl transition-shadow"
              data-testid={`phase-${index + 1}`}
            >
              <div className="mb-6">
                <h3 
                  className="text-5xl font-display font-black mb-1"
                  style={{
                    WebkitTextStroke: '2px currentColor',
                    WebkitTextFillColor: 'transparent',
                    color: '#000'
                  }}
                >
                  {phase.name}
                </h3>
                <p className="text-xs font-semibold text-muted-foreground tracking-wider">
                  TRAINING PHASE {phase.phaseNumber}
                </p>
              </div>
              
              <h4 className="text-xl font-display font-black mb-4">{phase.weeks}</h4>
              
              <p className="text-foreground mb-6 leading-relaxed text-sm">
                {phase.description}
              </p>
              
              <div>
                <p className="text-sm font-bold mb-3">Exercises include:</p>
                <ul className="space-y-2">
                  {phase.exercises.map((exercise, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-foreground font-bold mt-0.5">+</span>
                      <span>{exercise}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 flex items-center justify-center gap-6 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-16 h-1 bg-foreground rounded" />
            <span className="text-sm font-semibold">Base</span>
          </div>
          <img src={chevronIcon} alt="" className="w-4 h-4 opacity-40" />
          <div className="flex items-center gap-3">
            <div className="w-16 h-1 bg-foreground rounded" />
            <span className="text-sm font-semibold">Strength</span>
          </div>
          <img src={chevronIcon} alt="" className="w-4 h-4 opacity-40" />
          <div className="flex items-center gap-3">
            <div className="w-16 h-1 bg-foreground rounded" />
            <span className="text-sm font-semibold">Power</span>
          </div>
        </div>
      </div>
    </section>
  );
}
