import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import heroImage from '@assets/image_1760763852375_1760911962262.png';
import heroTitle from '@assets/ChatGPT Image Oct 18, 2025, 05_59_23 PM_1760774383375.png';
import chevronIcon from '@assets/ubx_white_chevron_1760847193190.png';
import ReactPixel from "react-facebook-pixel";

export default function HeroSection() {
  const scrollToBooking = () => {
    try {
      ReactPixel.track('InitiateCheckout', {
        content_name: 'Hero CTA Button',
        content_category: 'Hero Section'
      });
    } catch (error) {
      console.error('Pixel tracking error:', error);
    }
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
    <section className="relative h-[90vh] min-h-[550px] sm:min-h-[600px] flex items-start sm:items-center justify-center overflow-hidden bg-neutral-800">
      <img
        src={heroImage}
        alt="UBX Training"
        className="absolute inset-0 w-full h-full object-cover object-[65%_center] sm:object-center"
        {...({ fetchpriority: "high" } as React.ImgHTMLAttributes<HTMLImageElement>)}
        loading="eager"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/50 to-foreground/30" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center text-background pt-8 sm:pt-0 pb-4">
        <img
          src={heroTitle}
          alt="Training UBX Camp"
          className="w-full max-w-md sm:max-w-lg mx-auto mt-16 mb-4 sm:mb-6 px-4"
          data-testid="img-hero-title"
        />

        <div className="inline-flex items-center gap-2 bg-background/10 text-background px-3 py-1.5 rounded-full mb-1 text-xs font-semibold border border-background/20 backdrop-blur-sm -mt-4 sm:-mt-6">
          <Calendar className="h-3 w-3" />
          <span className="hidden xs:inline">Starting October 27th, 2025</span>
          <span className="xs:hidden">Oct 27, 2025</span>
        </div>

        <p className="text-sm xs:text-base sm:text-lg font-bold mb-1 text-background/95">
          // RETHINK IMPOSSIBLE
        </p>

        <p className="text-xs xs:text-sm sm:text-base mb-3 max-w-2xl mx-auto text-background/90 leading-relaxed px-2">
          Transform your fitness with a coach-led, community-powered challenge combining boxing, strength training, and nutrition guidance.
        </p>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center items-center px-4">
          <Button
            onClick={scrollToBooking}
            className="w-full sm:w-auto bg-green-accent text-green-accent-foreground hover:bg-green-accent/90 px-5 sm:px-7 py-3 sm:py-4 text-sm sm:text-base font-bold group border-0 flex items-center justify-center gap-2"
            data-testid="button-join-now-hero"
          >
            <img src={chevronIcon} alt="" className="h-3 w-3 sm:h-4 sm:w-4 rotate-90" />
            JOIN NOW
          </Button>

          <Button
            variant="outline"
            onClick={scrollToLearnMore}
            className="w-full sm:w-auto border-2 border-background text-background bg-background/10 backdrop-blur-sm hover:bg-background hover:text-foreground px-5 sm:px-7 py-3 sm:py-4 text-sm sm:text-base font-semibold"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>

        <div className="mt-3 sm:mt-4 grid grid-cols-3 gap-2 xs:gap-3 sm:gap-4 max-w-xl sm:max-w-2xl mx-auto px-2">
          <div>
            <div className="text-xl xs:text-2xl sm:text-3xl font-display font-black text-background">$299</div>
            <div className="text-[10px] xs:text-xs sm:text-sm text-background/80 mt-0.5">6 Week Challenge</div>
          </div>
          <div>
            <div className="text-xl xs:text-2xl sm:text-3xl font-display font-black text-green-accent">TRAIN FREE</div>
            <div className="text-[10px] xs:text-xs sm:text-sm text-background/80 mt-0.5">Until Training Camp Kickoff</div>
          </div>
          <div>
            <div className="text-xl xs:text-2xl sm:text-3xl font-display font-black text-background">$4K+</div>
            <div className="text-[10px] xs:text-xs sm:text-sm text-background/80 mt-0.5">Bali Retreat Prize</div>
          </div>
        </div>
      </div>
    </section>
  );
}
