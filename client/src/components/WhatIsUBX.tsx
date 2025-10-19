import { Card } from "@/components/ui/card";
import CTASection from "@/components/CTASection";
import gymImage from '@assets/image_1760760774047.png';
import boxingGlovesIcon from '@assets/ChatGPT Image Oct 18, 2025, 02_46_19 PM_1760762803267.png';
import clockIcon from '@assets/ChatGPT Image Oct 18, 2025, 02_50_33 PM_1760763057602.png';
import heartPulseIcon from '@assets/ChatGPT Image Oct 18, 2025, 02_55_55 PM_1760763371459.png';
import flexedArmIcon from '@assets/ChatGPT Image Oct 18, 2025, 02_54_10 PM_1760763267043.png';

export default function WhatIsUBX() {
  const steps = [
    {
      number: "1",
      title: "Arrive When You Want",
      description: "No class timetables. Start your workout when it suits you. Warm up and get ready for 12 x 3-minute rounds.",
      iconSrc: boxingGlovesIcon,
    },
    {
      number: "2",
      title: "Choose Your Round",
      description: "Find your exercises on the Coaching Screen and get ready to move. Boxing or strength - you decide.",
      iconSrc: clockIcon,
    },
    {
      number: "3",
      title: "Get Moving",
      description: "Boxing rounds = bagwork or padwork. Strength rounds = function and form. Push your limits.",
      iconSrc: heartPulseIcon,
    },
    {
      number: "4",
      title: "Fist Bump, You're Done",
      description: "Complete all 12 rounds and enjoy that endorphin rush. You've earned it.",
      iconSrc: flexedArmIcon,
    },
  ];

  return (
    <section id="what-is-ubx" className="pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 lg:pb-12 bg-background scroll-mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            BOXING IS FOR EVERYONE
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Welcome to UBX - where flexible training meets incredible results. No timetables, no stress, just you and your goals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-10 sm:mb-12 lg:mb-16">
          <div>
            <img
              src={gymImage}
              alt="UBX Training Facility"
              className="rounded-xl shadow-2xl w-full"
              data-testid="img-gym-interior"
            />
          </div>

          <div className="space-y-6 sm:space-y-8">
            {steps.map((step, idx) => (
              <div key={step.number} className="flex gap-3 sm:gap-4" data-testid={`step-${step.number}`}>
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center">
                    <img 
                      src={step.iconSrc} 
                      alt="" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">{step.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Card className="p-8 bg-card border-card-border">
          <h3 className="text-2xl font-display font-bold mb-6 text-center">Why Boxing Works</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-display font-black text-primary mb-2">Full Body</div>
              <p className="text-sm text-muted-foreground">
                Engage every muscle group with dynamic movements that build strength and endurance
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-black text-primary mb-2">High Impact</div>
              <p className="text-sm text-muted-foreground">
                Burn calories fast with intense cardio that keeps your heart rate elevated
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-black text-primary mb-2">Mind & Body</div>
              <p className="text-sm text-muted-foreground">
                Release stress, boost confidence, and sharpen mental focus with every session
              </p>
            </div>
          </div>
        </Card>

        <CTASection 
          title="Ready to Transform Your Fitness?"
          subtitle="Join the 6 Week Training Camp and discover why boxing training works for everyone."
        />
      </div>
    </section>
  );
}
