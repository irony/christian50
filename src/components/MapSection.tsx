import { motion } from "framer-motion";
import { MapPin, Plane, Clock, Waves, ShoppingBag, Wine, TrainFront } from "lucide-react";
import { useEffect, useRef } from "react";
import "mapbox-gl/dist/mapbox-gl.css";

const MAPBOX_TOKEN = "YOUR_MAPBOX_TOKEN_HERE"; // Public token – safe in frontend

const places = [
  { icon: Waves, name: "Lido di Camaiore (strand)", time: "5 min", desc: "Vackra stränder med kristallklart vatten" },
  { icon: TrainFront, name: "Camaiore station", time: "5 min", desc: "Tågförbindelse till Pisa, Lucca & Florens" },
  { icon: ShoppingBag, name: "Forte dei Marmi", time: "8 min", desc: "Exklusiv shoppingdestination vid havet" },
  { icon: MapPin, name: "Lucca", time: "25 min", desc: "Medeltida stad med fantastisk arkitektur" },
  { icon: Plane, name: "Pisa flygplats (PSA)", time: "31 min", desc: "Närmaste internationella flygplats" },
  { icon: Wine, name: "Chianti-kullarna", time: "45 min", desc: "Vinprovning i världens mest kända vindal" },
  { icon: MapPin, name: "Florens", time: "45 min", desc: "Renässansens huvudstad – konst & kultur" },
];

interface MapMarker {
  lng: number;
  lat: number;
  title: string;
  desc: string;
  color: string;
}

const markers: MapMarker[] = [
  { lng: 10.3030, lat: 43.9380, title: "🏡 Villa Galeotti", desc: "Ert hus i Toscana!", color: "#b85c38" },
  { lng: 10.3050, lat: 43.9120, title: "🏨 B&B Le Dune", desc: "Bed & Breakfast nära stranden", color: "#6b8e4e" },
  { lng: 10.3100, lat: 43.9400, title: "🏨 Hotel Siesta", desc: "Hotell med pool", color: "#6b8e4e" },
  { lng: 10.2900, lat: 43.9200, title: "🏠 Airbnb", desc: "Lägenheter i Camaiore", color: "#6b8e4e" },
  { lng: 10.3080, lat: 43.9150, title: "🏖️ Strand", desc: "Lido di Camaiore", color: "#d4943a" },
  { lng: 10.1690, lat: 43.9610, title: "🛍️ Forte dei Marmi", desc: "Shopping & strand", color: "#d4943a" },
  { lng: 10.5027, lat: 43.8429, title: "🏛️ Lucca", desc: "Medeltida stad", color: "#d4943a" },
  { lng: 10.3926, lat: 43.6838, title: "✈️ Pisa flygplats", desc: "PSA", color: "#d4943a" },
  { lng: 10.3060, lat: 43.9350, title: "🚂 Camaiore station", desc: "Tågstation", color: "#d4943a" },
];

const MapSection = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || MAPBOX_TOKEN === "YOUR_MAPBOX_TOKEN_HERE") return;

    import("mapbox-gl").then((mapboxgl) => {
      mapboxgl.default.accessToken = MAPBOX_TOKEN;

      const map = new mapboxgl.default.Map({
        container: mapContainer.current!,
        style: "mapbox://styles/mapbox/outdoors-v12",
        center: [10.32, 43.88],
        zoom: 10.5,
      });

      map.addControl(new mapboxgl.default.NavigationControl(), "top-right");

      markers.forEach((m) => {
        const popup = new mapboxgl.default.Popup({ offset: 25 }).setHTML(
          `<div style="font-family: 'Inter', sans-serif; padding: 4px;">
            <strong style="font-size: 14px;">${m.title}</strong>
            <p style="margin: 4px 0 0; font-size: 12px; color: #666;">${m.desc}</p>
          </div>`
        );

        const el = document.createElement("div");
        el.style.width = m.title.includes("Villa") ? "32px" : "24px";
        el.style.height = m.title.includes("Villa") ? "32px" : "24px";
        el.style.backgroundColor = m.color;
        el.style.borderRadius = "50%";
        el.style.border = "3px solid white";
        el.style.boxShadow = "0 2px 8px rgba(0,0,0,0.3)";
        el.style.cursor = "pointer";
        if (m.title.includes("Villa")) {
          el.style.zIndex = "10";
        }

        new mapboxgl.default.Marker({ element: el })
          .setLngLat([m.lng, m.lat])
          .setPopup(popup)
          .addTo(map);
      });

      mapRef.current = map;
    });

    return () => {
      mapRef.current?.remove();
    };
  }, []);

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
              <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: "#b85c38" }} /> Villan
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: "#6b8e4e" }} /> Boenden
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: "#d4943a" }} /> Platser
            </span>
          </div>

          {/* Mapbox map */}
          <div className="rounded-xl overflow-hidden shadow-card mb-12 aspect-video">
            {MAPBOX_TOKEN === "YOUR_MAPBOX_TOKEN_HERE" ? (
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <p className="text-muted-foreground font-body text-sm">Mapbox-token saknas – kartan visas när den läggs in.</p>
              </div>
            ) : (
              <div ref={mapContainer} className="w-full h-full" />
            )}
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
