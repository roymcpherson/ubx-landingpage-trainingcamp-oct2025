import { Card } from "@/components/ui/card";
import { Heart, Trophy, TrendingUp, Target } from "lucide-react";

export default function MyZoneSection() {
  const benefits = [
    {
      icon: Heart,
      title: "Track Your MEPs",
      description: "Earn Myzone Effort Points to quantify your workout intensity and track your output in real-time.",
    },
    {
      icon: Trophy,
      title: "Club Leaderboard",
      description: "Earn a ranking on the club leaderboard and compete against other Myzone users for added motivation.",
    },
    {
      icon: TrendingUp,
      title: "Club Challenges",
      description: "Participate in club challenges and push further in every workout with round challenges.",
    },
    {
      icon: Target,
      title: "Optimize Output",
      description: "Use your belt to maximize and optimize your output in every workout, ensuring you're always in your target heart rate zone.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-black mb-4">
            MYZONE HEART RATE TRACKING
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Myzone HR belts are a great tool for maximizing and optimizing your output in every workout.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="p-6 border-card-border text-center hover:shadow-lg transition-shadow"
              data-testid={`myzone-benefit-${index}`}
            >
              <div className={`w-14 h-14 rounded-xl ${index % 2 === 1 ? 'bg-green-accent/10' : 'bg-foreground/10'} flex items-center justify-center mx-auto mb-4`}>
                <benefit.icon className={`h-7 w-7 ${index % 2 === 1 ? 'text-green-accent' : 'text-foreground'}`} />
              </div>
              <h3 className="text-lg font-bold mb-3">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>

        <Card className="p-8 bg-primary/5 border-l-4 border-primary max-w-4xl mx-auto">
          <h3 className="text-2xl font-display font-bold mb-4">
            50% Off MyZone Heart Rate Monitor
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            As part of the 6 Week Training Camp, you'll receive 50% off a MyZone Heart Rate Monitor. Track your progress, compete with friends, and ensure every workout counts towards your goals. Your MyZone data integrates seamlessly with the Training Camp app for complete progress tracking.
          </p>
        </Card>
      </div>
    </section>
  );
}
