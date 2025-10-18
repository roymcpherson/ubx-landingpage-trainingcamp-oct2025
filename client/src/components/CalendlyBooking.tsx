import { Card } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export default function CalendlyBooking() {
  return (
    <section id="book-trial" className="py-20 bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-accent text-green-accent-foreground px-4 py-2 rounded-full mb-4">
            <Calendar className="h-4 w-4" />
            <span className="text-sm font-semibold">BOOK NOW</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-black mb-4">
            BOOK YOUR FREE TRIAL
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience UBX South Brisbane for yourself. Choose a time that works for you.
          </p>
        </div>

        <Card className="p-8 border-card-border">
          <div className="bg-muted/30 rounded-lg p-12 text-center">
            <Calendar className="h-16 w-16 mx-auto mb-4 text-green-accent" />
            <h3 className="text-2xl font-display font-bold mb-2">Calendly Booking Widget</h3>
            <p className="text-muted-foreground mb-4">
              Integration placeholder - Connect your Calendly account to enable live booking
            </p>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>Your Calendly widget will appear here</p>
              <p>Visitors can select their preferred time slot</p>
              <p>Automatic confirmation emails will be sent</p>
            </div>
          </div>
        </Card>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Can't find a suitable time? Call us at <a href="tel:+61450092135" className="text-green-accent hover:underline">+61 450 092 135</a></p>
          <p>or email <a href="mailto:southbank@ubxtraining.com.au" className="text-green-accent hover:underline">southbank@ubxtraining.com.au</a></p>
        </div>
      </div>
    </section>
  );
}
