import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Plane, Hotel, Utensils, Dumbbell } from "lucide-react";
import baliImage from '@assets/generated_images/Bali_retreat_prize_26d9140b.png';

export default function PrizeSection() {
  const prizeIncludes = [
    { icon: Hotel, text: "Accommodation (6 nights, 7 days)" },
    { icon: Plane, text: "Airport pickup and drop offs" },
    { icon: Utensils, text: "Daily breakfast" },
    { icon: Dumbbell, text: "Pad Bros Boxing Workouts for all experience levels" },
    { icon: Dumbbell, text: "Membership to Soma Fight Club" },
    { icon: Dumbbell, text: "Access to recovery ice bath and sauna" },
    { icon: Utensils, text: "Welcome dinner party" },
    { icon: Plane, text: "Flight vouchers*" },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary text-primary-foreground px-4 py-2">
            THE PRIZE
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-display font-black mb-4">
            WIN A BALI BOXING RETREAT
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join for your chance to win a 7-day Bali Boxing Retreat Experience in collaboration with Padbros.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={baliImage}
              alt="Bali Boxing Retreat"
              className="rounded-2xl shadow-2xl w-full"
              data-testid="img-bali-prize"
            />
          </div>

          <div>
            <Card className="p-8 border-card-border">
              <div className="flex items-center gap-3 mb-6">
                <Trophy className="h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-2xl font-display font-bold">The Prize Includes</h3>
                  <p className="text-sm text-muted-foreground">Retreat Date: March 28 - April 3, 2026</p>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {prizeIncludes.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                    data-testid={`prize-item-${index}`}
                  >
                    <item.icon className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-primary/10 rounded-lg border-l-4 border-primary">
                <p className="text-2xl font-display font-bold text-primary mb-2">
                  Valued at over $4000 AUD per winner
                </p>
                <p className="text-sm text-muted-foreground">
                  Whether you're just starting out or already throwing combos, this immersive experience covers training at Soma Fight Club, daily workouts & recovery sessions, accommodation, healthy meals + so much more.
                </p>
              </div>

              <p className="text-xs text-muted-foreground mt-6">
                *Terms and Conditions Apply. Full details available upon registration.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
