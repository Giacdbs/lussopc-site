import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, Truck, Sparkles } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: Home,
      title: 'Property Management',
      description: 'Luxury cleaning, gardening & meticulous maintenance to keep your home flawless.',
    },
    {
      icon: Truck,
      title: 'Lifestyle Services',
      description: 'Discreet removals & relocations, waste clearance, and new residence setup.',
    },
    {
      icon: Sparkles,
      title: 'Concierge Requests',
      description: 'Tailored solutions around your lifestyle. No request is too big or too small.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-services-title">
            Our Services
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.title} 
                className="text-center hover-elevate transition-all duration-300 h-full"
                data-testid={`card-service-${index}`}
              >
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="font-serif text-xl" data-testid={`text-service-title-${index}`}>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-service-description-${index}`}>
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}