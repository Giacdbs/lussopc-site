export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4">
          <div className="font-serif text-2xl font-bold text-foreground" data-testid="text-footer-logo">
            LUSSO
          </div>
          <p className="font-serif italic text-muted-foreground" data-testid="text-footer-tagline">
            Effortless living, elevated.
          </p>
          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
              © 2025 Lusso Property Concierge · Privacy · Terms
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}