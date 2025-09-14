import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, CheckCircle, Eye, Award } from 'lucide-react';

export default function WhyLussoSection() {
  const pillars = [
    {
      icon: Shield,
      title: 'Discretion',
      description: 'Your privacy is paramount.',
    },
    {
      icon: CheckCircle,
      title: 'Comprehensive Care',
      description: 'All property & lifestyle needs covered.',
    },
    {
      icon: Eye,
      title: 'Attention to Detail',
      description: 'Every task handled to the highest standard.',
    },
    {
      icon: Award,
      title: 'Trusted Expertise',
      description: 'Over 30 years combined experience in providing high quality service to our clients.',
    },
  ];

  return (
    <section id="why" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-why-title">
            Why Lusso
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => {
            const IconComponent = pillar.icon;
            return (
              <Card 
                key={pillar.title} 
                className="text-center hover-elevate transition-all duration-300 h-full"
                data-testid={`card-pillar-${index}`}
              >
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="font-serif text-lg" data-testid={`text-pillar-title-${index}`}>
                    {pillar.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`text-pillar-description-${index}`}>
                    {pillar.description}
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