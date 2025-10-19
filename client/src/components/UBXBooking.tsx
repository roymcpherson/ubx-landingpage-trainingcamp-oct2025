import { Card } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import chevronIcon from '@assets/ubx_white_chevron_1760847193190.png';

export default function UBXBooking() {
  return (
    <section id="book-trial" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 bg-green-accent text-green-accent-foreground px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4">
            <img src={chevronIcon} alt="" className="h-3 w-3 sm:h-4 sm:w-4 rotate-90" />
            <span className="text-xs sm:text-sm font-semibold">IT STARTS NOW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2 flex items-center justify-center gap-2 sm:gap-3">
            <img src={chevronIcon} alt="" className="h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 rotate-90" />
            LET'S GET STARTED
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Sign up for the 6 Week Training Camp. Choose your start time and secure your spot.
          </p>
        </div>

        <Card className="p-4 sm:p-6 lg:p-8 border-card-border" data-testid="card-ubx-booking">
          <iframe
            src="https://ubxtraining.com/signup/SouthBank/553944"
            className="w-full border-0 rounded-md"
            style={{ minHeight: "800px", height: "800px" }}
            title="UBX Training Signup"
            data-testid="iframe-ubx-booking"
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
