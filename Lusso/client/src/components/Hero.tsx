import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/Luxury_modern_living_room_80dabd45.png';

interface HeroProps {
  onContactClick?: () => void;
}

export default function Hero({ onContactClick }: HeroProps) {
  const handleContactClick = () => {
    onContactClick?.();
    console.log('Contact Us clicked');
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg" data-testid="text-hero-title" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
          LUSSO
        </h1>
        <p className="font-serif text-xl md:text-2xl italic mb-12 opacity-90 drop-shadow-lg" data-testid="text-hero-tagline" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.7)' }}>
          Effortless living, elevated.
        </p>
        <Button 
          size="lg"
          variant="outline"
          className="px-8 py-4 text-lg font-medium rounded-lg backdrop-blur-sm bg-white/20 border-white/30 text-white hover:bg-white/30"
          onClick={handleContactClick}
          data-testid="button-contact-us"
        >
          Contact Us
        </Button>
      </div>
    </section>
  );
}