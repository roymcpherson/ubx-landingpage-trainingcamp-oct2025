import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import heroImage from '@assets/generated_images/Hero_boxing_action_shot_ddd4702a.png';

export default function HeroSection() {
  const scrollToBooking = () => {
    const element = document.getElementById("book-trial");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToLearnMore = () => {
    const element = document.getElementById("what-is-ubx");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/50 to-foreground/30" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-background">
        <div className="inline-flex items-center gap-2 bg-background/10 text-background px-4 py-2 rounded-full mb-6 text-sm font-semibold border border-background/20 backdrop-blur-sm">
          <Calendar className="h-4 w-4" />
          Starting October 27th, 2025
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-black leading-tight mb-6">
          6 WEEK<br />TRAINING CAMP
        </h1>

        <p className="text-xl sm:text-2xl font-bold mb-4 text-background/95">
          RETHINK IMPOSSIBLE
        </p>

        <p className="text-lg sm:text-xl mb-10 max-w-3xl mx-auto text-background/90 leading-relaxed">
          Transform your fitness with a coach-led, community-powered challenge combining boxing, strength training, and nutrition guidance.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={scrollToBooking}
            className="bg-green-accent text-green-accent-foreground hover:bg-green-accent/90 px-8 py-6 text-lg font-bold group border-0"
            data-testid="button-book-trial-hero"
          >
            Book Your Free Trial
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={scrollToLearnMore}
            className="border-2 border-background text-background bg-background/10 backdrop-blur-sm hover:bg-background hover:text-foreground px-8 py-6 text-lg font-semibold"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div>
            <div className="text-3xl sm:text-4xl font-display font-black text-background">$299</div>
            <div className="text-sm text-background/80 mt-1">6 Week Challenge</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-display font-black text-green-accent">FREE</div>
            <div className="text-sm text-background/80 mt-1">Train Until Oct 27</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-display font-black text-background">$4K+</div>
            <div className="text-sm text-background/80 mt-1">Bali Retreat Prize</div>
          </div>
        </div>
      </div>
    </section>
  );
}
