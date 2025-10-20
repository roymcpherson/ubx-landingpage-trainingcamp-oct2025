import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import chevronIcon from '@assets/ubx_white_chevron_1760847193190.png';
import ReactPixel from "react-facebook-pixel";

export default function PricingSection() {
  const benefits = [
    "Just $299 upfront for the 6 week Challenge",
    "2 x FREE body composition scans (valued at $50)",
    "50% off Gloves & Wraps",
    "50% off MyZone Heart Rate Monitor",
    "FREE access to Meal Plans & Training Apps",
    "UNLIMITED Coach Led sessions",
    "New workout daily",
    "Meet an amazing community of like-minded people",
    "Support to reach your goals - shred fat, gain muscle, build skills, get fit and strong fast!",
    "Great Prizes to be won in a variety of categories",
  ];

  const scrollToBooking = () => {
    try {
      ReactPixel.track('InitiateCheckout', {
        content_name: 'Pricing Section CTA',
        content_category: 'Pricing',
        value: 299,
        currency: 'AUD'
      });
    } catch (error) {
      console.error('Pixel tracking error:', error);
    }
    const element = document.getElementById("book-trial");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-20 bg-foreground text-background scroll-mt-0">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 bg-background/10 text-background px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4 border border-background/20">
            <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-current" />
            <span className="text-xs sm:text-sm font-semibold">LIMITED TIME OFFER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            6 WEEK CHALLENGE
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-background/80 px-4">
            Interested in a 6 week strategy for results?
          </p>
        </div>

        <Card className="p-6 sm:p-8 lg:p-12 bg-background text-foreground border-4 border-primary/20">
          <div className="text-center mb-8">
            <div className="text-6xl font-display font-black text-primary mb-2">
              $299
            </div>
            <p className="text-xl font-semibold text-muted-foreground">
              6 Week Challenge Membership
            </p>
            <div className="mt-4 p-4 bg-green-accent/10 rounded-lg inline-block border-l-4 border-green-accent">
              <p className="text-lg font-bold text-green-accent">
                All-Inclusive 6 Week Program!
              </p>
            </div>
          </div>

          <div className="space-y-3 mb-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-3"
                data-testid={`benefit-${index}`}
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-background flex items-center justify-center mt-0.5 border-2 border-green-accent">
                  <Check className="h-4 w-4 text-foreground" />
                </div>
                <span className="leading-relaxed">{benefit}</span>
              </div>
            ))}
          </div>

          <Button
            size="lg"
            onClick={scrollToBooking}
            className="w-full bg-green-accent text-green-accent-foreground hover:bg-green-accent/90 text-lg py-6 font-bold border-0 flex items-center justify-center gap-2"
            data-testid="button-join-now-pricing"
          >
            <img src={chevronIcon} alt="" className="h-5 w-5 rotate-90" />
            IT STARTS NOW
          </Button>

          <div className="mt-6 pt-6 border-t border-border space-y-2 text-sm text-muted-foreground">
            <p>After Dec 8th: Optional Unlimited Membership at $58/week</p>
            <p>Extended Access available for $5 per week extra = 4am - 10pm 7 days</p>
            <p className="font-semibold">*Open to anyone who has not been a member in 2025!</p>
          </div>
        </Card>
      </div>
    </section>
  );
}
