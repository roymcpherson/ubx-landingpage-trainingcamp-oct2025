import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ubxLogo from '@assets/ubx_logo_vert_black_png_1760907599758.png';

export default function Homepage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8 md:p-12 text-center">
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4 mb-6">
            <img 
              src={ubxLogo} 
              alt="UBX Training Logo" 
              className="h-32 md:h-40"
            />
            <h1 
              className="text-4xl md:text-6xl font-display font-black"
              style={{
                WebkitTextStroke: '2px currentColor',
                WebkitTextFillColor: 'transparent',
                color: '#000'
              }}
            >
              SOUTH BRISBANE
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            World-class boxing and strength training
          </p>
        </div>

        <div className="space-y-4">
          <Link href="/trainingcamp">
            <Button 
              size="lg" 
              className="w-full text-lg h-14"
              data-testid="button-trainingcamp"
            >
              6 WEEK TRAINING CAMP
            </Button>
          </Link>
          
          <p className="text-sm text-muted-foreground">
            Join our next challenge starting October 27th, 2025
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">
            Visit us at:
          </p>
          <p className="font-semibold">
            38 Hope St, South Brisbane QLD 4101
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            📞 +61 450 092 135
          </p>
        </div>
      </Card>
    </div>
  );
}
