import AnimatedSection from "./AnimatedSection";
import eventImg from "@/assets/restaurant-event.png";

const WHATSAPP_EVENTO = "https://wa.me/573244016423?text=Hola%20Fufo's%2C%20quiero%20reservar%20para%20un%20evento";

export default function EventsSection() {
  return (
    <section id="eventos" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0">
        <img src={eventImg} alt="Eventos en Fufo's" className="w-full h-full object-cover" loading="lazy" width={800} height={600} />
        <div className="absolute inset-0 overlay-dark" />
      </div>

      <div className="relative z-10 container mx-auto text-center">
        <AnimatedSection>
          <p className="text-primary font-body text-sm tracking-[0.25em] uppercase mb-4">Eventos</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6 max-w-3xl mx-auto">
            ¿Buscas el lugar perfecto para tu celebración?
          </h2>
          <p className="text-foreground/80 font-body text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            En Fufo's lo tenemos todo. Cumpleaños, reuniones empresariales, fechas especiales...
            Creamos experiencias gastronómicas inolvidables para ti y los tuyos.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-10">
            {["🎂 Cumpleaños", "🤝 Reuniones", "💍 Celebraciones", "🎶 Noches Especiales"].map((e) => (
              <span key={e} className="bg-card/50 backdrop-blur-sm border border-border text-foreground px-5 py-3 rounded-full font-body text-sm">
                {e}
              </span>
            ))}
          </div>

          <a
            href={WHATSAPP_EVENTO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block gold-gradient text-primary-foreground px-10 py-4 rounded-full font-body font-bold tracking-wide hover:opacity-90 transition-all hover:shadow-lg hover:shadow-primary/30 text-lg"
          >
            Reservar Evento
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
