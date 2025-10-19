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
    <section id="training-phases" className="py-12 sm:py-16 lg:py-20 bg-muted/30 relative overflow-hidden scroll-mt-0">
      <div className="absolute top-20 left-0 opacity-5">
        <img src={chevronIcon} alt="" className="w-32 h-32" />
      </div>
      <div className="absolute bottom-20 right-0 opacity-5">
        <img src={chevronIcon} alt="" className="w-32 h-32" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            TRAINING PHASES
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Your 6-week journey is scientifically designed to progress through three distinct phases, each building on the last.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {phases.map((phase, index) => (
            <Card
              key={index}
              className="p-6 sm:p-8 border-card-border bg-background shadow-lg hover:shadow-xl transition-shadow"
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

        <div className="mt-12 sm:mt-16 lg:mt-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-6 sm:mb-8">
              <h3 className="text-2xl sm:text-3xl font-display font-black mb-2">
                The Science Behind UBX Training
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Brad Harrington explains the UBX Training Cycle methodology
              </p>
            </div>
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }} data-testid="video-training-cycle">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg shadow-xl"
                src="https://www.youtube.com/embed/I1h1NW7zU60"
                title="The UBX Training Cycle with Brad Harrington"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
