import { motion } from "framer-motion";
import { ExternalLink, Star, Bed } from "lucide-react";

const accommodations = [
  {
    name: "B&B Le Dune",
    type: "Bed & Breakfast",
    distance: "10 min",
    description: "Mysigt boende nära stranden i Lido di Camaiore",
    url: "https://www.booking.com/searchresults.html?ss=Lido+di+Camaiore&checkin=2026-07-05&checkout=2026-07-26",
    rating: 4.5,
  },
  {
    name: "Hotel Siesta",
    type: "Hotell",
    distance: "8 min",
    description: "Charmigt hotell med pool i centrala Camaiore",
    url: "https://www.booking.com/searchresults.html?ss=Camaiore&checkin=2026-07-05&checkout=2026-07-26",
    rating: 4.3,
  },
  {
    name: "Airbnb i Camaiore",
    type: "Lägenhet",
    distance: "5–15 min",
    description: "Hitta din egen lägenhet nära villan",
    url: "https://www.airbnb.com/s/Camaiore--Tuscany--Italy/homes?checkin=2026-07-05&checkout=2026-07-26",
    rating: 4.6,
  },
];

const NearbyAccommodations = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-3 text-center">
            Boende i närheten
          </h2>
          <p className="text-muted-foreground font-body text-center mb-10">
            Om villan är fullbokad, eller om du föredrar eget boende – här finns alternativ i närheten.
            Du är förstås välkommen till alla middagar och aktiviteter ändå! 🥂
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {accommodations.map((acc, i) => (
              <a
                key={i}
                href={acc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-background rounded-xl p-6 shadow-soft hover:shadow-card transition-shadow duration-300 block"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Bed className="w-5 h-5 text-primary" />
                  <span className="text-xs text-muted-foreground font-body uppercase tracking-wider">
                    {acc.type}
                  </span>
                </div>
                <h3 className="font-display text-xl font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
                  {acc.name}
                </h3>
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                  <span className="text-sm text-muted-foreground">{acc.rating}</span>
                  <span className="text-sm text-muted-foreground mx-1">·</span>
                  <span className="text-sm text-muted-foreground">{acc.distance} från villan</span>
                </div>
                <p className="text-sm text-muted-foreground font-body mb-4">{acc.description}</p>
                <span className="flex items-center gap-1.5 text-sm text-primary font-medium group-hover:underline">
                  Se boenden <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NearbyAccommodations;
