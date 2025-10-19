import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import ubxLogo from '@assets/ubx_logo_vert_white_png_1760757403616.png';
import chevronIcon from '@assets/ubx_white_chevron_1760847193190.png';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground/95 backdrop-blur-sm border-b border-border/20">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            data-testid="button-logo"
          >
            <img
              src={ubxLogo}
              alt="UBX Boxing + Strength"
              className="h-12 w-auto"
            />
            <span className="text-sm text-background/70 hidden sm:block font-semibold">South Brisbane</span>
          </button>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("what-is-ubx")}
              className="text-sm text-background/80 hover:text-background transition-colors"
              data-testid="link-what-is-ubx"
            >
              What is UBX
            </button>
            <button
              onClick={() => scrollToSection("training-camp")}
              className="text-sm text-background/80 hover:text-background transition-colors"
              data-testid="link-training-camp"
            >
              The Training Camp
            </button>
            <button
              onClick={() => scrollToSection("training-phases")}
              className="text-sm text-background/80 hover:text-background transition-colors"
              data-testid="link-training-phases"
            >
              The Science
            </button>
            <button
              onClick={() => scrollToSection("prize")}
              className="text-sm text-background/80 hover:text-background transition-colors"
              data-testid="link-prize"
            >
              The Prize
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-sm text-background/80 hover:text-background transition-colors"
              data-testid="link-pricing"
            >
              The Deal
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-sm text-background/80 hover:text-background transition-colors"
              data-testid="link-testimonials"
            >
              Success Stories
            </button>
            <button
              onClick={() => scrollToSection("location")}
              className="text-sm text-background/80 hover:text-background transition-colors"
              data-testid="link-location"
            >
              Contact Us
            </button>
            <Button
              onClick={() => scrollToSection("book-trial")}
              className="bg-green-accent text-green-accent-foreground hover:bg-green-accent/90 border-0 flex items-center gap-1.5"
              data-testid="button-join-now-nav"
            >
              <img src={chevronIcon} alt="" className="h-3.5 w-3.5 rotate-90" />
              JOIN NOW
            </Button>
          </div>

          <button
            className="md:hidden text-background"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <button
              onClick={() => scrollToSection("what-is-ubx")}
              className="block w-full text-left text-background/80 hover:text-background py-2"
              data-testid="link-mobile-what-is-ubx"
            >
              What is UBX
            </button>
            <button
              onClick={() => scrollToSection("training-camp")}
              className="block w-full text-left text-background/80 hover:text-background py-2"
              data-testid="link-mobile-training-camp"
            >
              The Training Camp
            </button>
            <button
              onClick={() => scrollToSection("training-phases")}
              className="block w-full text-left text-background/80 hover:text-background py-2"
              data-testid="link-mobile-training-phases"
            >
              The Science
            </button>
            <button
              onClick={() => scrollToSection("prize")}
              className="block w-full text-left text-background/80 hover:text-background py-2"
              data-testid="link-mobile-prize"
            >
              The Prize
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="block w-full text-left text-background/80 hover:text-background py-2"
              data-testid="link-mobile-pricing"
            >
              The Deal
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="block w-full text-left text-background/80 hover:text-background py-2"
              data-testid="link-mobile-testimonials"
            >
              Success Stories
            </button>
            <button
              onClick={() => scrollToSection("location")}
              className="block w-full text-left text-background/80 hover:text-background py-2"
              data-testid="link-mobile-location"
            >
              Contact Us
            </button>
            <Button
              onClick={() => scrollToSection("book-trial")}
              className="w-full bg-green-accent text-green-accent-foreground hover:bg-green-accent/90 border-0 flex items-center justify-center gap-2"
              data-testid="button-join-now-mobile"
            >
              <img src={chevronIcon} alt="" className="h-3.5 w-3.5 rotate-90" />
              JOIN NOW
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
