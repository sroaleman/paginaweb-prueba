import { MapPin, Phone, Mail, Clock } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const WHATSAPP_URL = "https://wa.me/573244016423";

export default function LocationSection() {
  return (
    <section id="contacto" className="section-padding bg-secondary">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="text-primary font-body text-sm tracking-[0.25em] uppercase mb-4">Encuéntranos</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Ubicación y Contacto
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-10">
          <AnimatedSection>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary mt-1 flex-shrink-0" size={22} />
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">Dirección</h3>
                  <p className="text-muted-foreground font-body">Cl 28 #16-08, Barrio Majagual<br />Sincelejo, Sucre, Colombia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-primary mt-1 flex-shrink-0" size={22} />
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">Teléfono</h3>
                  <a href="tel:+573244016423" className="text-muted-foreground font-body hover:text-primary transition-colors">+57 324 401 6423</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="text-primary mt-1 flex-shrink-0" size={22} />
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">Email</h3>
                  <a href="mailto:fufosrestobar@gmail.com" className="text-muted-foreground font-body hover:text-primary transition-colors">fufosrestobar@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="text-primary mt-1 flex-shrink-0" size={22} />
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">Horario</h3>
                  <p className="text-muted-foreground font-body">Abierto todos los días<br />Verifica disponibilidad por WhatsApp</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  className="gold-gradient text-primary-foreground px-6 py-3 rounded-full font-body font-semibold text-sm hover:opacity-90 transition-opacity">
                  WhatsApp
                </a>
                <a href="https://www.instagram.com/fufosrestobar/" target="_blank" rel="noopener noreferrer"
                  className="bg-card border border-border text-foreground px-6 py-3 rounded-full font-body font-semibold text-sm hover:border-primary/30 transition-colors">
                  Instagram
                </a>
                <a href="https://www.facebook.com/fufosrestobar/" target="_blank" rel="noopener noreferrer"
                  className="bg-card border border-border text-foreground px-6 py-3 rounded-full font-body font-semibold text-sm hover:border-primary/30 transition-colors">
                  Facebook
                </a>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="rounded-lg overflow-hidden h-full min-h-[350px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.1!2d-75.3878!3d9.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMTgnMDAuMCJOIDc1wrAyMycxNi4xIlc!5e0!3m2!1ses!2sco!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 350 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Fufo's Gastro Bar"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
