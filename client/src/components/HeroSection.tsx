import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import heroImage from '@assets/image_1760763852375.png';
import heroTitle from '@assets/ChatGPT Image Oct 18, 2025, 05_59_23 PM_1760774383375.png';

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
    <section className="relative h-[90vh] min-h-[550px] sm:min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-[65%_center] sm:bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/50 to-foreground/30" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center text-background">
        <div className="inline-flex items-center gap-2 bg-background/10 text-background px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4 text-xs sm:text-sm font-semibold border border-background/20 backdrop-blur-sm">
          <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
          <span className="hidden xs:inline">Starting October 27th, 2025</span>
          <span className="xs:hidden">Oct 27, 2025</span>
        </div>

        <img
          src={heroTitle}
          alt="Training UBX Camp"
          className="w-full max-w-xl sm:max-w-2xl mx-auto mb-2 sm:mb-3 px-4"
          data-testid="img-hero-title"
        />

        <p className="text-base xs:text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-background/95">
          RETHINK IMPOSSIBLE
        </p>

        <p className="text-sm sm:text-base lg:text-lg mb-5 sm:mb-6 max-w-2xl mx-auto text-background/90 leading-relaxed px-2">
          Transform your fitness with a coach-led, community-powered challenge combining boxing, strength training, and nutrition guidance.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
          <Button
            size="lg"
            onClick={scrollToBooking}
            className="w-full sm:w-auto bg-green-accent text-green-accent-foreground hover:bg-green-accent/90 px-6 sm:px-8 py-4 sm:py-5 text-base sm:text-lg font-bold group border-0"
            data-testid="button-book-trial-hero"
          >
            Book Your Free Trial
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={scrollToLearnMore}
            className="w-full sm:w-auto border-2 border-background text-background bg-background/10 backdrop-blur-sm hover:bg-background hover:text-foreground px-6 sm:px-8 py-4 sm:py-5 text-base sm:text-lg font-semibold"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>

        <div className="mt-5 sm:mt-6 grid grid-cols-3 gap-3 xs:gap-4 sm:gap-6 max-w-2xl mx-auto px-2">
          <div>
            <div className="text-2xl xs:text-3xl sm:text-4xl font-display font-black text-background">$299</div>
            <div className="text-xs sm:text-sm text-background/80 mt-0.5 sm:mt-1">6 Week Challenge</div>
          </div>
          <div>
            <div className="text-2xl xs:text-3xl sm:text-4xl font-display font-black text-green-accent">FREE</div>
            <div className="text-xs sm:text-sm text-background/80 mt-0.5 sm:mt-1">Train Until Oct 27</div>
          </div>
          <div>
            <div className="text-2xl xs:text-3xl sm:text-4xl font-display font-black text-background">$4K+</div>
            <div className="text-xs sm:text-sm text-background/80 mt-0.5 sm:mt-1">Bali Retreat Prize</div>
          </div>
        </div>
      </div>
    </section>
  );
}
