import { motion } from "framer-motion";
import villaMain from "@/assets/villa-main.jpg";
import villaExterior from "@/assets/villa-exterior.jpg";
import villaPool from "@/assets/villa-pool.jpg";
import villaGarden from "@/assets/villa-garden.jpg";
import villaArea from "@/assets/villa-area.jpg";

const images = [villaMain, villaExterior, villaPool, villaGarden, villaArea];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-end pb-20 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={villaExterior}
          alt="Villa Galeotti, Toscana"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary-foreground/70 mb-4">
            5 – 26 juli 2026 · Camaiore, Toscana
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-medium text-primary-foreground leading-tight mb-6">
            Villa Galeotti
          </h1>
          <p className="font-display text-xl md:text-2xl text-primary-foreground/90 italic mb-8">
            Fira med mig – jag fyller 50!
          </p>
          <a
            href="#booking"
            className="inline-block bg-gradient-warm text-primary-foreground font-body font-medium px-8 py-4 rounded-lg hover:opacity-90 transition-opacity"
          >
            Anmäl dig & välj vecka
          </a>
        </motion.div>
      </div>

      {/* Image gallery strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute bottom-0 right-0 hidden lg:flex gap-1 p-4"
      >
        {images.slice(0, 4).map((img, i) => (
          <div key={i} className="w-24 h-24 rounded-md overflow-hidden opacity-80 hover:opacity-100 transition-opacity">
            <img src={img} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default HeroSection;
