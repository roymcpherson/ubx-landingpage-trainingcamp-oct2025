import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import ubxLogo from '@assets/ubx_logo_vert_white_png_1760757403616.png';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <img
              src={ubxLogo}
              alt="UBX Boxing + Strength"
              className="h-16 w-auto mb-4"
            />
            <p className="text-background/70 text-sm mb-4">
              South Brisbane - South Bank
            </p>
            <p className="text-background/70 text-sm leading-relaxed">
              Boxing is for everyone. Transform your fitness with UBX Training Camp.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => document.getElementById('what-is-ubx')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-background/70 hover:text-background transition-colors"
                  data-testid="footer-link-what-is-ubx"
                >
                  What is UBX
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('training-camp')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-background/70 hover:text-background transition-colors"
                  data-testid="footer-link-training-camp"
                >
                  Training Camp
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-background/70 hover:text-background transition-colors"
                  data-testid="footer-link-pricing"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('book-trial')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-background/70 hover:text-background transition-colors"
                  data-testid="footer-link-book-trial"
                >
                  Book Free Trial
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5 text-background/70" />
                <span className="text-background/70">
                  38 Hope St, South Brisbane QLD 4101
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 flex-shrink-0 mt-0.5 text-background/70" />
                <a
                  href="tel:+61450092135"
                  className="text-background/70 hover:text-background"
                  data-testid="footer-phone"
                >
                  +61 450 092 135
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 mt-0.5 text-background/70" />
                <a
                  href="mailto:southbank@ubxtraining.com.au"
                  className="text-background/70 hover:text-background"
                  data-testid="footer-email"
                >
                  southbank@ubxtraining.com.au
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              <a
                href="https://www.instagram.com/ubxsouthbank"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                data-testid="footer-instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/ubxsouthbank"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                data-testid="footer-facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
            <p className="text-background/70 text-sm">
              @ubxsouthbank
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-background/20 text-center text-sm text-background/60">
          <p>&copy; 2025 UBX Training South Brisbane. All rights reserved.</p>
          <p className="mt-2">Part of the global UBX Training family.</p>
        </div>
      </div>
    </footer>
  );
}
