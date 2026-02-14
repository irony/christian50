import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, Info, ChevronLeft, ChevronRight, Users, Mail } from "lucide-react";

const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/14FyswLyl7ivWusQ6sGlZBiYwSE7zCuz3xb8PqtVaPio/export?format=csv";

interface DayBooking {
  dateKey: string;
  groups: string[];
  personCount: number;
  roomsBooked: number;
  maxPersons: number;
  maxRooms: number;
}

function parseDateFromSheet(datumStr: string): string | null {
  // format: "sön 5 juli" -> "2026-07-05"
  const match = datumStr.match(/(\d+)\s+juli/);
  if (!match) return null;
  return `2026-07-${String(parseInt(match[1])).padStart(2, "0")}`;
}

function parseSheetCSV(csv: string): DayBooking[] {
  const lines = csv.split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return [];
  
  const bookings: DayBooking[] = [];
  for (let i = 1; i < lines.length; i++) {
    // Simple CSV parse (no commas in values expected)
    const cols = lines[i].split(",");
    const dateKey = parseDateFromSheet(cols[0] || "");
    if (!dateKey) continue;

    const groups: string[] = [];
    if (cols[1]?.trim()) groups.push(cols[1].trim().replace(/\+/g, " & "));
    if (cols[2]?.trim()) groups.push(cols[2].trim().replace(/\+/g, " & "));

    bookings.push({
      dateKey,
      groups,
      personCount: parseInt(cols[3]) || 0,
      roomsBooked: parseInt(cols[4]) || 0,
      maxPersons: parseInt(cols[5]) || 9,
      maxRooms: parseInt(cols[6]) || 5,
    });
  }
  return bookings;
}

function useSheetBookings() {
  const [bookings, setBookings] = useState<DayBooking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(SHEET_CSV_URL)
      .then((r) => r.text())
      .then((csv) => {
        setBookings(parseSheetCSV(csv));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return { bookings, loading };
}

function getGuestsOnDate(bookings: DayBooking[], dateKey: string): { names: string[]; count: number; maxPersons: number } {
  const day = bookings.find((b) => b.dateKey === dateKey);
  if (!day) return { names: [], count: 0, maxPersons: 9 };
  return { names: day.groups, count: day.personCount, maxPersons: day.maxPersons };
}

const STAY_START = new Date(2026, 6, 5);
const STAY_END = new Date(2026, 6, 26);

const DAY_NAMES = ["Mån", "Tis", "Ons", "Tor", "Fre", "Lör", "Sön"];
const MONTH_NAMES = ["Januari", "Februari", "Mars", "April", "Maj", "Juni", "Juli", "Augusti", "September", "Oktober", "November", "December"];

function formatDateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function isInRange(d: Date): boolean {
  return d >= STAY_START && d <= STAY_END;
}

function getDaysInMonth(year: number, month: number): Date[] {
  const days: Date[] = [];
  const d = new Date(year, month, 1);
  while (d.getMonth() === month) {
    days.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return days;
}

const DateSelector = () => {
  const { bookings, loading } = useSheetBookings();
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("1 vuxen");
  const [transport, setTransport] = useState("egen-bil");
  const [submitted, setSubmitted] = useState(false);
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);
  const [viewMonth] = useState(6);

  const toggleDate = (dateKey: string) => {
    setSelectedDates((prev) =>
      prev.includes(dateKey) ? prev.filter((d) => d !== dateKey) : [...prev, dateKey]
    );
  };

  const handleSubmit = () => {
    if (selectedDates.length > 0 && name) {
      const sorted = [...selectedDates].sort();
      const from = parseInt(sorted[0].split("-")[2]);
      const to = parseInt(sorted[sorted.length - 1].split("-")[2]);
      const subject = encodeURIComponent(`Bokning Villa Galeotti – ${name}`);
      const transportText = transport === "egen-bil" ? "Har egen bil" : transport === "flygplats" ? "Vill bli hämtad på flygplatsen" : "Vill bli hämtad på tågstationen";
      const body = encodeURIComponent(
        `Hej Christian!\n\n${name} vill gärna komma till Villa Galeotti.\n\nDatum: ${from}–${to} juli 2026\nAntal dagar: ${selectedDates.length}\nSällskap: ${guests}\nTransport: ${transportText}\n\nHälsningar,\n${name}`
      );
      window.open(`mailto:christian@landgren.nu?subject=${subject}&body=${body}`, "_self");
      setSubmitted(true);
    }
  };

  const days = getDaysInMonth(2026, viewMonth);
  // Monday = 0, Sunday = 6 (ISO week)
  const firstDayOfWeek = (days[0].getDay() + 6) % 7;
  const paddingDays = Array.from({ length: firstDayOfWeek }, (_, i) => i);

  const sortedSelected = [...selectedDates].sort();
  const firstDate = sortedSelected.length > 0 ? sortedSelected[0] : null;
  const lastDate = sortedSelected.length > 0 ? sortedSelected[sortedSelected.length - 1] : null;

  return (
    <section id="booking" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-3 text-center">
            Välj dina dagar
          </h2>
          <p className="text-muted-foreground font-body text-center mb-10">
            Klicka på de dagar du vill komma. Du kan se vilka andra som redan är där.
          </p>

          {/* Calendar */}
          <div className="bg-background rounded-xl shadow-soft p-6 md:p-8 mb-8">
            {/* Month header */}
            <div className="flex items-center justify-center mb-6">
              <h3 className="font-display text-2xl font-medium text-foreground">
                {MONTH_NAMES[viewMonth]} 2026
              </h3>
            </div>

            {/* Day name headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAY_NAMES.map((d) => (
                <div key={d} className="text-center text-xs font-body font-medium text-muted-foreground py-1">
                  {d}
                </div>
              ))}
            </div>

            {/* Day cells */}
            <div className="grid grid-cols-7 gap-1">
              {paddingDays.map((i) => (
                <div key={`pad-${i}`} />
              ))}
              {days.map((day) => {
                const dateKey = formatDateKey(day);
                const inRange = isInRange(day);
                const isSelected = selectedDates.includes(dateKey);
                const { names, count, maxPersons } = getGuestsOnDate(bookings, dateKey);
                const spotsLeft = maxPersons - count;
                const isHovered = hoveredDate === dateKey;

                return (
                  <div key={dateKey} className="relative">
                    <button
                      disabled={!inRange}
                      onClick={() => inRange && toggleDate(dateKey)}
                      onMouseEnter={() => setHoveredDate(dateKey)}
                      onMouseLeave={() => setHoveredDate(null)}
                      className={`w-full aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-body transition-all relative ${
                        !inRange
                          ? "text-muted-foreground/30 cursor-default"
                          : isSelected
                          ? "bg-primary text-primary-foreground shadow-md ring-2 ring-primary/30"
                          : count > 0
                          ? "bg-secondary/10 text-foreground hover:bg-secondary/20 cursor-pointer"
                          : "bg-background text-foreground hover:bg-muted cursor-pointer border border-border"
                      }`}
                    >
                      <span className={`font-medium ${isSelected ? "text-lg" : ""}`}>
                        {day.getDate()}
                      </span>
                      {inRange && count > 0 && (
                        <span className={`text-[10px] leading-tight ${isSelected ? "text-primary-foreground/80" : "text-secondary"}`}>
                          {count}/{maxPersons}
                        </span>
                      )}
                      {isSelected && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center ring-2 ring-background">
                          <Check className="w-2.5 h-2.5 text-primary-foreground" />
                        </div>
                      )}
                    </button>

                    {/* Hover tooltip */}
                    {isHovered && inRange && (
                      <div className="absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-2 bg-foreground text-primary-foreground text-xs font-body rounded-lg px-3 py-2 whitespace-nowrap shadow-lg">
                        <div className="font-medium mb-0.5">
                          {day.getDate()} juli
                        </div>
                        {names.length > 0 ? (
                          <>
                            <div className="text-primary-foreground/70">
                              {names.join(", ")}
                            </div>
                            <div className="text-primary-foreground/50 mt-0.5">
                              {spotsLeft > 0
                                ? `${spotsLeft} platser kvar i huset`
                                : "Huset fullt – bo i närheten?"}
                            </div>
                          </>
                        ) : (
                          <div className="text-primary-foreground/70">Inga bokningar ännu</div>
                        )}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-foreground" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 mt-6 text-xs font-body text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded border border-border bg-background inline-block" /> Ledigt
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-secondary/10 inline-block" /> Delvis bokat
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-primary inline-block" /> Ditt val
              </span>
            </div>
          </div>

          {/* Guest list for selected period */}
          {selectedDates.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-background rounded-xl shadow-soft p-6 mb-8"
            >
              <h3 className="font-display text-lg font-medium text-foreground mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Vilka är där under dina dagar?
              </h3>
              <div className="space-y-2">
                {(() => {
                  // Collect unique groups across selected dates
                  const groupSet = new Map<string, number>();
                  for (const dateKey of selectedDates) {
                    const day = bookings.find((b) => b.dateKey === dateKey);
                    if (!day) continue;
                    for (const g of day.groups) {
                      groupSet.set(g, (groupSet.get(g) || 0) + 1);
                    }
                  }
                  const groups = Array.from(groupSet.entries());
                  if (groups.length === 0) {
                    return (
                      <p className="text-sm text-muted-foreground font-body">
                        Inga andra är bokade dessa dagar ännu – bli först! 🎉
                      </p>
                    );
                  }
                  return groups.map(([groupName, overlapCount]) => (
                    <div key={groupName} className="flex items-center justify-between py-2 px-3 bg-card rounded-lg">
                      <span className="font-body font-medium text-foreground">{groupName}</span>
                      <span className="text-xs text-muted-foreground font-body">
                        {overlapCount} gemensamma {overlapCount === 1 ? "dag" : "dagar"}
                      </span>
                    </div>
                  ));
                })()}
              </div>
            </motion.div>
          )}

          {/* Booking form */}
          {!submitted ? (
            <div className="bg-background rounded-xl p-8 shadow-soft">
              <h3 className="font-display text-xl font-medium text-foreground mb-2">
                Din anmälan
              </h3>
              {selectedDates.length > 0 && (
                <p className="text-sm text-muted-foreground font-body mb-6">
                  {selectedDates.length} {selectedDates.length === 1 ? "dag" : "dagar"} valda
                  {firstDate && lastDate && firstDate !== lastDate && (
                    <> · {parseInt(firstDate.split("-")[2])}–{parseInt(lastDate.split("-")[2])} juli</>
                  )}
                </p>
              )}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2 font-body">
                    Ditt sällskaps namn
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
                    Antal vuxna & barn
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value="1 vuxen">1 vuxen</option>
                    <option value="2 vuxna">2 vuxna</option>
                    <option value="1 vuxen + 1 barn">1 vuxen + 1 barn</option>
                    <option value="1 vuxen + 2 barn">1 vuxen + 2 barn</option>
                    <option value="1 vuxen + 3 barn">1 vuxen + 3 barn</option>
                    <option value="2 vuxna + 1 barn">2 vuxna + 1 barn</option>
                    <option value="2 vuxna + 2 barn">2 vuxna + 2 barn</option>
                    <option value="2 vuxna + 3 barn">2 vuxna + 3 barn</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm text-muted-foreground mb-3 font-body">
                  Hur tar ni er hit?
                </label>
                <div className="flex flex-col gap-2">
                  {[
                    { value: "egen-bil", label: "🚗 Egen bil" },
                    { value: "flygplats", label: "✈️ Hämtas på Pisa flygplats" },
                    { value: "tagstation", label: "🚂 Hämtas på Camaiore tågstation" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer border transition-all ${
                        transport === opt.value
                          ? "border-primary bg-primary/5"
                          : "border-border bg-card hover:border-primary/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="transport"
                        value={opt.value}
                        checked={transport === opt.value}
                        onChange={(e) => setTransport(e.target.value)}
                        className="accent-primary"
                      />
                      <span className="font-body text-foreground text-sm">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={selectedDates.length === 0 || !name}
                className="w-full bg-gradient-warm text-primary-foreground font-body font-medium py-4 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                {selectedDates.length === 0
                  ? "Välj dagar i kalendern ovan"
                  : "Skicka anmälan via mail"}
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
                Ett mail med din anmälan för {selectedDates.length} dagar i juli har öppnats.
                Skicka iväg det så återkommer Christian med en bekräftelse!
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setSelectedDates([]);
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

export default DateSelector;
