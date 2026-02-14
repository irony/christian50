import HeroSection from "@/components/HeroSection";
import PropertyInfo from "@/components/PropertyInfo";
import DateSelector from "@/components/DateSelector";
import MapSection from "@/components/MapSection";
import NearbyAccommodations from "@/components/NearbyAccommodations";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <PropertyInfo />
      <DateSelector />
      <MapSection />
      <NearbyAccommodations />

      {/* Footer */}
      <footer className="py-12 bg-foreground">
        <div className="container mx-auto px-6 text-center">
          <p className="font-display text-2xl text-primary-foreground/90 mb-2">
            Vi ses i Toscana! 🇮🇹
          </p>
          <p className="text-primary-foreground/50 font-body text-sm">
            Frågor? Kontakta värden direkt – transport från Pisa flygplats ordnas!
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
