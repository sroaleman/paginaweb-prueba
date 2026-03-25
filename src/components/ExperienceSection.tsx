import AnimatedSection from "./AnimatedSection";

const features = [
  { icon: "🍤", title: "Mariscos Frescos", desc: "Pescados y mariscos de la más alta calidad, directo del mar a tu mesa" },
  { icon: "🍹", title: "Cócteles Premium", desc: "Creaciones exclusivas y clásicos preparados por nuestros bartenders" },
  { icon: "⚡", title: "Servicio Rápido", desc: "Atención ágil y amable sin perder la calidad en cada detalle" },
  { icon: "👨‍👩‍👧‍👦", title: "Ambiente Familiar", desc: "Espacios cómodos para disfrutar con toda la familia" },
  { icon: "🎉", title: "Eventos Especiales", desc: "El lugar perfecto para celebraciones inolvidables" },
];

export default function ExperienceSection() {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-14">
          <p className="text-primary font-body text-sm tracking-[0.25em] uppercase mb-4">
            ¿Por qué elegirnos?
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            La experiencia Fufo's
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((f, i) => (
            <AnimatedSection key={f.title} delay={i * 0.1}>
              <div className="text-center p-6 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:shadow-primary/5 group">
                <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform duration-300">{f.icon}</span>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm font-body leading-relaxed">{f.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
