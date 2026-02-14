import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, Check, Info } from "lucide-react";

type Week = {
  id: number;
  label: string;
  dates: string;
  spotsLeft: number;
  guests: string[];
};

const weeks: Week[] = [
  {
    id: 1,
    label: "Vecka 1",
    dates: "5 – 12 juli",
    spotsLeft: 6,
    guests: ["Anna & Erik", "Lisa"],
  },
  {
    id: 2,
    label: "Vecka 2",
    dates: "12 – 19 juli",
    spotsLeft: 8,
    guests: [],
  },
  {
    id: 3,
    label: "Vecka 3",
    dates: "19 – 26 juli",
    spotsLeft: 5,
    guests: ["Johan & Maria", "Karin", "Peter"],
  },
];

const WeekSelector = () => {
  const [selectedWeeks, setSelectedWeeks] = useState<number[]>([]);
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("1");
  const [submitted, setSubmitted] = useState(false);

  const toggleWeek = (id: number) => {
    setSelectedWeeks((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    if (selectedWeeks.length > 0 && name) {
      setSubmitted(true);
    }
  };

  return (
    <section id="booking" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-3 text-center">
            Välj din vecka
          </h2>
          <p className="text-muted-foreground font-body text-center mb-10">
            Välj en eller flera veckor du vill komma. Du kan se vilka andra som redan anmält sig.
          </p>

          <div className="space-y-4 mb-10">
            {weeks.map((week) => {
              const isSelected = selectedWeeks.includes(week.id);
              return (
                <button
                  key={week.id}
                  onClick={() => toggleWeek(week.id)}
                  className={`w-full text-left rounded-xl p-6 transition-all duration-300 border-2 ${
                    isSelected
                      ? "border-primary bg-primary/5 shadow-card"
                      : "border-border bg-background hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                          isSelected
                            ? "bg-primary border-primary"
                            : "border-muted-foreground/30"
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 text-primary-foreground" />}
                      </div>
                      <div>
                        <span className="font-display text-xl font-medium text-foreground">
                          {week.label}
                        </span>
                        <span className="text-muted-foreground font-body ml-3">
                          {week.dates}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{week.spotsLeft} platser kvar</span>
                    </div>
                  </div>
                  {week.guests.length > 0 && (
                    <div className="flex items-center gap-2 ml-9 text-sm text-muted-foreground">
                      <span>Redan anmälda:</span>
                      <div className="flex gap-2">
                        {week.guests.map((g, i) => (
                          <span
                            key={i}
                            className="bg-secondary/10 text-secondary px-2.5 py-0.5 rounded-full text-xs font-medium"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Booking form */}
          {!submitted ? (
            <div className="bg-background rounded-xl p-8 shadow-soft">
              <h3 className="font-display text-xl font-medium text-foreground mb-6">
                Din anmälan
              </h3>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2 font-body">
                    Ditt namn (& eventuell partner)
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="T.ex. Anna & Erik"
                    className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2 font-body">
                    Antal gäster
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "person" : "personer"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-start gap-2 bg-accent/20 rounded-lg p-4 mb-6">
                <Info className="w-4 h-4 text-accent-foreground mt-0.5 flex-shrink-0" />
                <p className="text-sm text-accent-foreground font-body">
                  Jag hämtar er gärna vid flygplatsen i Pisa! Meddela flygtider så ordnar vi transport.
                </p>
              </div>

              <button
                onClick={handleSubmit}
                disabled={selectedWeeks.length === 0 || !name}
                className="w-full bg-gradient-warm text-primary-foreground font-body font-medium py-4 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {selectedWeeks.length === 0
                  ? "Välj minst en vecka ovan"
                  : "Skicka anmälan"}
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-secondary/10 rounded-xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="font-display text-2xl font-medium text-foreground mb-2">
                Tack {name}! 🎉
              </h3>
              <p className="text-muted-foreground font-body mb-4">
                Din anmälan för{" "}
                {selectedWeeks
                  .map((id) => weeks.find((w) => w.id === id)?.dates)
                  .join(" & ")}{" "}
                är registrerad.
              </p>
              <p className="text-sm text-muted-foreground font-body">
                ⚠️ Bokningen sparas inte ännu – databasen behöver aktiveras. Kontakta värden!
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setSelectedWeeks([]);
                  setName("");
                }}
                className="mt-4 text-primary font-body font-medium hover:underline"
              >
                Gör en ny anmälan
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default WeekSelector;
