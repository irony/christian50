import { motion } from "framer-motion";
import { MapPin, Plane, Clock, Waves, ShoppingBag, Wine, Home, Bed, TrainFront } from "lucide-react";
import { useState } from "react";

const places = [
  { icon: Waves, name: "Lido di Camaiore (strand)", time: "5 min", desc: "Vackra stränder med kristallklart vatten" },
  { icon: ShoppingBag, name: "Forte dei Marmi", time: "8 min", desc: "Exklusiv shoppingdestination vid havet" },
  { icon: MapPin, name: "Lucca", time: "25 min", desc: "Medeltida stad med fantastisk arkitektur" },
  { icon: Plane, name: "Pisa flygplats (PSA)", time: "31 min", desc: "Närmaste internationella flygplats" },
  { icon: TrainFront, name: "Camaiore station", time: "5 min", desc: "Tågförbindelse till Pisa, Lucca & Florens" },
  { icon: Wine, name: "Chianti-kullarna", time: "45 min", desc: "Vinprovning i världens mest kända vindal" },
  { icon: MapPin, name: "Florens", time: "45 min", desc: "Renässansens huvudstad – konst & kultur" },
];

// Map markers with % positions on the map image
// The map is centered roughly around 43.85, 10.35 spanning from ~43.65-44.0 lat and ~10.1-10.55 lng
const mapMarkers = [
  { name: "Villa Galeotti 🏡", type: "villa" as const, top: 28, left: 48, desc: "Ert hus i Toscana!" },
  { name: "B&B Le Dune", type: "stay" as const, top: 38, left: 52, desc: "Bed & Breakfast" },
  { name: "Hotel Siesta", type: "stay" as const, top: 26, left: 44, desc: "Hotell med pool" },
  { name: "Airbnb", type: "stay" as const, top: 35, left: 46, desc: "Lägenheter" },
  { name: "Strand", type: "poi" as const, top: 45, left: 50, desc: "Lido di Camaiore" },
  { name: "Forte dei Marmi", type: "poi" as const, top: 22, left: 18, desc: "Shopping & strand" },
  { name: "Lucca", type: "poi" as const, top: 48, left: 82, desc: "Medeltida stad" },
  { name: "Pisa ✈️", type: "poi" as const, top: 80, left: 62, desc: "Flygplats PSA" },
  { name: "Camaiore 🚂", type: "poi" as const, top: 32, left: 55, desc: "Tågstation" },
];

const markerColors = {
  villa: "bg-primary",
  stay: "bg-secondary",
  poi: "bg-accent",
};

const markerIcons = {
  villa: Home,
  stay: Bed,
  poi: MapPin,
};

const MapSection = () => {
  const [activeMarker, setActiveMarker] = useState<number | null>(null);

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
          <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-3 text-center">
            Utforska området
          </h2>
          <p className="text-muted-foreground font-body text-center mb-4">
            Camaiore ligger perfekt placerat mellan bergen och havet i Toscana.
          </p>

          {/* Legend */}
          <div className="flex justify-center gap-6 mb-6 text-sm font-body text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-primary inline-block" /> Villan
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-secondary inline-block" /> Boenden
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-accent inline-block" /> Platser
            </span>
          </div>

          {/* Map with markers */}
          <div className="relative rounded-xl overflow-hidden shadow-card mb-12 aspect-video">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d90000!2d10.32!3d43.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ssv!2sse!4v1700000000000!5m2!1ssv!2sse"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Karta över Camaiore"
            />
            {/* Overlay markers */}
            <div className="absolute inset-0 pointer-events-none">
              {mapMarkers.map((marker, i) => {
                const Icon = markerIcons[marker.type];
                return (
                  <div
                    key={i}
                    className="absolute pointer-events-auto cursor-pointer group"
                    style={{ top: `${marker.top}%`, left: `${marker.left}%`, transform: "translate(-50%, -100%)" }}
                    onClick={() => setActiveMarker(activeMarker === i ? null : i)}
                  >
                    {/* Pin shape */}
                    <div
                      className={`${markerColors[marker.type]} rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-125 ${
                        marker.type === "villa" ? "w-10 h-10 ring-2 ring-primary-foreground" : "w-7 h-7"
                      }`}
                    >
                      <Icon className={`text-primary-foreground ${marker.type === "villa" ? "w-5 h-5" : "w-3.5 h-3.5"}`} />
                    </div>
                    {/* Label */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 -top-1 -translate-y-full bg-foreground text-primary-foreground text-xs font-body font-medium px-2 py-1 rounded whitespace-nowrap transition-opacity ${
                        activeMarker === i || marker.type === "villa"
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      {marker.name}
                      {activeMarker === i && (
                        <span className="block text-primary-foreground/70 font-normal">
                          {marker.desc}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Places grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {places.map((place, i) => (
              <div key={i} className="bg-card rounded-lg p-5 shadow-soft">
                <div className="flex items-center gap-3 mb-2">
                  <place.icon className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-lg font-medium text-foreground">{place.name}</h3>
                </div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground font-body">{place.time} med bil</span>
                </div>
                <p className="text-sm text-muted-foreground font-body">{place.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MapSection;
