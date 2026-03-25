import { motion } from "framer-motion";
import heroImg from "@/assets/hero-seafood.jpg";

const WHATSAPP_URL = "https://wa.me/573244016423?text=Hola%20Fufo's%2C%20quiero%20hacer%20un%20pedido";
const WHATSAPP_RESERVA = "https://wa.me/573244016423?text=Hola%20Fufo's%2C%20quiero%20reservar%20una%20mesa";

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Mariscos frescos en Fufo's Gastro Bar" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 overlay-dark" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-primary font-body text-sm md:text-base tracking-[0.3em] uppercase mb-6"
        >
          Gastro Bar · Sincelejo, Sucre
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-foreground leading-tight text-shadow-hero max-w-4xl mx-auto"
        >
          Una fusión entre la sazón{" "}
          <span className="gold-text italic">sucreña, costeña</span> y del mar
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-body text-lg md:text-xl text-muted-foreground mt-6 tracking-wide"
        >
          Solo lo mejor en tu mesa
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient text-primary-foreground px-8 py-3.5 rounded-full font-body font-semibold tracking-wide hover:opacity-90 transition-all hover:shadow-lg hover:shadow-primary/30"
          >
            Pedir por WhatsApp
          </a>
          <a
            href="#menu"
            className="border border-primary/40 text-foreground px-8 py-3.5 rounded-full font-body font-semibold tracking-wide hover:bg-primary/10 transition-all"
          >
            Ver Menú
          </a>
          <a
            href={WHATSAPP_RESERVA}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-foreground/20 text-foreground/80 px-8 py-3.5 rounded-full font-body font-medium tracking-wide hover:border-primary/40 hover:text-foreground transition-all"
          >
            Reservar Mesa
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary/40 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-primary/60" />
        </div>
      </motion.div>
    </section>
  );
}
