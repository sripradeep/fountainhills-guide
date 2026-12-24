/* The Primrose Palace guide, laid out like the Veedu Stays and Grapevine Stays guides:
 * header, hero, House Essentials card, then Your Stay and the area sections. */
import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight, Car, Clock, Compass, Dog, Footprints, Lock, Download, Droplets, ExternalLink, Home as HomeIcon, Info, Key, MapPin,
  MessageCircle, Moon, Mountain, Navigation, Route, ScrollText, Share, Sparkles, Star, Thermometer, Ticket, Trash2, Utensils, Waves,
  Wifi, Wind, X,
} from "lucide-react";
import {
  CardLink, HOST_PHONE, HOST_SMS, SearchButton, SearchOverlay, canSaveToHomeScreen, copyText, isIOS, slugify,
  useAppManifest, useHashJump, useRetractingHeader, useSearchShortcut,
} from "@/components/GuestTools";
import * as C from "./content";
import DriveMap from "./DriveMap";

const HOWTO_ICONS: Record<C.HowTo["icon"], ReactNode> = {
  pool: <Waves />,
  tub: <Droplets />,
  thermo: <Thermometer />,
  trash: <Trash2 />,
};

const NAV: [string, string][] = [
  ["fountain", "The Fountain"],
  ["outdoors", "Outdoors"],
  ["hikes", "Hikes"],
  ["things", "Things to Do"],
  ["daytrips", "Trips & Drives"],
  ["dining", "Dining"],
  ["tips", "Guest Tips"],
  ["rules", "House Rules"],
  ["distances", "Distances"],
];

/* ─── Small building blocks ──────────────────────────────────────────────── */

function Photo({ src, label, alt, style }: { src: string; label: string; alt?: string; style?: React.CSSProperties }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="ph" style={style}>
      <div className="ph-fallback">
        <MapPin />
        <div>{label}</div>
      </div>
      <img src={src} alt={alt ?? label} loading="lazy" className={failed ? "failed" : undefined} onError={() => setFailed(true)} />
    </div>
  );
}

function SectionHead({ icon, kicker, title, accent, lede, id }: { icon: ReactNode; kicker?: string; title: string; accent: string; lede?: ReactNode; id?: string }) {
  return (
    <div className="section-head" id={id}>
      {kicker && (
        <div className="section-kicker">
          {icon}
          {kicker}
        </div>
      )}
      <h2>
        {title} <span className="italic-accent">{accent}</span>
      </h2>
      {lede && <p>{lede}</p>}
      <div className="divider" />
    </div>
  );
}

function TipBox({ title = "Insider Tip", icon, children, id, cat = "Tips" }: { title?: string; icon?: ReactNode; children: ReactNode; id?: string; cat?: string }) {
  return (
    <div className="tip-box" id={id} data-search-title={id ? title : undefined} data-search-cat={id ? cat : undefined}>
      <div className="star">{icon ?? <Star />}</div>
      <div>
        <h4>{title}</h4>
        <div style={{ color: "var(--muted)", fontSize: ".95rem" }}>{children}</div>
      </div>
    </div>
  );
}

function AttractionCard({ a, prefix, cat, feature }: { a: C.Attraction; prefix: string; cat: string; feature?: boolean }) {
  const id = `${prefix}-${slugify(a.title)}`;
  return (
    <div className={`card${feature ? " feature" : ""}`} id={id} data-search-title={a.title} data-search-cat={cat} style={{ position: "relative" }}>
      <div className="card-media">
        <Photo src={a.img} label={a.title} />
        {a.distance && (
          <div className="badge">
            <MapPin />
            <span>{a.distance}</span>
          </div>
        )}
      </div>
      <div className="card-body">
        <h3>{a.title}</h3>
        <p>{a.description}</p>
        {a.facts && (
          <div style={{ marginBottom: 14 }}>
            {a.facts.map(([k, v]) => (
              <p className="meta" key={k} style={{ flex: "none" }}>
                <b>{k}:</b> {v}
              </p>
            ))}
          </div>
        )}
        <div className="tags">
          {a.tags.map(t => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        {a.link && (
          <a className="learn" href={a.link} target="_blank" rel="noopener noreferrer">
            Learn more <ExternalLink />
          </a>
        )}
      </div>
    </div>
  );
}

function ListCard({ id, cat, title, kicker, children, boost }: { id: string; cat: string; title: string; kicker?: string; children: ReactNode; boost?: number }) {
  return (
    <div className="rule-card" id={id} data-search-title={title} data-search-cat={cat} data-search-boost={boost}>
      <CardLink id={id} />
      {kicker && <span className="kicker">{kicker}</span>}
      <h4>{title}</h4>
      {children}
    </div>
  );
}

const mapsUrl = (q: string) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const shortAddr = (a: string) => a.replace(/,\s*AZ\s*\d{5}$/, "");

function MapLink({ q, children = "Map" }: { q: string; children?: ReactNode }) {
  return (
    <a href={mapsUrl(q)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function EatCard({ d }: { d: C.Eat }) {
  return (
    <ListCard id={"dining-" + slugify(d.name)} cat="Dining" title={d.name} kicker={[d.type, d.price].filter(Boolean).join(" · ")}>
      <p>{d.note}</p>
      <p className="meta">
        <MapPin />
        <span>
          {d.area && <>{d.area} · </>}
          {d.mins !== undefined && <>~{d.mins} min drive · </>}
          <MapLink q={d.address} />
        </span>
      </p>
      {d.tags && d.tags.length > 0 && (
        <div className="tags card-tags">
          {d.tags.map(t => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      )}
    </ListCard>
  );
}

function HikeCard({ h }: { h: C.Hike }) {
  const kicker = [h.difficulty, `${h.miles} mi ${h.route}`, h.gain ? `${h.gain.toLocaleString("en-US")} ft gain` : ""].filter(Boolean).join(" · ");
  return (
    <ListCard id={"hike-" + slugify(h.name)} cat="Hikes" title={h.name} kicker={kicker}>
      <p>{h.note}</p>
      <p className="meta">
        <MapPin />
        <span>
          <MapLink q={`${h.trailhead}, ${h.address}`}>{h.trailhead}</MapLink>
          {h.mins !== undefined && <> · ~{h.mins} min drive</>}
        </span>
      </p>
      <p className="meta">
        <Ticket />
        <span>{h.fee}</span>
      </p>
      <p className="meta">
        <Dog />
        <span>{h.dogs}</span>
      </p>
      <p className="note">{h.season}</p>
    </ListCard>
  );
}

function ThingCard({ t, cat }: { t: C.Thing; cat: string }) {
  const kicker = [t.seasonal ? "Seasonal" : "", t.mins !== undefined ? `~${t.mins} min drive` : "", t.price].filter(Boolean).join(" · ");
  return (
    <ListCard id={"thing-" + slugify(t.name)} cat={cat} title={t.name} kicker={kicker}>
      <p>{t.note}</p>
      <p className="meta">
        <Clock />
        <span>{t.hours}</span>
      </p>
      <p className="meta">
        <Ticket />
        <span>Booking: {t.booking}</span>
      </p>
      <p className="meta">
        <MapPin />
        <MapLink q={t.address}>{shortAddr(t.address)}</MapLink>
      </p>
    </ListCard>
  );
}

function DriveCard({ d }: { d: C.ScenicDrive }) {
  return (
    <ListCard id={"drive-" + slugify(d.name)} cat="Scenic Drives" title={d.name} kicker={`About ${d.miles} mi · ${d.time}`}>
      <p>{d.highlights}</p>
      <p className="meta">
        <Route />
        <span>{d.route}</span>
      </p>
      <p className="meta">
        <Car />
        <span>{d.road}</span>
      </p>
      <p className="meta">
        <Info />
        <span>
          <b>Now:</b> {d.status}
        </span>
      </p>
      <p className="note">Best: {d.season}</p>
    </ListCard>
  );
}

/* ─── House Essentials card ──────────────────────────────────────────────── */

function QuickCard() {
  const [copied, setCopied] = useState(false);
  const [save, setSave] = useState(false);
  const [help, setHelp] = useState(false);
  useEffect(() => {
    setSave(canSaveToHomeScreen() && localStorage.getItem("pp-save-hidden") !== "1");
  }, []);
  const copy = () =>
    copyText(C.WIFI_PASSWORD).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }, () => undefined);
  const actions: [string, ReactNode, string, boolean][] = [
    [C.MAPS_URL, <Navigation key="d" />, "Directions", true],
    ["#entry", <Key key="e" />, "Entry", false],
    ["#parking", <Car key="p" />, "Parking", false],
    ["#howto", <Waves key="h" />, "How-Tos", false],
    [HOST_SMS, <MessageCircle key="t" />, "Text Host", false],
  ];
  return (
    <section className="quick" id="essentials" aria-label="House essentials">
      <div className="wrap">
        <div className="quick-card">
          <div className="qc-title">
            <HomeIcon />
            House Essentials
          </div>
          <div className="qc-times">
            <div>
              <div className="qc-label">Check-in after</div>
              <div className="qc-value">{C.CHECKIN}</div>
            </div>
            <div className="qc-sep" />
            <div>
              <div className="qc-label">Check-out by</div>
              <div className="qc-value">{C.CHECKOUT}</div>
            </div>
          </div>
          <div className="qc-wifi">
            <div className="ico">
              <Wifi />
            </div>
            <div className="qc-wifi-text">
              <div className="qc-label">WiFi · {C.WIFI_NETWORK}</div>
              <code>{C.WIFI_PASSWORD}</code>
            </div>
            <button className={`qc-copy${copied ? " done" : ""}`} type="button" onClick={copy}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="qc-lockbox">
            <div className="ico">
              <Lock />
            </div>
            <div>
              <div className="qc-label">Lockbox</div>
              <p>{C.LOCKBOX}</p>
            </div>
          </div>
          <div className="qc-actions">
            {actions.map(([href, icon, label, ext]) => (
              <a key={label} href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="ico">{icon}</span>
                {label}
              </a>
            ))}
          </div>
          {save && (
            <div className="qc-save">
              <button className="qc-save-btn" type="button" onClick={() => setHelp(h => !h)}>
                <Download />
                Save this guide to your home screen
              </button>
              <button
                className="qc-save-close"
                type="button"
                aria-label="Hide this tip"
                onClick={() => {
                  localStorage.setItem("pp-save-hidden", "1");
                  setSave(false);
                }}
              >
                <X size={18} />
              </button>
              {help && (
                <div className="qc-save-help">
                  {isIOS() ? (
                    <p>
                      Tap <b>Share</b> <Share className="inline" /> in your browser, then <b>Add to Home Screen</b>.
                    </p>
                  ) : (
                    <p>
                      Open your browser menu <b>&#8942;</b>, then tap <b>Add to Home screen</b> or <b>Install app</b>.
                    </p>
                  )}
                  <p>The guide then opens like an app and works without a signal.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function GuidePage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const headerHidden = useRetractingHeader();
  useSearchShortcut(openSearch);
  useHashJump();
  useAppManifest("primrose");
  useEffect(() => {
    document.title = C.DOC_TITLE;
  }, []);

  return (
    <div className="guide">
      <header className={`nav${headerHidden ? " nav-hidden" : ""}`}>
        <div className="wrap">
          <a className="brand" href="#stay">
            <img className="brand-logo" src={C.MARK} alt="" />
            {C.NAME}
          </a>
          <SearchButton onClick={openSearch} />
          <nav className="navlinks">
            <a className="home-link active" href="#stay">
              Your Stay
            </a>
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="hero" style={{ ["--hero-img" as string]: `url("${C.HERO_IMG}")` }}>
        <div className="hero-inner">
          <div className="hero-badge">{C.ADDRESS}</div>
          <h1>
            {C.NAME}
            <br />
            <span className="italic-accent">Sonoran Desert Escape</span>
          </h1>
          <p className="lede">{C.HERO_LEDE}</p>
          <a className="btn" href="#stay">
            <ArrowRight />
            Explore Your Guide
          </a>
        </div>
      </section>

      <QuickCard />

      {/* ── Your stay ── */}
      <section id="stay" className="section">
        <div className="wrap">
          <SectionHead icon={<HomeIcon />} kicker="Your Home" title="About" accent={C.NAME} lede={C.TAGLINE} />
          <div className="photo-grid">
            {C.PHOTOS.map(([src, label]) => (
              <Photo key={src} src={src} label={label} />
            ))}
          </div>
          <div className="overview">
            <h3>{C.HEADLINE}</h3>
            <p className="overview-kicker">Primrose Palace · 15843 E Primrose Drive</p>
            <p>{C.OVERVIEW}</p>
          </div>
          <div className="stat-grid">
            {C.STATS.map(([l, v]) => (
              <div className="stat-box" key={l}>
                <div className="label">{l}</div>
                <div className="value">{v}</div>
              </div>
            ))}
          </div>
          <p className="fine-print">{C.DRIVE_NOTE}</p>
          <div className="info-card" id="entry" data-search-title="WiFi, Check-in, Entry & Lockbox" data-search-cat="Your Stay" data-search-boost="3">
            <div className="row">
              <b>WiFi Network:</b> <code>{C.WIFI_NETWORK}</code>
            </div>
            <div className="row">
              <b>WiFi Password:</b> <code>{C.WIFI_PASSWORD}</code>
            </div>
            <div className="row">
              <b>Check-in:</b> after {C.CHECKIN} &nbsp;·&nbsp; <b>Check-out:</b> by {C.CHECKOUT}
            </div>
            <div className="row">
              <b>Entry:</b> {C.ENTRY}
            </div>
            <div className="row">
              <b>Lockbox:</b> {C.LOCKBOX}
            </div>
          </div>

          <div className="list-group" id="inside" data-search-title="Inside Primrose Palace (photos)" data-search-cat="Your Stay">
            <h3>Inside Primrose Palace</h3>
            <div className="gallery">
              {C.INSIDE.map(g => (
                <figure key={g.src}>
                  <Photo src={g.src} label={g.caption} alt={g.alt} />
                  <figcaption>{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="amenities-box" id="amenities" style={{ marginBottom: 24 }} data-search-title="Amenities" data-search-cat="Your Stay">
            <h4>Amenities Highlights</h4>
            <ul className="amenities-list">
              {C.AMENITIES.map(a => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="parking-box" id="parking" style={{ marginBottom: 40 }} data-search-title="Parking" data-search-cat="Your Stay" data-search-boost="2">
            <div className="parking-spot">P</div>
            <p>
              <b>Parking:</b> {C.PARKING}
            </p>
          </div>

          <DriveMap />

          <div className="section-head" id="howto" style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: "1.3rem" }}>Around the House</h3>
            <p>Quick how-tos for the things guests ask about most.</p>
          </div>
          <div className="howto-grid">
            {C.HOW_TOS.map(h => {
              const id = "howto-" + slugify(h.title);
              return (
                <div className={`howto-card${h.wide ? " wide" : ""}`} id={id} key={id} data-search-title={h.title} data-search-cat="Around the House" data-search-boost="2">
                  <CardLink id={id} />
                  <h4>
                    <span className="ico">{HOWTO_ICONS[h.icon]}</span>
                    {h.title}
                  </h4>
                  {h.intro && <p>{h.intro}</p>}
                  {h.steps && (
                    <ol className="steps">
                      {h.steps.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  )}
                  {h.alert && <div className="howto-alert">{h.alert}</div>}
                  {h.note && <p>{h.note}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── The Fountain ── */}
      <section id="fountain" className="section alt">
        <div className="wrap">
          <SectionHead icon={<Droplets />} kicker="The World-Famous Fountain" title="The Town's" accent="Namesake Landmark" lede={C.FOUNTAIN_INTRO} />
          <Photo src={C.FOUNTAIN_IMG} label="The Fountain Hills fountain" style={{ aspectRatio: "21/9", marginBottom: 28 }} />
          <div className="rules-grid four" style={{ marginBottom: 28 }}>
            {C.FOUNTAIN_FACTS.map(f => (
              <ListCard key={f.title} id={"fountain-" + slugify(f.title)} cat="The Fountain" title={f.title}>
                <p>{f.body}</p>
              </ListCard>
            ))}
          </div>
          <TipBox title="Pro Tip" id="fountain-pro-tip" cat="The Fountain">
            {C.FOUNTAIN_TIP}
            <div className="tip-links">
              {C.FOUNTAIN_LINKS.map(([label, href]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                  {label} <ExternalLink />
                </a>
              ))}
            </div>
          </TipBox>
        </div>
      </section>

      {/* ── Outdoors & dark sky ── */}
      <section id="outdoors" className="section">
        <div className="wrap">
          <SectionHead icon={<Mountain />} kicker="Get Outside" title="Outdoors &" accent="Dark Sky" lede={C.OUTDOORS_LEDE} />
          <div style={{ marginBottom: 28 }}>
            <AttractionCard a={C.MCDOWELL_PARK} prefix="outdoors" cat="Outdoors" feature />
          </div>
          <TipBox title={C.DARK_SKY.title} icon={<Moon />} id="outdoors-dark-sky" cat="Outdoors">
            {C.DARK_SKY.body}
          </TipBox>
          <div className="rules-grid">
            {C.OUTDOOR_TIPS.map(t => (
              <ListCard key={t.title} id={"outdoors-" + slugify(t.title)} cat="Outdoors" title={t.title}>
                <p>{t.body}</p>
              </ListCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Hikes ── */}
      <section id="hikes" className="section alt">
        <div className="wrap">
          <SectionHead icon={<Footprints />} kicker="Trails Near The House" title="Desert" accent="Hikes" lede={C.HIKES_LEDE} />
          <TipBox title="Before You Hike" icon={<Info />} id="hikes-before-you-hike" cat="Hikes">
            {C.HIKE_TIP}
          </TipBox>
          {C.HIKE_GROUPS.map(g => (
            <div className="list-group" key={g.title} id={"hikes-" + slugify(g.title)}>
              <h3>{g.title}</h3>
              <p>{g.sub}</p>
              <div className="rules-grid">
                {g.items.map(h => (
                  <HikeCard key={h.name} h={h} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Things to do (with golf & ballooning) ── */}
      <section id="things" className="section">
        <div className="wrap">
          <SectionHead icon={<Compass />} kicker="Get Out & Explore" title="Things" accent="To Do" lede={C.THINGS_LEDE} />
          {C.THING_GROUPS.map(g => (
            <div className="list-group" key={g.title} id={"things-" + slugify(g.title)}>
              <h3>{g.title}</h3>
              <p>{g.sub}</p>
              <div className="rules-grid">
                {g.items.map(t => (
                  <ThingCard key={t.name} t={t} cat="Things to Do" />
                ))}
              </div>
            </div>
          ))}
          <div className="list-group" id="golf">
            <h3>Desert Golf Courses</h3>
            <p className="list-intro">{C.GOLF_LEDE}</p>
            <div className="rules-grid">
              {C.GOLF_COURSES.map(g => (
                <ListCard key={g.name} id={"golf-" + slugify(g.name)} cat="Golf" title={g.name} kicker={g.note}>
                  <p>{g.detail}</p>
                </ListCard>
              ))}
            </div>
          </div>
          <div className="list-group" id="ballooning">
            <h3>Sunrise Hot Air Ballooning</h3>
            <p className="list-intro">{C.BALLOON_INTRO}</p>
            <TipBox title="Book Ahead" icon={<Wind />} id="golf-balloon-book-ahead" cat="Ballooning">
              {C.BALLOON_TIP}
            </TipBox>
            <div className="rules-grid">
              {C.BALLOON_OPERATORS.map(b => (
                <ListCard key={b.name} id={"balloon-" + slugify(b.name)} cat="Ballooning" title={b.name}>
                  <p>{b.detail}</p>
                </ListCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Day trips ── */}
      <section id="daytrips" className="section alt">
        <div className="wrap">
          <SectionHead icon={<MapPin />} kicker="Worth The Drive" title="Day Trips &" accent="Scenic Drives" lede={C.DAYTRIPS_LEDE} />
          <div className="card-grid">
            {C.DAYTRIPS.map(a => (
              <AttractionCard key={a.title} a={a} prefix="trip" cat="Day Trips" />
            ))}
          </div>
          <div className="list-group" id="drives" style={{ marginTop: 48 }}>
            <h3>Scenic Drives</h3>
            <p className="list-intro">{C.DRIVES_LEDE}</p>
            <div className="rules-grid">
              {C.DRIVES.map(d => (
                <DriveCard key={d.name} d={d} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Dining ── */}
      <section id="dining" className="section">
        <div className="wrap">
          <SectionHead icon={<Utensils />} kicker="Eat & Drink" title="Local" accent="Dining" lede={C.DINING_LEDE} />
          {C.DINING_GROUPS.map(g => (
            <div className="list-group" key={g.title} id={"dining-group-" + slugify(g.title)}>
              <h3>{g.title}</h3>
              <p>{g.sub}</p>
              <div className="rules-grid">
                {g.items.map(d => (
                  <EatCard key={d.name} d={d} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Guest tips ── */}
      <section id="tips" className="section alt">
        <div className="wrap">
          <SectionHead icon={<Sparkles />} kicker="Before You Go" title="Guest" accent="Tips" lede={C.TIPS_LEDE} />
          <div className="rules-grid">
            {C.GUEST_TIPS.map(t => (
              <ListCard key={t.title} id={"tip-" + slugify(t.title)} cat="Guest Tips" title={t.title}>
                <p>{t.body}</p>
              </ListCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── House rules ── */}
      <section id="rules" className="section">
        <div className="wrap">
          <SectionHead icon={<ScrollText />} kicker="Good To Know" title="House" accent="Rules" lede={C.RULES_LEDE} />
          <div className="rules-grid">
            {C.HOUSE_RULES.map(r => (
              <ListCard key={r.title} id={"rule-" + slugify(r.title)} cat="House Rules" title={r.title} boost={r.steps ? 2 : undefined}>
                {r.body && <p>{r.body}</p>}
                {r.steps && (
                  <ol className="steps">
                    {r.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                )}
              </ListCard>
            ))}
            <div className="contact-card" id="contact" data-search-title="Text Your Host" data-search-cat="House Rules" data-search-boost="2">
              <h4>
                <MessageCircle />
                {C.CONTACT.title}
              </h4>
              <p>{C.CONTACT.body}</p>
              <a className="btn" href={HOST_SMS}>
                <MessageCircle />
                {C.CONTACT.button}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Distances ── */}
      <section id="distances" className="section alt">
        <div className="wrap">
          <SectionHead icon={<Route />} kicker="Getting Around" title="Distance" accent="Reference" />
          <div className="distance-grid" id="distance-reference" data-search-title="Distance Reference" data-search-cat="Distances">
            {C.DISTANCES.map(([place, t]) => (
              <div className="stat-box" key={place}>
                <div className="label">{place}</div>
                <div className="value">{t}</div>
              </div>
            ))}
          </div>
          <p className="fine-print" style={{ textAlign: "center", marginTop: 16 }}>
            <Clock className="inline-ico" /> {C.DRIVE_NOTE}
          </p>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="brand">
            <img className="brand-logo" src={C.MARK} alt="" />
            {C.NAME}
          </div>
          <div className="host">
            <img src={C.VEEDU_LOGO} alt="Veedu Stays" width="64" height="64" />
            <span>Hosted by Veedu Stays</span>
          </div>
          <p className="signoff">Enjoy your stay! — {C.SIGN_OFF}</p>
          <p>{C.ADDRESS}</p>
          <p>
            Questions about your stay? Text us at <a href={HOST_SMS}>{HOST_PHONE}</a> — it's the quickest way to reach us.
          </p>
          <p className="footer-note">{C.FOOTER_NOTE}</p>
          <p className="footer-links">
            {C.FOOTER_LINKS.map(([label, href], i) => (
              <span key={href}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </span>
            ))}
          </p>
          <p className="legal">{C.FOOTER_LEGAL}</p>
          <p className="legal">Some local photos courtesy of Wikimedia Commons contributors, used under their respective free licenses.</p>
        </div>
      </footer>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
