import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Bath, Users, Maximize, Waves, Car, UtensilsCrossed, Shirt, Flame, Sun, X, ChevronLeft, ChevronRight } from "lucide-react";
import villaPool from "@/assets/villa-pool.jpg";
import villaGarden from "@/assets/villa-garden.jpg";
import villaArea from "@/assets/villa-area.jpg";
import villaMain from "@/assets/villa-main.jpg";
import villaExterior from "@/assets/villa-exterior.jpg";
import villaOverview from "@/assets/villa-overview.jpg";
import villaExterior2 from "@/assets/villa-exterior-2.jpg";
import villaPool2 from "@/assets/villa-pool-2.jpg";
import villaInterior1 from "@/assets/villa-interior-1.jpg";
import villaInterior2 from "@/assets/villa-interior-2.jpg";
import villaTerrace from "@/assets/villa-terrace.jpg";
import villaKitchen from "@/assets/villa-kitchen.jpg";
import villaBathroom from "@/assets/villa-bathroom.jpg";
import villaBedroom from "@/assets/villa-bedroom.jpg";
import villaGarden2 from "@/assets/villa-garden-2.jpg";
import villaDining from "@/assets/villa-dining.jpg";
import villaFacade from "@/assets/villa-facade.jpg";

const galleryImages = [
  { src: villaOverview, alt: "Översikt" },
  { src: villaFacade, alt: "Fasad" },
  { src: villaExterior, alt: "Exteriör" },
  { src: villaExterior2, alt: "Exteriör" },
  { src: villaPool, alt: "Pool" },
  { src: villaPool2, alt: "Pool" },
  { src: villaGarden, alt: "Trädgård" },
  { src: villaGarden2, alt: "Trädgård" },
  { src: villaInterior1, alt: "Vardagsrum" },
  { src: villaInterior2, alt: "Interiör" },
  { src: villaDining, alt: "Matplats" },
  { src: villaKitchen, alt: "Kök" },
  { src: villaTerrace, alt: "Terrass" },
  { src: villaBedroom, alt: "Sovrum" },
  { src: villaBathroom, alt: "Badrum" },
  { src: villaArea, alt: "Omgivning" },
  { src: villaMain, alt: "Villa Galeotti" },
];

const amenities = [
  { icon: Waves, label: "Privat pool" },
  { icon: Car, label: "Parkering (4 bilar)" },
  { icon: UtensilsCrossed, label: "Fullt utrustat kök" },
  { icon: Shirt, label: "Tvättmaskin" },
  { icon: Flame, label: "Grill" },
  { icon: Sun, label: "Terrass & balkong" },
];

const rooms = [
  { name: "Sovrum 1", beds: "1 queensize-säng + 1 spjälsäng" },
  { name: "Sovrum 2", beds: "1 queensize-säng + 1 barnsäng" },
  { name: "Sovrum 3", beds: "1 dubbelfuton" },
  { name: "Sovrum 4", beds: "1 queensize-säng + 1 spjälsäng" },
  { name: "Sovrum 5", beds: "1 queensize-säng + 1 spjälsäng" },
];

const PropertyInfo = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((prev) => (prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null));
  const nextImage = () => setLightboxIndex((prev) => (prev !== null ? (prev + 1) % galleryImages.length : null));

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-4">
            Om villan
          </h2>
          <p className="text-muted-foreground font-body leading-relaxed mb-8 text-lg">
            Den historiska Villa Galeotti med sin privata och klassiska toskanska charm, omgiven av 
            berg, fruktträd och olivlundar. 7 tunnland vackert toskanskt landskap med en fantastisk 
            pool inbäddad i grönskan. Två våningar med öppen planlösning, vardagsrum med öppen spis, 
            kök och terrasser med utsikt över trädgården. 25 min från Lucca, 25 min från Pisa flygplats, 
            5 min till stränderna i Versilia och 8 min till Forte dei Marmi.
          </p>

          {/* Vision text */}
          <div className="bg-card rounded-xl p-6 md:p-8 shadow-soft mb-12 border-l-4 border-primary">
            <p className="font-display text-lg md:text-xl text-foreground italic leading-relaxed mb-4">
              "Istället för en stor fest har jag bokat det här huset så att ni kan komma ner och hälsa på – 
              ägna några dagar med varandra så att man hinner prata och umgås på riktigt."
            </p>
            <p className="text-muted-foreground font-body leading-relaxed">
              Tänk er målbilden: sitta utomhus i varma kvällsvindar med gott vin och goda italienska 
              råvaror, titta ut över Toscanas kullar. På dagarna utforska området, bada i poolen 
              eller hänga på stranden. Välkommen! 🇮🇹
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Home, label: "5 sovrum", sub: "Plats för 10" },
              { icon: Bath, label: "2 badrum", sub: "Badkar & dusch" },
              { icon: Users, label: "5 queensize", sub: "+ spjälsängar & barnsäng" },
              { icon: Maximize, label: "240 kvm", sub: "7 tunnland tomt" },
            ].map((stat, i) => (
              <div key={i} className="bg-card rounded-lg p-5 shadow-soft text-center">
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="font-display text-lg font-medium text-foreground">{stat.label}</p>
                <p className="text-sm text-muted-foreground">{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Photo grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-16">
            {galleryImages.slice(0, 8).map((img, i) => (
              <div
                key={i}
                onClick={() => openLightbox(i)}
                className={`rounded-lg overflow-hidden cursor-pointer ${i === 0 ? "col-span-2 row-span-2" : ""} aspect-[4/3]`}
              >
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
            {galleryImages.length > 8 && (
              <div
                onClick={() => openLightbox(8)}
                className="rounded-lg overflow-hidden cursor-pointer aspect-[4/3] relative group"
              >
                <img src={galleryImages[8].src} alt={galleryImages[8].alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center group-hover:bg-foreground/60 transition-colors">
                  <span className="text-primary-foreground font-display text-lg font-medium">+{galleryImages.length - 8} bilder</span>
                </div>
              </div>
            )}
          </div>

          {/* Amenities */}
          <h3 className="font-display text-2xl font-medium text-foreground mb-6">Bekvämligheter</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
            {amenities.map((a, i) => (
              <div key={i} className="flex items-center gap-3 py-3 px-4 bg-card rounded-lg">
                <a.icon className="w-5 h-5 text-secondary" />
                <span className="font-body text-foreground">{a.label}</span>
              </div>
            ))}
          </div>

          {/* Rooms */}
          <h3 className="font-display text-2xl font-medium text-foreground mb-6">Sovrum</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {rooms.map((room, i) => (
              <div key={i} className="bg-card rounded-lg p-5 shadow-soft">
                <p className="font-display text-lg font-medium text-foreground mb-1">{room.name}</p>
                <p className="text-sm text-muted-foreground">{room.beds}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox} className="absolute top-4 right-4 text-primary-foreground/80 hover:text-primary-foreground z-10">
              <X className="w-8 h-8" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 text-primary-foreground/80 hover:text-primary-foreground z-10"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 text-primary-foreground/80 hover:text-primary-foreground z-10"
            >
              <ChevronRight className="w-10 h-10" />
            </button>
            <img
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-6 text-primary-foreground/70 font-body text-sm">
              {galleryImages[lightboxIndex].alt} · {lightboxIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PropertyInfo;
