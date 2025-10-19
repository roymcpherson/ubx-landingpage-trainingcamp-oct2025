import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

export default function LocationSection() {
  const openingHours = [
    { day: "Monday - Thursday", staffed: "5:30AM - 8:30AM, 4:00PM - 7:00PM", extended: "4:00AM - 10:00PM" },
    { day: "Friday", staffed: "5:30AM - 8:30AM", extended: "4:00AM - 10:00PM" },
    { day: "Saturday", staffed: "7:00AM - 10:00AM", extended: "4:00AM - 10:00PM" },
    { day: "Sunday", staffed: "Unstaffed", extended: "4:00AM - 10:00PM" },
  ];

  return (
    <section id="location" className="py-12 sm:py-16 lg:py-20 bg-muted/30 scroll-mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            VISIT UBX SOUTH BRISBANE
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground px-4">
            Located in the heart of South Bank
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          <Card className="p-6 sm:p-8 border-card-border">
            <h3 className="text-xl sm:text-2xl font-display font-bold mb-4 sm:mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold mb-1">Address</p>
                  <p className="text-muted-foreground">
                    38 Hope St, South Brisbane QLD 4101, Australia
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=-27.4731512,153.01626650000003"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm mt-1 inline-block"
                    data-testid="link-get-directions"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold mb-1">Phone</p>
                  <a
                    href="tel:+61450092135"
                    className="text-muted-foreground hover:text-primary"
                    data-testid="link-phone"
                  >
                    +61 450 092 135
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold mb-1">Email</p>
                  <a
                    href="mailto:southbank@ubxtraining.com.au"
                    className="text-muted-foreground hover:text-primary"
                    data-testid="link-email"
                  >
                    southbank@ubxtraining.com.au
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <p className="font-semibold mb-4">Follow Us</p>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                    data-testid="link-instagram"
                  >
                    <a
                      href="https://www.instagram.com/ubxsouthbank"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                    data-testid="link-facebook"
                  >
                    <a
                      href="https://www.facebook.com/ubxsouthbank"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Facebook className="h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 sm:p-8 border-card-border">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <h3 className="text-xl sm:text-2xl font-display font-bold">Opening Hours</h3>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div>
                <h4 className="font-semibold mb-2 sm:mb-3 text-primary text-sm sm:text-base">Coached Hours</h4>
                {openingHours.map((hours, index) => (
                  <div
                    key={index}
                    className="flex flex-col xs:flex-row xs:justify-between gap-1 xs:gap-2 py-2 border-b border-border last:border-0"
                    data-testid={`hours-${index}`}
                  >
                    <span className="font-medium text-sm sm:text-base">{hours.day}</span>
                    <span className="text-muted-foreground text-xs sm:text-sm">{hours.staffed}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                <h4 className="font-semibold mb-2">Extended Access Available</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  4:00AM - 10:00PM, 7 days a week
                </p>
                <p className="text-xs text-muted-foreground">
                  Extended Access available for $5 per week extra. Train on your schedule with 24/7 access to the facility.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <Card className="p-8 md:p-12 border-green-accent/20 border-2">
            <h3 className="text-2xl sm:text-3xl font-display font-black mb-4">Have Questions?</h3>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Not sure if UBX is right for you? Book a free consultation call with our team. No pressure, no sales pitch - just honest answers.
            </p>
            <Button
              size="lg"
              asChild
              className="bg-green-accent text-green-accent-foreground hover:bg-green-accent/90 px-8 py-6 text-lg font-bold border-0"
              data-testid="button-book-call"
            >
              <a href="https://calendly.com/ubxsouthbank/lets-talk" target="_blank" rel="noopener noreferrer">
                Book a Call
              </a>
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
