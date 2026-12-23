import { useEffect, useRef, useState } from "react";
import {
  Droplets, MapPin, Utensils, Mountain, Flag, Wind, Landmark,
  Star, Phone, Clock, ExternalLink, ChevronDown, Menu, X, Home as HomeIcon,
  Sparkles, TreePine, Sun, Moon, Thermometer, Car, Trash2, ScrollText,
  CigaretteOff, PawPrint, Users, LogOut, Package, BedDouble, Camera, Flame,
  KeyRound, MessageSquare, CalendarClock
} from "lucide-react";

/* ─── Asset URLs ─────────────────────────────────────────────────────────── */
const P = (typeof window !== "undefined" && window.location.hostname.endsWith(".github.io")) ? "/fountainhills-guide/" : "/";

// Real Primrose Palace photos
const EXTERIOR_IMG = P + "images/exterior-pool-dusk.jpg";
const GREAT_ROOM_IMG = P + "images/great-room-loft.jpg";
const PRIMARY_SUITE_IMG = P + "images/primary-suite.jpg";
const HOT_TUB_IMG = P + "images/hot-tub.jpg";
const PATIO_IMG = P + "images/patio-lounge-dusk.jpg";
const BEDROOM_QUEEN_IMG = P + "images/bedroom-queen.jpg";
const DINING_IMG = P + "images/dining-table.jpg";
const KITCHEN_IMG = P + "images/kitchen.jpg";
const LIVING_FIREPLACE_IMG = P + "images/living-room-fireplace.jpg";
const BEDROOM_TWO_IMG = P + "images/bedroom-two-beds.jpg";
const PRIMARY_SUITE2_IMG = P + "images/primary-suite-2.jpg";
const BATH_VANITY_IMG = P + "images/bathroom-vanity.jpg";
const BATH_SHOWER_IMG = P + "images/bathroom-shower.jpg";
const LIVING_DETAIL_IMG = P + "images/living-room-detail.jpg";

// Area imagery — free-license photos (Wikimedia Commons). These are hot-linked
// from Commons rather than bundled locally; if any fails to load, the card's
// copper-to-dusk gradient shows through so the layout never breaks. Swap in
// your own photos any time by replacing the URL constants below.
const FOUNTAIN_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Fountain_Hills_AZ_USA_The_Fountain_390031.jpg/1280px-Fountain_Hills_AZ_USA_The_Fountain_390031.jpg";
const MCDOWELL_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/McDowell_Mountains_at_sunset.jpg/1280px-McDowell_Mountains_at_sunset.jpg";
const SAGUARO_LAKE_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Saguaro_Lake-Arizona-and_marina.jpg/1280px-Saguaro_Lake-Arizona-and_marina.jpg";
const OLD_TOWN_SCOTTSDALE_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Scottsdale-Old_Town_Scottsdale-1.JPG/1280px-Scottsdale-Old_Town_Scottsdale-1.JPG";
const TALIESIN_WEST_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/TaliesinWest03_gobeirne.jpg/1280px-TaliesinWest03_gobeirne.jpg";
const SONORAN_DESERT_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Sonoran_Desert_Arizona.JPG/1280px-Sonoran_Desert_Arizona.JPG";
const FOUR_PEAKS_IMG = "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Four_Peaks%2C_Mazatzal_Mountains%2C_Arizona.jpg/1280px-Four_Peaks%2C_Mazatzal_Mountains%2C_Arizona.jpg";

/* ─── Nav sections ───────────────────────────────────────────────────────── */
const NAV_ITEMS = [
  { id: "property", label: "Your Home" },
  { id: "fountain", label: "The Fountain" },
  { id: "outdoors", label: "Outdoors" },
  { id: "golf", label: "Golf & Air" },
  { id: "daytrips", label: "Day Trips" },
  { id: "dining", label: "Dining" },
  { id: "tips", label: "Guest Tips" },
  { id: "rules", label: "House Rules" },
];

/* ─── Fade-up hook ───────────────────────────────────────────────────────── */
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ─── Section wrapper ────────────────────────────────────────────────────── */
function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  const ref = useFadeUp();
  return (
    <section id={id} className={`py-20 ${className}`}>
      <div ref={ref} className="container fade-up">
        {children}
      </div>
    </section>
  );
}

/* ─── Section heading ────────────────────────────────────────────────────── */
function SectionHeading({ icon: Icon, title, subtitle }: { icon: React.ElementType; title: string; subtitle?: string }) {
  return (
    <div className="mb-12 text-center">
      <div className="inline-flex items-center gap-2 mb-4">
        <Icon size={20} className="text-copper" />
        <span className="font-body text-sm uppercase tracking-widest text-copper font-bold">{title}</span>
      </div>
      {subtitle && (
        <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
      )}
      <div className="section-divider mt-4" />
    </div>
  );
}

/* ─── Attraction card (with graceful image fallback) ────────────────────── */
function AttractionCard({
  img, title, distance, description, tags, link
}: {
  img: string; title: string; distance?: string; description: string; tags?: string[]; link?: string;
}) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-border card-hover group">
      <div className="relative h-52 overflow-hidden bg-gradient-to-br from-copper/30 to-dusk/40">
        <img src={img} alt={title} loading="lazy"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {distance && (
          <div className="absolute top-3 right-3 bg-black/60 text-white text-xs font-body px-2 py-1 rounded-full flex items-center gap-1">
            <MapPin size={10} /> {distance}
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-foreground mb-2">{title}</h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed mb-3">{description}</p>
        {tags && (
          <div className="flex flex-wrap gap-1 mb-3">
            {tags.map(t => (
              <span key={t} className="text-xs font-body bg-sand text-muted-foreground px-2 py-0.5 rounded-full">{t}</span>
            ))}
          </div>
        )}
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-body text-copper hover:underline font-bold">
            Learn more <ExternalLink size={11} />
          </a>
        )}
      </div>
    </div>
  );
}

/* ─── Activity card (golf courses, balloon operators) ────────────────────── */
function ActivityCard({ icon: Icon, name, detail, hours, note }: { icon: React.ElementType; name: string; detail: string; hours?: string; note?: string }) {
  return (
    <div className="bg-white rounded-lg border border-border p-5 card-hover">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-copper/10 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Icon size={14} className="text-copper" />
        </div>
        <div>
          <h4 className="font-display text-base font-semibold text-foreground">{name}</h4>
          <p className="font-body text-xs text-muted-foreground mt-0.5">{detail}</p>
          {hours && (
            <p className="font-body text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
              <Clock size={10} /> {hours}
            </p>
          )}
          {note && <p className="font-body text-xs text-sage mt-1 italic">{note}</p>}
        </div>
      </div>
    </div>
  );
}

/* ─── Dining card ────────────────────────────────────────────────────────── */
function DiningCard({ name, type, note }: { name: string; type: string; note: string }) {
  return (
    <div className="flex items-start gap-3 py-4 border-b border-border last:border-0">
      <div className="w-8 h-8 rounded-full bg-sage/10 flex items-center justify-center flex-shrink-0">
        <Utensils size={14} className="text-sage" />
      </div>
      <div>
        <h4 className="font-display text-base font-semibold text-foreground">{name}</h4>
        <p className="font-body text-xs font-bold text-copper uppercase tracking-wide">{type}</p>
        <p className="font-body text-sm text-muted-foreground mt-0.5">{note}</p>
      </div>
    </div>
  );
}

/* ─── Tip card ───────────────────────────────────────────────────────────── */
function TipCard({ icon: Icon, title, body }: { icon: React.ElementType; title: string; body: string }) {
  return (
    <div className="bg-white rounded-xl border border-border p-6 card-hover">
      <div className="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mb-4">
        <Icon size={18} className="text-copper" />
      </div>
      <h4 className="font-display text-lg font-semibold text-foreground mb-2">{title}</h4>
      <p className="font-body text-sm text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}

/* ─── How-to card (home info: hot tub, thermostat, parking, trash) ───────── */
function HowToCard({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-sand rounded-2xl border border-border p-6">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-copper/15 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Icon size={15} className="text-copper" />
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">{title}</h3>
          <div className="font-body text-sm text-muted-foreground leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("property");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-cream font-body">

      {/* ── Sticky Nav ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}>
        <div className="container flex items-center justify-between h-16">
          <button onClick={() => scrollTo("property")} className="flex items-center gap-2">
            <span className={`font-display text-lg font-bold tracking-wide transition-colors ${scrolled ? "text-dusk" : "text-white"}`}>
              Veedu <em className={scrolled ? "text-copper not-italic" : "text-gold not-italic"}>Stays</em>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ id, label }) => (
              <button key={id} onClick={() => scrollTo(id)}
                className={`font-body text-sm px-3 py-1.5 rounded-full transition-all ${
                  activeSection === id
                    ? "bg-copper text-white"
                    : scrolled
                      ? "text-foreground hover:text-copper"
                      : "text-white/90 hover:text-white"
                }`}>
                {label}
              </button>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <button className={`md:hidden transition-colors ${scrolled ? "text-foreground" : "text-white"}`}
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-border shadow-lg">
            {NAV_ITEMS.map(({ id, label }) => (
              <button key={id} onClick={() => scrollTo(id)}
                className="w-full text-left px-6 py-3 font-body text-sm text-foreground hover:bg-sand hover:text-copper transition-colors border-b border-border/50 last:border-0">
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <img src={EXTERIOR_IMG} alt="Primrose Palace pool and patio at dusk with mountain views" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-dusk/60 via-dusk/30 to-dusk/70" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 rounded-full px-4 py-1.5 mb-6">
            <MapPin size={12} className="text-gold" />
            <span className="font-body text-xs text-white/90 tracking-widest uppercase">15843 E Primrose Dr · Fountain Hills, AZ 85268</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            Primrose Palace<br /><em className="text-gold">Sonoran Desert Escape</em>
          </h1>
          <p className="font-body text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed mb-8">
            A heated pool, private hot tub, and mountain views just minutes from the world's tallest fountain — your basecamp for Scottsdale, golf, and dark desert skies.
          </p>
          <button onClick={() => scrollTo("property")}
            className="inline-flex items-center gap-2 bg-copper hover:bg-copper-dark text-white font-body font-bold px-8 py-3 rounded-full transition-all duration-200 hover:scale-105">
            Explore Your Guide <ChevronDown size={16} />
          </button>
        </div>
      </div>

      {/* ── Property ── */}
      <Section id="property">
        <SectionHeading icon={HomeIcon} title="Your Home" subtitle="A spacious desert retreat with a heated pool, private hot tub, and sweeping mountain views — room for the whole group to spread out." />

        {/* Photo gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-10 rounded-2xl overflow-hidden">
          <div className="col-span-2 row-span-2">
            <img src={EXTERIOR_IMG} alt="Primrose Palace pool at dusk" className="w-full h-full object-cover" style={{minHeight: '280px'}} />
          </div>
          <img src={GREAT_ROOM_IMG} alt="Great room and loft" className="w-full h-36 object-cover" />
          <img src={PRIMARY_SUITE_IMG} alt="Primary suite" className="w-full h-36 object-cover" />
          <img src={DINING_IMG} alt="Dining area" className="w-full h-36 object-cover" />
          <img src={PATIO_IMG} alt="Covered patio lounge" className="w-full h-36 object-cover" />
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-2">Heated Pool | Hot Tub | Mountain Views</h2>
            <p className="font-body text-sm text-copper font-bold uppercase tracking-widest mb-4">Primrose Palace · 15843 E Primrose Drive</p>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              A grand two-story desert home built for groups — vaulted ceilings and an open loft overlooking the great room below. The chef's kitchen and long dining table anchor the main level, while the private backyard delivers a heated pool, a separate hot tub tucked behind its own fence, a covered patio lounge, a built-in grill, and cornhole under the desert sky. Five bedrooms and four bathrooms sleep up to twelve in comfort.
            </p>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { label: "Bedrooms", value: "5" },
                { label: "Bathrooms", value: "4" },
                { label: "Max Guests", value: "12" },
                { label: "To Old Town Scottsdale", value: "~30 min" },
                { label: "To Fountain Park", value: "~5 min" },
                { label: "To Sky Harbor Airport", value: "~40 min" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-sand rounded-lg p-3 text-center">
                  <p className="font-body text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
                  <p className="font-display text-lg font-semibold text-foreground">{value}</p>
                </div>
              ))}
            </div>
            <p className="font-body text-xs text-muted-foreground italic -mt-3 mb-6">Drive times are estimates without traffic.</p>
            <div className="bg-copper/5 border border-copper/20 rounded-xl p-4 space-y-2">
              <p className="font-body text-sm text-foreground">
                <strong className="text-copper">WiFi Network:</strong> <span className="italic text-muted-foreground">FH_Guest</span>
              </p>
              <p className="font-body text-sm text-foreground">
                <strong className="text-copper">WiFi Password:</strong> <span className="italic text-muted-foreground">happygue$t55</span>
              </p>
              <p className="font-body text-sm text-foreground">
                <strong className="text-copper">Check-in:</strong> <span className="italic text-muted-foreground">after 4:00 PM</span> · <strong className="text-copper">Check-out:</strong> <span className="italic text-muted-foreground">by 11:00 AM</span>
              </p>
              <p className="font-body text-sm text-foreground">
                <strong className="text-copper">Entry:</strong> <span className="italic text-muted-foreground">smart lock code</span>
              </p>
              <p className="font-body text-sm text-foreground">
                <strong className="text-copper">Lockbox:</strong> <span className="italic text-muted-foreground">at the front of the house on the right side, attached to the outdoor water faucet</span>
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold text-foreground">Inside Primrose Palace</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <img src={KITCHEN_IMG} alt="Kitchen" className="w-full h-36 object-cover rounded-xl mb-1" />
                <p className="font-body text-xs text-muted-foreground text-center">Chef's kitchen + wine fridge</p>
              </div>
              <div>
                <img src={LIVING_FIREPLACE_IMG} alt="Two-story great room" className="w-full h-36 object-cover rounded-xl mb-1" />
                <p className="font-body text-xs text-muted-foreground text-center">Two-story great room</p>
              </div>
              <div>
                <img src={BEDROOM_QUEEN_IMG} alt="Bedroom" className="w-full h-36 object-cover rounded-xl mb-1" />
                <p className="font-body text-xs text-muted-foreground text-center">Queen bedroom</p>
              </div>
              <div>
                <img src={HOT_TUB_IMG} alt="Private hot tub" className="w-full h-36 object-cover rounded-xl mb-1" />
                <p className="font-body text-xs text-muted-foreground text-center">Private hot tub</p>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-border p-4">
              <p className="font-body text-xs font-bold text-copper uppercase tracking-wide mb-2">Amenities Highlights</p>
              <div className="grid grid-cols-2 gap-1">
                {["Heated pool","Private hot tub","Mountain views","Built-in BBQ grill","Cornhole & yard games","Chef's kitchen + wine fridge","Primary suite wet bar","Dual-vanity bathrooms","Smart TVs throughout","Hardwood floors","High-speed WiFi"].map(a => (
                  <div key={a} className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-copper flex-shrink-0" />
                    <span className="font-body text-xs text-muted-foreground">{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* More of the home */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
          <div>
            <img src={PRIMARY_SUITE2_IMG} alt="Primary bedroom headboard" className="w-full h-32 object-cover rounded-xl mb-1" />
            <p className="font-body text-xs text-muted-foreground text-center">Primary suite</p>
          </div>
          <div>
            <img src={BEDROOM_TWO_IMG} alt="Bedroom with two beds" className="w-full h-32 object-cover rounded-xl mb-1" />
            <p className="font-body text-xs text-muted-foreground text-center">Second bedroom</p>
          </div>
          <div>
            <img src={BATH_VANITY_IMG} alt="Bathroom dual vanity" className="w-full h-32 object-cover rounded-xl mb-1" />
            <p className="font-body text-xs text-muted-foreground text-center">Dual-vanity bath</p>
          </div>
          <div>
            <img src={BATH_SHOWER_IMG} alt="Walk-in tiled shower" className="w-full h-32 object-cover rounded-xl mb-1" />
            <p className="font-body text-xs text-muted-foreground text-center">Walk-in tiled shower</p>
          </div>
        </div>

        {/* Pool safety note */}
        <div className="mt-10 bg-sand rounded-2xl border border-border p-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-copper/15 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Droplets size={15} className="text-copper" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">Pool &amp; Hot Tub</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                The heated pool and hot tub sit behind their own fenced gate — please keep it latched around children. Pool heat and hot tub settings are noted on the equipment panel; reach out if you'd like the pool warmed up before you arrive. Pool heating is $50 per day and needs 48 hours' notice. No lifeguard on duty — please swim responsibly.
              </p>
            </div>
          </div>
        </div>

        {/* Home how-tos */}
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <HowToCard icon={Droplets} title="Using the Hot Tub">
            <ol className="list-decimal pl-5 space-y-1">
              <li>Take the cover off. Please don't stand or sit on it.</li>
              <li>Check the water temperature on the topside panel.</li>
              <li>Press the Jets button to turn the jets on or off.</li>
              <li>Rinse off in the shower before getting in.</li>
              <li>No glass in or near the hot tub, and please supervise kids.</li>
              <li>Keep sessions to about 15–20 minutes when the water is hot.</li>
              <li>Put the cover back on when you're done.</li>
            </ol>
            <p className="mt-3">If the water looks cloudy or it isn't heating, just text us.</p>
          </HowToCard>
          <HowToCard icon={Thermometer} title="Thermostat">
            <p>The home has a Honeywell thermostat. Use the up and down arrows to set the temperature, and the Mode button to choose Heat, Cool or Auto.</p>
          </HowToCard>
          <HowToCard icon={Car} title="Parking">
            <p>There are 3 covered spots plus room for 4 more cars, and the garage is available to guests. The driveway is steep, so low cars may scrape — take it slowly.</p>
          </HowToCard>
          <HowToCard icon={Trash2} title="Trash">
            <p>Our team takes the bins to the road, so you just need to use the bins. There's no recycling here, so everything goes in the trash bins.</p>
          </HowToCard>
        </div>
      </Section>

      {/* ── The Fountain ── */}
      <section id="fountain" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={FOUNTAIN_IMG} alt="The Fountain Hills fountain" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-dusk/80" />
        </div>
        <div className="container relative z-10 fade-up">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <Droplets size={20} className="text-gold" />
              <span className="font-body text-sm uppercase tracking-widest text-gold font-bold">The World-Famous Fountain</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              The Town's<br /><em className="text-gold">Namesake Landmark</em>
            </h2>
            <p className="font-body text-white/80 max-w-2xl mx-auto leading-relaxed">
              Fountain Hills was built around one extraordinary feature: a fountain that once ranked the tallest in the world. It's still the centerpiece of daily life here — and it's only about a 5-minute drive from your door.
            </p>
            <div className="section-divider mt-4" style={{ background: "linear-gradient(to right, transparent, oklch(0.80 0.13 85), transparent)" }} />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {[
              { icon: Sparkles, title: "560 Feet at Peak", body: "With all three pumps running, the fountain reaches 560 feet — the world's fourth-tallest fountain and the tallest currently operating in the U.S. On a typical day, two pumps send it about 300 feet into the air." },
              { icon: Clock, title: "Sprays Hourly", body: "The fountain runs for about 15 minutes on the hour, every hour from 9am to 9pm daily. Time your visit to Fountain Park around the hour for the best show." },
              { icon: Landmark, title: "Built in 1970", body: "The fountain and the planned community around it were developed starting in 1970 — Fountain Park remains the social heart of town, with walking paths, grassy lawns, and lake views." },
              { icon: Star, title: "Avenue of the Fountains", body: "The pedestrian promenade leading to the park hosts a Farmers Market every Wednesday (Nov–Apr, 10am–2pm) alongside Art on the Avenue, showcasing 50+ local artists with live music." },
            ].map(tip => (
              <div key={tip.title} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-5 card-hover">
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center mb-3">
                  <tip.icon size={14} className="text-gold" />
                </div>
                <h4 className="font-display text-sm font-semibold text-white mb-1">{tip.title}</h4>
                <p className="font-body text-xs text-white/70 leading-relaxed">{tip.body}</p>
              </div>
            ))}
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center">
            <p className="font-body text-white/80 text-sm mb-3">
              <strong className="text-gold">Pro tip:</strong> Grab dinner along the Avenue of the Fountains and time your stroll for the top of the hour — the fountain's evening spray lit up at dusk is one of the best free shows in the Valley.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="https://www.experiencefountainhills.org/p/about/live-feed" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 bg-gold/20 hover:bg-gold/30 border border-gold/40 text-gold text-xs font-body font-bold px-4 py-2 rounded-full transition-colors">
                Fountain Live Feed &amp; Info <ExternalLink size={11} />
              </a>
              <a href="https://www.fountainhillsaz.gov/696/Fountain-Park" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs font-body font-bold px-4 py-2 rounded-full transition-colors">
                Fountain Park <ExternalLink size={11} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Outdoors & Dark Sky ── */}
      <Section id="outdoors" className="bg-sand">
        <SectionHeading icon={Mountain} title="Outdoors & Dark Sky" subtitle="Desert trails by day, some of the darkest skies in metro Phoenix by night — Fountain Hills is built for both." />
        <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
          <img src={MCDOWELL_IMG} alt="McDowell Mountains at sunset"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }}
            className="rounded-2xl shadow-lg w-full h-72 object-cover bg-gradient-to-br from-copper/30 to-dusk/40" />
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-3">McDowell Mountain Regional Park</h3>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Just up the road, this 21,000+ acre county park offers 50 miles of multi-use trails for hiking, mountain biking, and horseback riding, plus camping, birdwatching, and some of the best stargazing near Phoenix. Fountain Hills also maintains its own in-town McDowell Mountain Preserve trailheads for an easy morning hike without leaving town.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { icon: TreePine, text: "50 miles of trails" },
                { icon: Mountain, text: "Hiking & mountain biking" },
                { icon: Star, text: "Dark-sky stargazing" },
                { icon: HomeIcon, text: "Camping from $20/night" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon size={14} className="text-sage flex-shrink-0" />
                  <span className="font-body text-sm text-muted-foreground">{text}</span>
                </div>
              ))}
            </div>
            <div className="font-body text-sm text-muted-foreground bg-white rounded-lg p-3 border border-border">
              <strong>Hours:</strong> May–Oct 5am–9pm · Nov–Apr 6am–8pm<br />
              <strong>Address:</strong> 16300 McDowell Mountain Park Dr, Fort McDowell, AZ<br />
              <strong>Entry:</strong> Day-use fee applies — check current rates before you go
            </div>
          </div>
        </div>

        {/* Dark Sky callout */}
        <div className="mb-10 bg-dusk text-white rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
              <Moon size={18} className="text-gold" />
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold mb-1">World's 17th International Dark Sky Community</h4>
              <p className="font-body text-sm text-white/75 leading-relaxed">
                Fountain Hills is a certified International Dark Sky Community — one of only a handful in the world at the time of designation. Low light pollution means genuinely dark, star-filled nights right from the backyard hot tub, and the town is home to an International Dark Sky Discovery Center. Best viewing is on a clear, moonless night away from streetlights.
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Mountain, title: "In-Town Hiking", body: "Fountain Hills' own McDowell Mountain Preserve trailheads offer quick desert hikes without a drive. For bigger terrain, McDowell Mountain Regional Park is about 10 minutes away." },
            { icon: Droplets, title: "Saguaro Lake & Salt River", body: "Kayak, paddleboard, or boat on Saguaro Lake, or float the Lower Salt River — both part of the Tonto National Forest lakes chain, roughly 25–30 minutes from the house." },
            { icon: Star, title: "Stargazing at Home", body: "Skip the drive — Fountain Hills' Dark Sky Community status means the pool deck and hot tub are already a solid spot for stargazing on a clear night." },
            { icon: Sun, title: "Best Time to Visit", body: "October through April brings the most comfortable hiking and pool weather. Summer days are hot (June–Aug), but mornings and evenings by the pool stay pleasant." },
          ].map(tip => <TipCard key={tip.title} {...tip} />)}
        </div>
      </Section>

      {/* ── Golf & Ballooning ── */}
      <Section id="golf">
        <SectionHeading icon={Flag} title="Golf & Sunrise Ballooning" subtitle="Fountain Hills and its Scottsdale neighbors are home to some of Arizona's most celebrated desert golf — and some of its best hot air ballooning." />
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">Desert Golf Courses</h3>
            <div className="space-y-3">
              <ActivityCard icon={Flag} name="SunRidge Canyon Golf Club" detail="Keith Foster design — the closing 'Wicked Six' holes are ranked among the best finishing stretches in the country. Par 71, 6,823 yards." note="In Fountain Hills" />
              <ActivityCard icon={Flag} name="Eagle Mountain Golf Club" detail="Scott Miller design carved through natural box canyons and rolling desert terrain. Par 71, 6,800 yards." note="In Fountain Hills" />
              <ActivityCard icon={Flag} name="We-Ko-Pa Golf Club — Saguaro Course" detail="Bill Coore & Ben Crenshaw design, ranked the #1 public-access course in Arizona. Par 71, 6,966 yards." note="~15 min away" />
              <ActivityCard icon={Flag} name="We-Ko-Pa Golf Club — Cholla Course" detail="Scott Miller design weaving through untouched Sonoran desert with wide, forgiving fairways. Par 71, 7,225 yards." note="~15 min away" />
              <ActivityCard icon={Flag} name="Desert Canyon Golf Club" detail="John Allen design with dramatic elevation changes through canyon terrain — hole #7 has been voted Arizona's best. Par 71, 6,415 yards." note="In Fountain Hills" />
            </div>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">Sunrise Hot Air Ballooning</h3>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              The Sonoran Desert north of Scottsdale is one of the most popular hot-air-balloon regions in the country — calm morning air and wide-open desert make for smooth sunrise flights over saguaro forests, with the McDowell Mountains and, on clear days, the Superstitions on the horizon. Most operators launch from the desert near Fort McDowell, about 15–20 minutes from the house, and include a traditional champagne toast on landing.
            </p>
            <div className="space-y-3">
              <ActivityCard icon={Wind} name="Hot Air Expeditions" detail="Sunrise Sonoran Desert flights with a hot breakfast and champagne toast." />
              <ActivityCard icon={Wind} name="Rainbow Ryders" detail="One of the longest-running balloon operators in the Phoenix/Scottsdale area." />
              <ActivityCard icon={Wind} name="Arizona Balloon Flights" detail="Scottsdale-based sunrise and sunset flights over the Sonoran Desert." />
            </div>
            <div className="mt-4 bg-copper/5 border border-copper/20 rounded-xl p-4">
              <p className="font-body text-xs text-muted-foreground"><strong className="text-copper">Book ahead:</strong> Flights depend on calm winds and are often rescheduled at short notice — book early in your stay so there's flexibility for a weather delay.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Day Trips ── */}
      <Section id="daytrips" className="bg-sand">
        <SectionHeading icon={MapPin} title="Day Trips" subtitle="Scottsdale's galleries and nightlife, Frank Lloyd Wright's desert studio, and lake days in the Tonto National Forest — all within about half an hour." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AttractionCard
            img={OLD_TOWN_SCOTTSDALE_IMG}
            title="Old Town Scottsdale"
            distance="~30 min"
            description="Galleries, boutique shopping, rooftop bars, and the Scottsdale Waterfront — Fountain Hills' glamorous next-door neighbor. The Thursday ArtWalk and Scottsdale Fashion Square are both easy evening trips."
            tags={["Nightlife", "Galleries", "Shopping", "Dining"]}
            link="https://www.oldtownscottsdale.org"
          />
          <AttractionCard
            img={TALIESIN_WEST_IMG}
            title="Taliesin West"
            distance="~20 min"
            description="Frank Lloyd Wright's winter home, studio, and architecture school, built into the desert foothills. Now a UNESCO World Heritage Site with guided tours of the grounds and workshops."
            tags={["Architecture", "UNESCO Site", "Guided Tours"]}
            link="https://franklloydwright.org/taliesin-west/"
          />
          <AttractionCard
            img={SAGUARO_LAKE_IMG}
            title="Saguaro Lake"
            distance="~25 min"
            description="Boat, kayak, or paddleboard on this scenic lake in the Tonto National Forest, ringed by saguaro-studded cliffs. The marina rents watercraft, and the Salt River nearby is popular for float trips."
            tags={["Boating", "Kayaking", "Lake Day"]}
            link="https://www.fs.usda.gov/detail/tonto"
          />
          <AttractionCard
            img={SONORAN_DESERT_IMG}
            title="Fort McDowell Casino & Adventures"
            distance="~15 min"
            description="Gaming, dining, and entertainment on Fort McDowell Yavapai Nation land, plus Fort McDowell Adventures for off-road desert tours and horseback rides — many hot air balloon flights also launch from this area."
            tags={["Casino", "Off-Roading", "Entertainment"]}
            link="https://www.fortmcdowellcasino.com"
          />
          <AttractionCard
            img={FOUR_PEAKS_IMG}
            title="Four Peaks & Tonto National Forest"
            distance="~45 min"
            description="The iconic four-pointed silhouette on the eastern horizon marks the Four Peaks Wilderness — home to popular hiking trails and the historic Four Peaks amethyst mine. Part of the vast Tonto National Forest."
            tags={["Hiking", "Wilderness", "Scenic Drive"]}
            link="https://www.fs.usda.gov/detail/tonto"
          />
          <AttractionCard
            img={MCDOWELL_IMG}
            title="McDowell Mountain Regional Park"
            distance="~10 min"
            description="21,000+ acres of Sonoran desert trails right next door — hiking, mountain biking, horseback riding, and some of the best stargazing near Phoenix."
            tags={["Hiking", "Mountain Biking", "Stargazing"]}
            link="https://www.experiencefountainhills.org/p/about/regional-park"
          />
        </div>
      </Section>

      {/* ── Dining ── */}
      <Section id="dining">
        <SectionHeading icon={Utensils} title="Dining" subtitle="Fountain Hills' small-town dining scene punches above its weight, and Scottsdale's full restaurant landscape is minutes away." />
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-border p-6">
            <h3 className="font-display text-xl font-semibold text-foreground mb-1">In Fountain Hills</h3>
            <p className="font-body text-xs text-muted-foreground mb-4">Local favorites along and near the Avenue of the Fountains</p>
            {[
              { name: "Alexander's Greek Kitchen", type: "Mediterranean / Greek", note: "Beloved for authentic, old-world-style Greek cooking." },
              { name: "Pietro's", type: "Italian / Seafood", note: "A fine-dining favorite — try the eggplant parmesan." },
              { name: "Sapori D'Italia", type: "Italian / Pizza", note: "Known for calamari and a classic Caesar salad." },
              { name: "Arrivederci Cucina Italiana", type: "Italian", note: "One of the town's most consistent Italian kitchens — try the fettuccine." },
              { name: "Oka Sushi", type: "Japanese / Seafood", note: "A local go-to for sushi and standout fried rice." },
              { name: "Saddle Bronc Grill", type: "American / Bar", note: "Fall-off-the-bone ribs and a Prime Rib Special." },
              { name: "Phil's Filling Station Grill", type: "American / '50s Diner", note: "Classic diner fare in a fun, retro setting." },
            ].map(d => <DiningCard key={d.name} {...d} />)}
          </div>
          <div className="bg-white rounded-2xl border border-border p-6">
            <h3 className="font-display text-xl font-semibold text-foreground mb-1">Worth the Drive</h3>
            <p className="font-body text-xs text-muted-foreground mb-4">Scottsdale &amp; the Salt River area, ~15–30 minutes away</p>
            {[
              { name: "Old Town Scottsdale restaurants", type: "Everything", note: "From rooftop cocktail bars to James Beard-nominated tasting menus — Scottsdale's dining scene is one of the Valley's best." },
              { name: "We-Ko-Pa / Fort McDowell dining", type: "Casino & Resort", note: "Multiple dining options at Fort McDowell Casino, a short drive down Fort McDowell Rd." },
              { name: "Saguaro Lake Ranch / Marina", type: "Lakeside", note: "Grab a bite after a morning on the water at Saguaro Lake." },
              { name: "M All American Sports Grill", type: "American / Bar", note: "Pizza, burgers, and seafood in a casual sports-bar setting." },
            ].map(d => <DiningCard key={d.name} {...d} />)}
          </div>
        </div>
      </Section>

      {/* ── Guest Tips ── */}
      <Section id="tips" className="bg-sand">
        <SectionHeading icon={Star} title="Guest Tips" subtitle="Everything you need to know to make the most of your stay at Primrose Palace." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {[
            { icon: Droplets, title: "Fountain Timing", body: "The fountain sprays for about 15 minutes on the hour, 9am–9pm. Plan your Fountain Park visit or Avenue of the Fountains dinner around the top of the hour." },
            { icon: MapPin, title: "Getting Around", body: "A car is recommended — Fountain Hills is walkable around the Avenue of the Fountains, but Scottsdale, golf courses, and the lakes all require a short drive." },
            { icon: Sun, title: "Best Time to Visit", body: "October–April offers the most comfortable weather for hiking and golf. Summer (June–August) is hot during the day but pool- and hot-tub-perfect in the evenings." },
            { icon: Moon, title: "Dark Sky Nights", body: "Fountain Hills is a certified International Dark Sky Community — turn off patio lights on a clear night for excellent stargazing right from the backyard." },
            { icon: Wind, title: "Book Balloon Flights Early", body: "Hot air balloon rides depend on calm morning winds and are sometimes rescheduled. Book early in your stay so there's room to reschedule if needed." },
            { icon: Phone, title: "Emergency Contacts", body: "Fountain Hills Marshal's Office (non-emergency): 480-837-8971 · HonorHealth Scottsdale Shea Medical Center: ~15 min away. Wildlife note: javelina, coyotes, and rattlesnakes are present in the desert — keep a respectful distance." },
          ].map(tip => <TipCard key={tip.title} {...tip} />)}
        </div>

        {/* Distance reference */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <h3 className="font-display text-xl font-semibold text-foreground mb-4 text-center">Distance Reference</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { place: "Fountain Park", dist: "~5 min drive" },
              { place: "Old Town Scottsdale", dist: "~30 min drive" },
              { place: "Taliesin West", dist: "~20 min drive" },
              { place: "McDowell Mountain Regional Park", dist: "~10 min drive" },
              { place: "Fort McDowell Casino", dist: "~15 min drive" },
              { place: "Saguaro Lake", dist: "~25 min drive" },
              { place: "Sky Harbor Airport", dist: "~40 min drive" },
              { place: "Four Peaks Wilderness", dist: "~45 min drive" },
            ].map(({ place, dist }) => (
              <div key={place} className="text-center p-3 bg-sand rounded-lg">
                <p className="font-body text-xs text-muted-foreground">{place}</p>
                <p className="font-display text-sm font-semibold text-copper mt-1">{dist}</p>
              </div>
            ))}
          </div>
          <p className="font-body text-xs text-muted-foreground italic text-center mt-4">Drive times are estimates without traffic.</p>
        </div>
      </Section>

      {/* ── House Rules ── */}
      <Section id="rules">
        <SectionHeading icon={ScrollText} title="House Rules" subtitle="A few simple guidelines so everyone enjoys Primrose Palace — and so it stays lovely for the next guests too." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {[
            { icon: CigaretteOff, title: "Smoking", body: "No smoking or vaping inside the home or on the patios. Smoking is allowed elsewhere outside." },
            { icon: Users, title: "Visitors", body: "Visitors are welcome as long as the total number of people stays within the maximum guest count. No events or parties." },
            { icon: PawPrint, title: "Pets", body: "Pets are welcome with a pet fee. No approval is needed within the pet limit; if you'd like to bring more pets, please reach out first. Pets may never be left alone in the home." },
            { icon: Flame, title: "Fireplace", body: "Please don't use the fireplace." },
            { icon: CalendarClock, title: "Early Check-in", body: "Early check-in is free, subject to availability. Just ask." },
            { icon: Clock, title: "Late Check-out", body: "Late check-out usually isn't possible, but if the next night is free, you're welcome to book it." },
            { icon: Package, title: "Supplies", body: "We provide a starter supply of household essentials, toiletries, coffee and basic cooking staples. Pantry foods such as rice and pasta aren't provided." },
            { icon: BedDouble, title: "Spare Bedding", body: "Spare bedding is in the closets or in nearby storage benches or coffee tables. All sofa beds are queen size." },
            { icon: Camera, title: "Cameras", body: "Exterior cameras overlook the driveway, plus doorbell cameras." },
            { icon: KeyRound, title: "Lost Items", body: "If you leave something behind, we'll gladly mail it back. Just send us a prepaid UPS label." },
          ].map(tip => <TipCard key={tip.title} {...tip} />)}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center">
                <LogOut size={18} className="text-copper" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground">Check-out Steps</h3>
            </div>
            <p className="font-body text-sm text-muted-foreground mb-3">Check-out is by 11:00 AM. Before you go:</p>
            <ol className="font-body text-sm text-muted-foreground leading-relaxed list-decimal pl-5 space-y-1">
              <li>Leave beds and used towels where they are.</li>
              <li>Put used dishes in the dishwasher.</li>
              <li>Turn off the lights.</li>
              <li>Lock all doors and windows.</li>
            </ol>
          </div>
          <div className="bg-dusk text-white rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                <MessageSquare size={18} className="text-gold" />
              </div>
              <h3 className="font-display text-xl font-semibold">Questions? Text Us</h3>
            </div>
            <p className="font-body text-sm text-white/75 leading-relaxed mb-4">
              Texting is the quickest way to reach us — we're happy to help with anything during your stay.
            </p>
            <a href="sms:+15619077476"
              className="inline-flex items-center gap-2 bg-copper hover:bg-copper-dark text-white font-body font-bold px-6 py-3 rounded-full transition-all duration-200">
              <Phone size={16} /> Text Veedu: (561) 907-7476
            </a>
          </div>
        </div>
      </Section>

      {/* ── Footer ── */}
      <footer className="bg-dusk text-white py-12">
        <div className="container text-center">
          <div className="flex flex-col items-center gap-2 mb-4">
            <span className="font-display text-2xl font-bold tracking-wide">Veedu <em className="text-gold not-italic">Stays</em></span>
            <p className="font-body text-xs text-white/60">15843 E Primrose Drive · Fountain Hills, AZ 85268</p>
          </div>
          <p className="font-body text-sm text-white/60 max-w-lg mx-auto leading-relaxed mb-6">
            We hope this guide helps you make the most of your stay. Turn on the pool lights, look up at the stars, and enjoy the desert.
          </p>
          <p className="font-display text-lg text-gold mb-6">Enjoy your stay! — Veedu</p>
          <div className="flex flex-wrap justify-center gap-4 text-xs font-body text-white/50">
            <a href="https://www.experiencefountainhills.org" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Experience Fountain Hills</a>
            <span>·</span>
            <a href="https://www.fountainhillsaz.gov" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Town of Fountain Hills</a>
            <span>·</span>
            <a href="https://www.oldtownscottsdale.org" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Old Town Scottsdale</a>
          </div>
          <p className="font-body text-xs text-white/30 mt-6">
            Guest Guidebook · 15843 E Primrose Dr, Fountain Hills, AZ · Updated 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
