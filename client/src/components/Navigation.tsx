import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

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
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-display font-black text-background">UBX</h1>
            <span className="text-sm text-background/70 hidden sm:block">South Brisbane</span>
          </div>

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
              Training Camp
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-sm text-background/80 hover:text-background transition-colors"
              data-testid="link-pricing"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-sm text-background/80 hover:text-background transition-colors"
              data-testid="link-testimonials"
            >
              Success Stories
            </button>
            <Button
              onClick={() => scrollToSection("book-trial")}
              className="bg-primary text-primary-foreground"
              data-testid="button-book-trial-nav"
            >
              Book Free Trial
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
              Training Camp
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="block w-full text-left text-background/80 hover:text-background py-2"
              data-testid="link-mobile-pricing"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="block w-full text-left text-background/80 hover:text-background py-2"
              data-testid="link-mobile-testimonials"
            >
              Success Stories
            </button>
            <Button
              onClick={() => scrollToSection("book-trial")}
              className="w-full bg-primary text-primary-foreground"
              data-testid="button-book-trial-mobile"
            >
              Book Free Trial
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
