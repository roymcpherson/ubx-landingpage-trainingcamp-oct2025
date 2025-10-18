import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  variant?: "default" | "light" | "dark";
  title?: string;
  subtitle?: string;
}

export default function CTASection({ 
  variant = "default",
  title = "Ready to Transform Your Fitness?",
  subtitle = "Join the 6 Week Training Camp starting October 27th and get a FREE trial until then."
}: CTASectionProps) {
  const scrollToBooking = () => {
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
          className="bg-green-accent text-green-accent-foreground hover:bg-green-accent/90 px-8 py-6 text-lg font-bold group border-0"
          data-testid="button-book-trial-cta"
        >
          Book Your Free Trial
          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
}
