import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export default function CalendlyBooking() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <section id="book-trial" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 bg-green-accent text-green-accent-foreground px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4">
            <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="text-xs sm:text-sm font-semibold">BOOK NOW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            BOOK YOUR FREE TRIAL
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Experience UBX South Brisbane for yourself. Choose a time that works for you.
          </p>
        </div>

        <Card className="p-4 sm:p-6 lg:p-8 border-card-border" data-testid="card-calendly">
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/ubxsouthbank/new-meeting?hide_event_type_details=1&primary_color=6fcc40"
            style={{ minWidth: "320px", height: "700px" }}
            data-testid="widget-calendly"
          />
        </Card>

        <div className="mt-6 sm:mt-8 text-center text-sm text-muted-foreground space-y-1">
          <p>
            Can't find a suitable time? Call us at{" "}
            <a
              href="tel:+61450092135"
              className="text-green-accent hover:underline"
              data-testid="link-phone"
            >
              +61 450 092 135
            </a>
          </p>
          <p>
            or email{" "}
            <a
              href="mailto:southbank@ubxtraining.com.au"
              className="text-green-accent hover:underline"
              data-testid="link-email"
            >
              southbank@ubxtraining.com.au
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
