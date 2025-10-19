import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Timer, Activity, Zap } from "lucide-react";
import rowImage from '@assets/image_1760848805312.png';
import medBallImage from '@assets/image_1760849283729.png';
import skiErgImage from '@assets/image_1760849078438.png';

export default function BenchmarkExercises() {
  const benchmarks = [
    {
      icon: Zap,
      category: "POWER ENDURANCE",
      title: "Row",
      duration: "30 Seconds",
      equipment: "Rower",
      goal: "Max Calories",
      image: rowImage,
      color: "bg-green-accent",
    },
    {
      icon: Activity,
      category: "MUSCULAR ENDURANCE",
      title: "Medicine Ball Circuit",
      duration: "3 Minutes",
      equipment: "Medicine Ball (9kg Female / 12kg Male)",
      goal: "Max Reps",
      details: "10 Depth Squats, 10 Hand Release Push Ups, 10 Atomic Sit Ups",
      image: medBallImage,
      color: "bg-green-accent",
      objectPosition: "center 30%",
    },
    {
      icon: Timer,
      category: "ANAEROBIC CONDITIONING",
      title: "Ski Erg",
      duration: "1 Minute 20 Seconds",
      equipment: "Ski Erg",
      goal: "Max Distance",
      image: skiErgImage,
      color: "bg-green-accent",
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            BENCHMARK EXERCISES
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Complete these benchmarks in Week 1 and Week 6 to track your incredible progression and compete against fellow members.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benchmarks.map((benchmark, index) => (
            <Card
              key={index}
              className="overflow-hidden border-card-border hover:shadow-2xl transition-all"
              data-testid={`benchmark-${index}`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={benchmark.image}
                  alt={benchmark.title}
                  className="w-full h-full object-cover"
                  style={benchmark.objectPosition ? { objectPosition: benchmark.objectPosition } : undefined}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge className={`${benchmark.color} text-background mb-2`}>
                    {benchmark.category}
                  </Badge>
                  <h3 className="text-2xl font-display font-bold text-background">
                    {benchmark.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <benchmark.icon className="h-5 w-5 text-green-accent" />
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="font-semibold">{benchmark.duration}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Equipment</p>
                  <p className="font-semibold text-sm">{benchmark.equipment}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Goal</p>
                  <p className="font-bold text-lg text-green-accent">{benchmark.goal}</p>
                </div>

                {benchmark.details && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">{benchmark.details}</p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-12 p-6 bg-background border-card-border">
          <p className="text-center text-muted-foreground">
            Benchmark exercises are completed on the Sled Track round to track your progression. If you choose not to participate, alternative exercises will be available.
          </p>
        </Card>
      </div>
    </section>
  );
}
