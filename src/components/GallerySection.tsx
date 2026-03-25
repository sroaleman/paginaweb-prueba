import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import heroSeafood from "@/assets/hero-seafood.jpg";
import terrace from "@/assets/restaurant-terrace.png";
import event from "@/assets/restaurant-event.png";
import burger from "@/assets/food-burger.jpg";
import cocktails from "@/assets/food-cocktails.jpg";
import steak from "@/assets/food-steak.jpg";
import pizza from "@/assets/food-pizza.jpg";
import ceviche from "@/assets/food-ceviche.jpg";

const galleryItems = [
  { src: heroSeafood, alt: "Bandeja de mariscos", cat: "Comida" },
  { src: cocktails, alt: "Cócteles tropicales", cat: "Bebidas" },
  { src: terrace, alt: "Terraza del restaurante", cat: "Ambiente" },
  { src: event, alt: "Evento especial", cat: "Eventos" },
  { src: burger, alt: "Hamburguesa gourmet", cat: "Comida" },
  { src: steak, alt: "Churrasco premium", cat: "Comida" },
  { src: pizza, alt: "Pizza artesanal", cat: "Comida" },
  { src: ceviche, alt: "Ceviche fresco", cat: "Comida" },
];

const filters = ["Todos", "Comida", "Bebidas", "Ambiente", "Eventos"];

export default function GallerySection() {
  const [filter, setFilter] = useState("Todos");
  const items = filter === "Todos" ? galleryItems : galleryItems.filter((g) => g.cat === filter);

  return (
    <section id="galeria" className="section-padding">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="text-primary font-body text-sm tracking-[0.25em] uppercase mb-4">Galería</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Una mirada a Fufo's
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-body font-medium transition-all duration-300 ${
                filter === f ? "gold-gradient text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {items.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.05}>
              <div className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  width={400}
                  height={400}
                />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="text-foreground font-body text-sm tracking-wide">{item.alt}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
