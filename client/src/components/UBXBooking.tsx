import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle2, MessageCircle } from "lucide-react";
import chevronIcon from '@assets/ubx_white_chevron_1760847193190.png';
import blackChevronIcon from '@assets/ubx_black_chevron_1760761178070.png';
import tripleChevronIcon from '@assets/ubx_black_chevron_1760917165925.png';
import ReactPixel from "react-facebook-pixel";

export default function UBXBooking() {
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [showQuestionsModal, setShowQuestionsModal] = useState(false);

  const handleJustSignedUp = () => {
    try {
      ReactPixel.track('CompleteRegistration', {
        content_name: 'Training Camp Signup',
        value: 299,
        currency: 'AUD'
      });
    } catch (error) {
      console.error('Pixel tracking error:', error);
    }
    setShowWelcomeModal(true);
  };

  const handleHaveQuestions = () => {
    try {
      ReactPixel.track('Contact', {
        content_name: 'Questions Button'
      });
    } catch (error) {
      console.error('Pixel tracking error:', error);
    }
    setShowQuestionsModal(true);
  };

  return (
    <section id="book-trial" className="py-12 sm:py-16 lg:py-20 bg-background scroll-mt-0">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2 flex items-center justify-center gap-3 sm:gap-5 lg:gap-6">
            <img src={tripleChevronIcon} alt="" className="h-5 w-2.5 sm:h-8 sm:w-5 lg:h-10 lg:w-7 rotate-[270deg]" />
            IT STARTS NOW
            <img src={tripleChevronIcon} alt="" className="h-5 w-2.5 sm:h-8 sm:w-5 lg:h-10 lg:w-7 rotate-90" />
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Enter your details below to secure your spot!
          </p>
        </div>

        <Card className="p-4 sm:p-6 lg:p-8 border-green-accent/20 border-2 relative" data-testid="card-ubx-booking">
          <div className="sticky top-0 z-10 -mx-4 sm:-mx-6 lg:-mx-8 -mt-4 sm:-mt-6 lg:-mt-8 mb-4 sm:mb-6 lg:mb-8 bg-green-accent text-green-accent-foreground px-4 sm:px-6 py-3 sm:py-4 rounded-t-md">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-base sm:text-lg font-bold mb-2">$299 - All Inclusive Until December 8th</h3>
              <ul className="text-xs sm:text-sm space-y-1 opacity-90">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">✓</span>
                  <span>Pay $299 today - that's it! No additional charges until Dec 8th</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">✓</span>
                  <span>After Dec 8th: Optional Unlimited Membership at $58/week</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">✓</span>
                  <span>Cancel anytime before Dec 8th with no further charges</span>
                </li>
              </ul>
            </div>
          </div>

          <iframe
            src="https://ubxtraining.com/signup/SouthBank/553944"
            className="w-full border-0 rounded-md"
            style={{ minHeight: "800px", height: "800px" }}
            title="UBX Training Signup"
            data-testid="iframe-ubx-booking"
          />
        </Card>

        <div className="mt-8 sm:mt-10 grid sm:grid-cols-2 gap-4 sm:gap-6">
          <Button
            size="lg"
            onClick={handleJustSignedUp}
            className="bg-green-accent text-green-accent-foreground hover:bg-green-accent/90 px-6 py-6 text-base sm:text-lg font-bold border-0 h-auto"
            data-testid="button-just-signed-up"
          >
            <CheckCircle2 className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
            <span className="text-left">I just signed up! What's next?</span>
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={handleHaveQuestions}
            className="px-6 py-6 text-base sm:text-lg font-bold border-2 h-auto"
            data-testid="button-have-questions"
          >
            <MessageCircle className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
            <span className="text-left">I'm keen, but I still have a few questions.</span>
          </Button>
        </div>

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

      <Dialog open={showWelcomeModal} onOpenChange={setShowWelcomeModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl sm:text-3xl font-display font-black text-center">
              🎉 CONGRATS & WELCOME!
            </DialogTitle>
            <DialogDescription className="text-center text-base sm:text-lg">
              You're officially part of the UBX South Brisbane family. Here's what happens next:
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            <div className="bg-muted/50 p-4 sm:p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                <span className="bg-green-accent text-green-accent-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold">1</span>
                Book Your Induction Session
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Our coaches will take you through everything you need to know for a confident first workout.
              </p>
              <div className="w-full" style={{ minHeight: "700px" }}>
                <iframe
                  src="https://calendly.com/ubxsouthbank/new-meeting"
                  className="w-full border-0 rounded-md"
                  style={{ height: "700px" }}
                  title="Book Induction Session"
                  data-testid="iframe-induction-booking"
                />
              </div>
            </div>

            <div className="bg-muted/50 p-4 sm:p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                <span className="bg-green-accent text-green-accent-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold">2</span>
                Download The Training Camp App
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Track your progress, log workouts, and stay connected with your gym community.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                <a
                  href="https://apps.apple.com/us/app/the-training-camp/id1510265303?ls=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                  data-testid="link-app-store"
                >
                  <img
                    src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83"
                    alt="Download on the App Store"
                    className="h-12 sm:h-14"
                  />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.trubx.trainingcamp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                  data-testid="link-google-play"
                >
                  <img
                    src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                    alt="Get it on Google Play"
                    className="h-12 sm:h-14"
                  />
                </a>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showQuestionsModal} onOpenChange={setShowQuestionsModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl sm:text-3xl font-display font-black text-center">
              We Totally Get It! 💬
            </DialogTitle>
            <DialogDescription className="text-center text-base sm:text-lg">
              Making the right fitness decision is important. Let's chat with one of our amazing coaches who can answer all your questions.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div className="bg-muted/50 p-4 sm:p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-2">Book a Call With Our Team</h3>
              <p className="text-sm text-muted-foreground mb-4">
                No pressure, no sales pitch - just honest answers about whether UBX is right for you.
              </p>
              <div className="w-full" style={{ minHeight: "700px" }}>
                <iframe
                  src="https://calendly.com/ubxsouthbank/lets-talk"
                  className="w-full border-0 rounded-md"
                  style={{ height: "700px" }}
                  title="Book Consultation Call"
                  data-testid="iframe-consultation-booking"
                />
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
