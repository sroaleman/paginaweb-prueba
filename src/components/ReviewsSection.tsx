import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const reviews = [
  { name: "Carlos M.", text: "La mejor comida de mar de Sincelejo. El ceviche es espectacular y la atención de primera.", rating: 5 },
  { name: "María F.", text: "Fuimos en familia y todos quedamos encantados. La picada mixta es imperdible.", rating: 5 },
  { name: "Andrea G.", text: "Los cócteles son increíbles y el ambiente es muy agradable. Volveremos pronto.", rating: 4 },
  { name: "Juan P.", text: "Gran variedad de platos, todo muy fresco. Las hamburguesas son brutales.", rating: 5 },
  { name: "Laura S.", text: "Celebramos un cumpleaños aquí y la experiencia fue perfecta. Muy recomendado.", rating: 5 },
  { name: "Pedro R.", text: "Servicio rápido, ambiente relajado y la comida tiene un sabor auténtico. Excelente.", rating: 4 },
];

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="text-primary font-body text-sm tracking-[0.25em] uppercase mb-4">Reseñas</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={20} className={s <= 4 ? "fill-primary text-primary" : "fill-primary/40 text-primary/40"} />
            ))}
          </div>
          <p className="text-muted-foreground font-body text-sm">
            Más de 120 reseñas · Calificación 4.3/5
          </p>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="relative overflow-hidden">
              {reviews.map((review, i) => (
                <div
                  key={i}
                  className={`transition-all duration-700 ${
                    i === current ? "opacity-100" : "opacity-0 absolute inset-0"
                  }`}
                >
                  <div className="bg-card border border-border rounded-lg p-8 text-center">
                    <div className="flex justify-center gap-1 mb-4">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} size={16} className="fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-foreground font-body text-lg leading-relaxed italic mb-6">
                      "{review.text}"
                    </p>
                    <p className="gold-text font-body font-semibold tracking-wide">— {review.name}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-primary w-6" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
