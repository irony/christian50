import { motion } from "framer-motion";
import { Home, Bath, Users, Maximize, Waves, Car, UtensilsCrossed, Shirt, Flame, Sun } from "lucide-react";
import villaPool from "@/assets/villa-pool.jpg";
import villaGarden from "@/assets/villa-garden.jpg";
import villaArea from "@/assets/villa-area.jpg";
import villaMain from "@/assets/villa-main.jpg";
import villaExterior from "@/assets/villa-exterior.jpg";

const amenities = [
  { icon: Waves, label: "Privat pool" },
  { icon: Car, label: "Parkering (4 bilar)" },
  { icon: UtensilsCrossed, label: "Fullt utrustat kök" },
  { icon: Shirt, label: "Tvättmaskin" },
  { icon: Flame, label: "Grill" },
  { icon: Sun, label: "Terrass & balkong" },
];

const rooms = [
  { name: "Sovrum 1", beds: "1 queensize-säng" },
  { name: "Sovrum 2", beds: "1 queensize-säng" },
  { name: "Sovrum 3", beds: "1 dubbelfuton" },
  { name: "Sovrum 4", beds: "1 queensize-säng" },
  { name: "Soffa (extra)", beds: "1 bäddsoffa" },
];

const PropertyInfo = () => {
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
              { icon: Home, label: "4 sovrum", sub: "Plats för 8" },
              { icon: Bath, label: "2 badrum", sub: "Badkar & dusch" },
              { icon: Users, label: "Sovplats 9", sub: "4 sängar + bäddsoffa" },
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
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-16">
            {[villaMain, villaExterior, villaPool, villaGarden, villaArea].map((img, i) => (
              <div key={i} className={`rounded-lg overflow-hidden ${i === 0 ? "col-span-2 row-span-2 aspect-[4/3]" : "aspect-square"}`}>
                <img src={img} alt="Villa Galeotti" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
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
    </section>
  );
};

export default PropertyInfo;
