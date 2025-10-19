import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Plane, Hotel, Utensils, Dumbbell } from "lucide-react";
import baliImage from '@assets/image_1760757267680.png';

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
    <section id="prize" className="py-12 sm:py-16 lg:py-20 bg-muted/30 scroll-mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <Badge className="mb-3 sm:mb-4 bg-primary text-primary-foreground px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm">
            THE PRIZE
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            WIN A BALI BOXING RETREAT
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Join for your chance to win a 7-day Bali Boxing Retreat Experience in collaboration with Padbros.
          </p>
        </div>

        <div className="mb-8 sm:mb-10 lg:mb-12">
          <img
            src={baliImage}
            alt="Bali Boxing Retreat"
            className="rounded-2xl shadow-2xl w-full max-w-5xl mx-auto"
            data-testid="img-bali-prize"
          />
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 border-card-border">
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="h-10 w-10 text-green-accent" />
              <div>
                <h3 className="text-3xl font-display font-bold">The Prize Includes</h3>
                <p className="text-sm text-muted-foreground">Retreat Date: March 28 - April 3, 2026</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {prizeIncludes.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                  data-testid={`prize-item-${index}`}
                >
                  <item.icon className="h-5 w-5 text-green-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-green-accent/10 rounded-lg border-l-4 border-green-accent">
              <p className="text-2xl font-display font-bold text-green-accent mb-2">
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
    </section>
  );
}
