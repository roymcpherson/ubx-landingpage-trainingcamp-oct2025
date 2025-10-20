import { Button } from "@/components/ui/button";
import chevronIcon from '@assets/ubx_white_chevron_1760847193190.png';
import ReactPixel from "react-facebook-pixel";

interface CTASectionProps {
  variant?: "default" | "light" | "dark";
  title?: string;
  subtitle?: string;
}

export default function CTASection({ 
  variant = "default",
  title = "Ready to Transform Your Fitness?",
  subtitle = "Join the 6 Week Training Camp starting October 27th. Book now to secure your spot."
}: CTASectionProps) {
  const scrollToBooking = () => {
    try {
      ReactPixel.track('InitiateCheckout', {
        content_name: 'CTA Button Click',
        content_category: 'Landing Page CTA'
      });
    } catch (error) {
      console.error('Pixel tracking error:', error);
    }
    const element = document.getElementById("book-trial");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const textClass = variant === "dark" 
    ? "text-background" 
    : "text-foreground";

  const subtitleClass = variant === "dark"
    ? "text-background/90"
    : "text-muted-foreground";

  return (
    <div className="py-12 sm:py-16 text-center">
      <div className="max-w-3xl mx-auto px-6">
        <h3 className={`text-3xl sm:text-4xl font-display font-black mb-4 ${textClass}`}>
          {title}
        </h3>
        <p className={`text-lg mb-8 ${subtitleClass}`}>
          {subtitle}
        </p>
        <Button
          size="lg"
          onClick={scrollToBooking}
          className="bg-green-accent text-green-accent-foreground hover:bg-green-accent/90 px-8 py-6 text-lg font-bold group border-0 inline-flex items-center justify-center gap-2 mx-auto"
          data-testid="button-lets-get-started-cta"
        >
          <img src={chevronIcon} alt="" className="h-5 w-5 rotate-90" />
          JOIN NOW
        </Button>
      </div>
    </div>
  );
}
