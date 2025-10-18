import { Card } from "@/components/ui/card";
import { Heart, Trophy, TrendingUp, Target } from "lucide-react";
import myzoneImage from '@assets/image_1760773404385.png';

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
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            MYZONE HEART RATE TRACKING
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Myzone HR belts are a great tool for maximizing and optimizing your output in every workout.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <Card
                  key={index}
                  className="p-6 border-card-border text-center hover:shadow-lg transition-shadow"
                  data-testid={`myzone-benefit-${index}`}
                >
                  <div className="w-14 h-14 rounded-xl bg-background flex items-center justify-center mx-auto mb-4 border-2 border-green-accent">
                    <benefit.icon className="h-7 w-7 text-foreground" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <img
              src={myzoneImage}
              alt="Myzone app interface showing home feed, live heart rate tracking, and social connections"
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="img-myzone"
            />
          </div>
        </div>

        <Card className="p-6 sm:p-8 bg-primary/5 border-l-4 border-primary max-w-4xl mx-auto" data-testid="card-myzone-offer">
          <h3 className="text-xl sm:text-2xl font-display font-bold mb-3 sm:mb-4">
            50% Off MyZone Heart Rate Monitor
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            As part of the 6 Week Training Camp, you'll receive 50% off a MyZone Heart Rate Monitor. Track your progress, compete with friends, and ensure every workout counts towards your goals. Your MyZone data integrates seamlessly with the Training Camp app for complete progress tracking.
          </p>
        </Card>
      </div>
    </section>
  );
}
