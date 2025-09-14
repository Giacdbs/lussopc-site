import { Card } from '@/components/ui/card';
import interiorImage from '@assets/generated_images/Bright_airy_living_room_8e17d4be.png';

export default function IntroSection() {
  return (
    <section id="intro" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground" data-testid="text-intro-title">
              Welcome to Lusso Property Concierge
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-intro-description">
              We provide discreet, luxury property and lifestyle management for elite clients. 
              From cleaning and maintenance to removals, waste management, and bespoke concierge 
              requests — Lusso ensures every detail of your home is taken care of with precision and privacy.
            </p>
          </div>
          <div className="lg:order-first">
            <Card className="overflow-hidden rounded-lg shadow-lg">
              <img 
                src={interiorImage} 
                alt="Bright, airy living room interior"
                className="w-full h-80 object-cover"
                data-testid="img-intro-interior"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}