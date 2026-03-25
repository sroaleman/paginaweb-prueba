export default function FooterSection() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h3 className="font-display text-3xl font-bold gold-text mb-3">FUFO'S</h3>
          <p className="text-muted-foreground font-body text-sm mb-6 italic">
            "La fusión perfecta entre la sazón sucreña, costeña y del mar"
          </p>

          <div className="flex justify-center gap-6 mb-6">
            <a href="https://wa.me/573244016423" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">WhatsApp</a>
            <a href="https://www.instagram.com/fufosrestobar/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">Instagram</a>
            <a href="https://www.facebook.com/fufosrestobar/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">Facebook</a>
          </div>

          <p className="text-muted-foreground/60 font-body text-xs">
            © {new Date().getFullYear()} Fufo's Gastro Bar. Sincelejo, Sucre, Colombia. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
