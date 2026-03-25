import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import picada from "@/assets/food-picada.jpg";
import ceviche from "@/assets/food-ceviche.jpg";
import steak from "@/assets/food-steak.jpg";
import burger from "@/assets/food-burger.jpg";
import pizza from "@/assets/food-pizza.jpg";
import salad from "@/assets/food-salad.jpg";
import cocktails from "@/assets/food-cocktails.jpg";

const categories = [
  "Todos", "Entradas", "Del Mar", "Carnes", "Hamburguesas", "Pizzas", "Ensaladas", "Bebidas"
];

const menuItems = [
  { name: "Picada Mixta Fufo's", desc: "Selección de embutidos, patacones, queso y salsas de la casa", price: "$28.000", category: "Entradas", img: picada },
  { name: "Ceviche de Camarón", desc: "Camarones frescos marinados en limón con cebolla morada y cilantro", price: "$32.000", category: "Del Mar", img: ceviche },
  { name: "Cazuela de Mariscos", desc: "Camarones, pulpo y pescado en salsa criolla con coco", price: "$38.000", category: "Del Mar", img: ceviche },
  { name: "Churrasquito Premium", desc: "Corte de res a la brasa con chimichurri y vegetales grillados", price: "$35.000", category: "Carnes", img: steak },
  { name: "Costillas BBQ", desc: "Costillas de cerdo glaseadas en salsa BBQ ahumada", price: "$34.000", category: "Carnes", img: steak },
  { name: "Burger Fufo's", desc: "Doble carne, queso cheddar, tocineta y salsas especiales", price: "$22.000", category: "Hamburguesas", img: burger },
  { name: "Pizza Suprema", desc: "Masa artesanal con pepperoni, champiñones y pimientos", price: "$28.000", category: "Pizzas", img: pizza },
  { name: "Ensalada Tropical", desc: "Mix de lechugas, pollo grillado, aguacate y vinagreta de maracuyá", price: "$20.000", category: "Ensaladas", img: salad },
  { name: "Cócteles Premium", desc: "Mojitos, margaritas y creaciones exclusivas de la casa", price: "Desde $15.000", category: "Bebidas", img: cocktails },
  { name: "Jugos Naturales", desc: "Frutas tropicales frescas: mango, maracuyá, lulo", price: "$8.000", category: "Bebidas", img: cocktails },
];

export default function MenuSection() {
  const [active, setActive] = useState("Todos");
  const filtered = active === "Todos" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="section-padding">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="text-primary font-body text-sm tracking-[0.25em] uppercase mb-4">
            Nuestra Carta
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Sabores que enamoran
          </h2>
        </AnimatedSection>

        {/* Filters */}
        <AnimatedSection delay={0.1} className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-body font-medium transition-all duration-300 ${
                active === cat
                  ? "gold-gradient text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <AnimatedSection key={item.name} delay={i * 0.05}>
              <div className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10">
                <div className="overflow-hidden h-48">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    width={400}
                    height={192}
                  />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display text-lg font-semibold text-foreground">{item.name}</h3>
                    <span className="gold-text font-body font-bold text-sm whitespace-nowrap ml-2">{item.price}</span>
                  </div>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-10">
          <a
            href="https://wa.me/573244016423?text=Hola%20Fufo's%2C%20quiero%20ver%20la%20carta%20completa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-primary/40 text-primary px-8 py-3 rounded-full font-body font-semibold tracking-wide hover:bg-primary/10 transition-all"
          >
            Ver Carta Completa
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
