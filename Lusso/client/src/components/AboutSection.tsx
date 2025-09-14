import { Card } from '@/components/ui/card';
import officeImage from '@assets/generated_images/Luxury_office_interior_7f2fbb2b.png';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground" data-testid="text-about-title">
              About Lusso
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-about-description">
              At Lusso, we believe true luxury is peace of mind. Backed by years of experience 
              in property & lifestyle services through the Urban Fox Group, we serve a select 
              clientele who demand the very best, with trust, discretion, and exceptional 
              attention to detail.
            </p>
          </div>
          <div>
            <Card className="overflow-hidden rounded-lg shadow-lg">
              <img 
                src={officeImage} 
                alt="Luxury office interior"
                className="w-full h-80 object-cover"
                data-testid="img-about-office"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}