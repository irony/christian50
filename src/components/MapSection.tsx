import { motion } from "framer-motion";
import { MapPin, Plane, Clock, Waves, ShoppingBag, Wine, TrainFront } from "lucide-react";

const places = [
  { icon: Waves, name: "Lido di Camaiore (strand)", time: "5 min", desc: "Vackra stränder med kristallklart vatten" },
  { icon: TrainFront, name: "Camaiore station", time: "5 min", desc: "Tågförbindelse till Pisa, Lucca & Florens" },
  { icon: ShoppingBag, name: "Forte dei Marmi", time: "8 min", desc: "Exklusiv shoppingdestination vid havet" },
  { icon: MapPin, name: "Lucca", time: "25 min", desc: "Medeltida stad med fantastisk arkitektur" },
  { icon: Plane, name: "Pisa flygplats (PSA)", time: "31 min", desc: "Närmaste internationella flygplats" },
  { icon: Wine, name: "Chianti-kullarna", time: "45 min", desc: "Vinprovning i världens mest kända vindal" },
  { icon: MapPin, name: "Florens", time: "45 min", desc: "Renässansens huvudstad – konst & kultur" },
];

const MapSection = () => {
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
          <p className="text-muted-foreground font-body text-center mb-8">
            Camaiore ligger perfekt placerat mellan bergen och havet i Toscana.
          </p>

          {/* Embedded map centered on villa */}
          <div className="rounded-xl overflow-hidden shadow-card mb-12 aspect-video">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d45000!2d10.32!3d43.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12d5830e5f0e0e0f%3A0x4a5c9c6d5e7f8a9b!2sCamaiore%2C+Province+of+Lucca!5e0!3m2!1ssv!2sse!4v1700000000000!5m2!1ssv!2sse"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Karta över Camaiore"
            />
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
