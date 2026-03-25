import AnimatedSection from "./AnimatedSection";
import terrace from "@/assets/restaurant-terrace.png";

export default function AboutSection() {
  return (
    <section id="nosotros" className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <div className="overflow-hidden rounded-lg">
              <img
                src={terrace}
                alt="Ambiente de Fufo's Gastro Bar"
                className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
                width={600}
                height={400}
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-primary font-body text-sm tracking-[0.25em] uppercase mb-4">
              Nuestra Historia
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Donde cada plato cuenta una historia
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              Fufo's Gastro Bar nació de la pasión por unir los sabores auténticos de la cocina sucreña
              y costeña con la frescura del mar. Cada receta es una celebración de nuestra tierra,
              preparada con ingredientes locales y un toque de cocina moderna.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              Liderado por una mujer empresaria visionaria, Fufo's es un espacio inclusivo donde
              familias, amigos y todos son bienvenidos. Un lugar para compartir, disfrutar y crear
              recuerdos alrededor de buena comida.
            </p>

            <div className="flex flex-wrap gap-4">
              {["🍽️ Cocina Fusión", "👩‍🍳 Liderazgo Femenino", "🏳️‍🌈 Espacio Inclusivo", "👨‍👩‍👧‍👦 Ambiente Familiar"].map((tag) => (
                <span
                  key={tag}
                  className="bg-muted text-muted-foreground px-4 py-2 rounded-full text-sm font-body"
                >
                  {tag}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
