/* Content for the Primrose Palace guest guide (15843 E Primrose Dr, Fountain Hills, AZ).
 * GuidePage.tsx draws the layout; everything guests read lives here. */
import type { ReactNode } from "react";
import { HOST_PHONE, HOST_SMS, SITE_ROOT } from "@/components/GuestTools";

/** "/" on guide.primrose-palace.com, "/fountainhills-guide/" on github.io. */
export const P = SITE_ROOT;

/* ─── The home ───────────────────────────────────────────────────────────── */

export const NAME = "Primrose Palace";
export const DOC_TITLE = "Primrose Palace — Your Fountain Hills Escape";
export const ADDRESS = "15843 E Primrose Dr · Fountain Hills, AZ 85268";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("15843 E Primrose Dr, Fountain Hills, AZ 85268");
export const WIFI_NETWORK = "FH_Guest";
export const WIFI_PASSWORD = "happygue$t55";
export const CHECKIN = "4:00 PM";
export const CHECKOUT = "11:00 AM";
export const ENTRY = "Smart lock code";
export const LOCKBOX = "At the front of the house on the right side, attached to the outdoor water faucet.";
export const SIGN_OFF = "Veedu";

/** Primrose's own mark (header, footer, app icon) and the host's logo (footer "Hosted by" line only). */
export const MARK = P + "images/icon-192.png";
export const VEEDU_LOGO = P + "images/veedu-logo.svg";

// Real Primrose Palace photos
const IMG = (f: string) => P + "images/" + f;
export const HERO_IMG = IMG("exterior-pool-dusk.jpg");

export const HERO_LEDE =
  "A heated pool, private hot tub, and mountain views just minutes from the world's tallest fountain — your basecamp for Scottsdale, golf, and dark desert skies.";
export const TAGLINE =
  "A spacious desert retreat with a heated pool, private hot tub, and sweeping mountain views — room for the whole group to spread out.";
export const HEADLINE = "Heated Pool | Hot Tub | Mountain Views";
export const OVERVIEW =
  "A grand two-story desert home built for groups — vaulted ceilings and an open loft overlooking the great room below. The chef's kitchen and long dining table anchor the main level, while the private backyard delivers a heated pool, a separate hot tub tucked behind its own fence, a covered patio lounge, a built-in grill, and cornhole under the desert sky. Five bedrooms and four bathrooms sleep up to twelve in comfort.";

/** The five photos at the top of Your Stay (first one is the large tile). */
export const PHOTOS: [string, string][] = [
  [IMG("exterior-pool-dusk.jpg"), "Primrose Palace pool at dusk"],
  [IMG("great-room-loft.jpg"), "Great room and loft"],
  [IMG("primary-suite.jpg"), "Primary suite"],
  [IMG("dining-table.jpg"), "Dining area"],
  [IMG("patio-lounge-dusk.jpg"), "Covered patio lounge"],
];

/** "Inside Primrose Palace": captioned photos. */
export const INSIDE: { src: string; alt: string; caption: string }[] = [
  { src: IMG("kitchen.jpg"), alt: "Kitchen", caption: "Chef's kitchen + wine fridge" },
  { src: IMG("living-room-fireplace.jpg"), alt: "Two-story great room", caption: "Two-story great room" },
  { src: IMG("bedroom-queen.jpg"), alt: "Bedroom", caption: "Queen bedroom" },
  { src: IMG("hot-tub.jpg"), alt: "Private hot tub", caption: "Private hot tub" },
  { src: IMG("primary-suite-2.jpg"), alt: "Primary bedroom headboard", caption: "Primary suite" },
  { src: IMG("bedroom-two-beds.jpg"), alt: "Bedroom with two beds", caption: "Second bedroom" },
  { src: IMG("bathroom-vanity.jpg"), alt: "Bathroom dual vanity", caption: "Dual-vanity bath" },
  { src: IMG("bathroom-shower.jpg"), alt: "Walk-in tiled shower", caption: "Walk-in tiled shower" },
];

export const STATS: [string, string][] = [
  ["Bedrooms", "5"],
  ["Bathrooms", "4"],
  ["Max Guests", "12"],
  ["To Old Town Scottsdale", "~30 min"],
  ["To Fountain Park", "~5 min"],
  ["To Sky Harbor Airport", "~40 min"],
];
export const DRIVE_NOTE = "Drive times are estimates without traffic.";

export const AMENITIES = [
  "Heated pool",
  "Private hot tub",
  "Mountain views",
  "Built-in BBQ grill",
  "Cornhole & yard games",
  "Chef's kitchen + wine fridge",
  "Primary suite wet bar",
  "Dual-vanity bathrooms",
  "Smart TVs throughout",
  "Hardwood floors",
  "High-speed WiFi",
];

export const PARKING =
  "There are 3 covered spots plus room for 4 more cars, and the garage is available to guests. The driveway is steep, so low cars may scrape — take it slowly.";

const TextUs = ({ children = "text us" }: { children?: ReactNode }) => <a href={HOST_SMS}>{children}</a>;

/* ─── Around the house (how-tos) ─────────────────────────────────────────── */

export type HowTo = {
  title: string;
  icon: "pool" | "tub" | "thermo" | "trash";
  intro?: ReactNode;
  steps?: ReactNode[];
  alert?: ReactNode;
  note?: ReactNode;
  wide?: boolean;
};

export const HOW_TOS: HowTo[] = [
  {
    title: "Pool & Pool Heat",
    icon: "pool",
    intro:
      "The heated pool and hot tub sit behind their own fenced gate — please keep it latched around children. Pool heat and hot tub settings are noted on the equipment panel; reach out if you'd like the pool warmed up before you arrive.",
    alert: (
      <>
        <b>Pool heating</b> is $50 per day and needs 48 hours' notice.
      </>
    ),
    note: "No lifeguard on duty — please swim responsibly.",
  },
  {
    title: "Using the Hot Tub",
    icon: "tub",
    steps: [
      "Take the cover off. Please don't stand or sit on it.",
      "Check the water temperature on the topside panel.",
      "Press the Jets button to turn the jets on or off.",
      "Rinse off in the shower before getting in.",
      "No glass in or near the hot tub, and please supervise kids.",
      "Keep sessions to about 15–20 minutes when the water is hot.",
      "Put the cover back on when you're done.",
    ],
    note: (
      <>
        If the water looks cloudy or it isn't heating, just <TextUs />.
      </>
    ),
  },
  {
    title: "Honeywell Thermostat",
    icon: "thermo",
    intro:
      "The home has a Honeywell thermostat. Use the up and down arrows to set the temperature, and the Mode button to choose Heat, Cool or Auto.",
  },
  {
    title: "Trash",
    icon: "trash",
    intro:
      "Our team takes the bins to the road, so you just need to use the bins. There's no recycling here, so everything goes in the trash bins.",
  },
];

/* ─── The Fountain ───────────────────────────────────────────────────────── */

export const FOUNTAIN_IMG =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Fountain_Hills_AZ_USA_The_Fountain_390031.jpg/1280px-Fountain_Hills_AZ_USA_The_Fountain_390031.jpg";
export const FOUNTAIN_INTRO =
  "Fountain Hills was built around one extraordinary feature: a fountain that once ranked the tallest in the world. It's still the centerpiece of daily life here — and it's only about a 5-minute drive from your door.";
export const FOUNTAIN_FACTS = [
  { title: "560 Feet at Peak", body: "With all three pumps running, the fountain reaches 560 feet — the world's fourth-tallest fountain and the tallest currently operating in the U.S. On a typical day, two pumps send it about 300 feet into the air." },
  { title: "Sprays Hourly", body: "The fountain runs for about 15 minutes on the hour, every hour from 9am to 9pm daily. Time your visit to Fountain Park around the hour for the best show." },
  { title: "Built in 1970", body: "The fountain and the planned community around it were developed starting in 1970 — Fountain Park remains the social heart of town, with walking paths, grassy lawns, and lake views." },
  { title: "Avenue of the Fountains", body: "The pedestrian promenade leading to the park hosts a Farmers Market every Wednesday (Nov–Apr, 10am–2pm) alongside Art on the Avenue, showcasing 50+ local artists with live music." },
];
export const FOUNTAIN_TIP =
  "Grab dinner along the Avenue of the Fountains and time your stroll for the top of the hour — the fountain's evening spray lit up at dusk is one of the best free shows in the Valley.";
export const FOUNTAIN_LINKS: [string, string][] = [
  ["Fountain Live Feed & Info", "https://www.experiencefountainhills.org/p/about/live-feed"],
  ["Fountain Park", "https://www.fountainhillsaz.gov/696/Fountain-Park"],
];

/* ─── Outdoors & dark sky ────────────────────────────────────────────────── */

// Area imagery — free-license photos (Wikimedia Commons), hot-linked from Commons. If one fails
// to load, the card shows a labelled placeholder so the layout never breaks.
const MCDOWELL_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/McDowell_Mountains_at_sunset.jpg/1280px-McDowell_Mountains_at_sunset.jpg";
const SAGUARO_LAKE_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Saguaro_Lake-Arizona-and_marina.jpg/1280px-Saguaro_Lake-Arizona-and_marina.jpg";
const OLD_TOWN_SCOTTSDALE_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Scottsdale-Old_Town_Scottsdale-1.JPG/1280px-Scottsdale-Old_Town_Scottsdale-1.JPG";
const TALIESIN_WEST_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/TaliesinWest03_gobeirne.jpg/1280px-TaliesinWest03_gobeirne.jpg";
const SONORAN_DESERT_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Sonoran_Desert_Arizona.JPG/1280px-Sonoran_Desert_Arizona.JPG";
const FOUR_PEAKS_IMG = "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Four_Peaks%2C_Mazatzal_Mountains%2C_Arizona.jpg/1280px-Four_Peaks%2C_Mazatzal_Mountains%2C_Arizona.jpg";

export const OUTDOORS_LEDE =
  "Desert trails by day, some of the darkest skies in metro Phoenix by night — Fountain Hills is built for both.";

export type Attraction = {
  title: string;
  img: string;
  distance?: string;
  description: string;
  tags: string[];
  link?: string;
  facts?: [string, string][];
};

export const MCDOWELL_PARK: Attraction = {
  title: "McDowell Mountain Regional Park",
  img: MCDOWELL_IMG,
  description:
    "Just up the road, this 21,000+ acre county park offers 50 miles of multi-use trails for hiking, mountain biking, and horseback riding, plus camping, birdwatching, and some of the best stargazing near Phoenix. Fountain Hills also maintains its own in-town McDowell Mountain Preserve trailheads for an easy morning hike without leaving town.",
  tags: ["50 miles of trails", "Hiking & mountain biking", "Dark-sky stargazing", "Camping from $20/night"],
  facts: [
    ["Hours", "May–Oct 5am–9pm · Nov–Apr 6am–8pm"],
    ["Address", "16300 McDowell Mountain Park Dr, Fort McDowell, AZ"],
    ["Entry", "Day-use fee applies — check current rates before you go"],
  ],
};

export const DARK_SKY = {
  title: "World's 17th International Dark Sky Community",
  body: "Fountain Hills is a certified International Dark Sky Community — one of only a handful in the world at the time of designation. Low light pollution means genuinely dark, star-filled nights right from the backyard hot tub, and the town is home to an International Dark Sky Discovery Center. Best viewing is on a clear, moonless night away from streetlights.",
};

export const OUTDOOR_TIPS = [
  { title: "In-Town Hiking", body: "Fountain Hills' own McDowell Mountain Preserve trailheads offer quick desert hikes without a drive. For bigger terrain, McDowell Mountain Regional Park is about 15 minutes away." },
  { title: "Saguaro Lake & Salt River", body: "Kayak, paddleboard, or boat on Saguaro Lake, or float the Lower Salt River — both part of the Tonto National Forest lakes chain, roughly 25–30 minutes from the house." },
  { title: "Stargazing at Home", body: "Skip the drive — Fountain Hills' Dark Sky Community status means the pool deck and hot tub are already a solid spot for stargazing on a clear night." },
  { title: "Best Time to Visit", body: "October through April brings the most comfortable hiking and pool weather. Summer days are hot (June–Aug), but mornings and evenings by the pool stay pleasant." },
];

/* ─── Golf & ballooning ──────────────────────────────────────────────────── */

export const GOLF_LEDE =
  "Fountain Hills and its Scottsdale neighbors are home to some of Arizona's most celebrated desert golf — and some of its best hot air ballooning.";
export const GOLF_COURSES = [
  { name: "SunRidge Canyon Golf Club", detail: "Keith Foster design — the closing 'Wicked Six' holes are ranked among the best finishing stretches in the country. Par 71, 6,823 yards.", note: "In Fountain Hills" },
  { name: "Eagle Mountain Golf Club", detail: "Scott Miller design carved through natural box canyons and rolling desert terrain. Par 71, 6,800 yards.", note: "In Fountain Hills" },
  { name: "We-Ko-Pa Golf Club — Saguaro Course", detail: "Bill Coore & Ben Crenshaw design, ranked the #1 public-access course in Arizona. Par 71, 6,966 yards.", note: "~15 min away" },
  { name: "We-Ko-Pa Golf Club — Cholla Course", detail: "Scott Miller design weaving through untouched Sonoran desert with wide, forgiving fairways. Par 71, 7,225 yards.", note: "~15 min away" },
  { name: "Desert Canyon Golf Club", detail: "John Allen design with dramatic elevation changes through canyon terrain — hole #7 has been voted Arizona's best. Par 71, 6,415 yards.", note: "In Fountain Hills" },
];
export const BALLOON_INTRO =
  "The Sonoran Desert north of Scottsdale is one of the most popular hot-air-balloon regions in the country — calm morning air and wide-open desert make for smooth sunrise flights over saguaro forests, with the McDowell Mountains and, on clear days, the Superstitions on the horizon. Most operators launch from the desert near Fort McDowell, about 15–20 minutes from the house, and include a traditional champagne toast on landing.";
export const BALLOON_OPERATORS = [
  { name: "Hot Air Expeditions", detail: "Sunrise Sonoran Desert flights with a hot breakfast and champagne toast." },
  { name: "Rainbow Ryders", detail: "One of the longest-running balloon operators in the Phoenix/Scottsdale area." },
  { name: "Arizona Balloon Flights", detail: "Scottsdale-based sunrise and sunset flights over the Sonoran Desert." },
];
export const BALLOON_TIP =
  "Flights depend on calm winds and are often rescheduled at short notice — book early in your stay so there's flexibility for a weather delay.";

/* ─── Day trips ──────────────────────────────────────────────────────────── */

export const DAYTRIPS_LEDE =
  "Scottsdale's galleries and nightlife, Frank Lloyd Wright's desert studio, and lake days in the Tonto National Forest — all within about half an hour.";
export const DAYTRIPS: Attraction[] = [
  { title: "Old Town Scottsdale", img: OLD_TOWN_SCOTTSDALE_IMG, distance: "~30 min", description: "Galleries, boutique shopping, rooftop bars, and the Scottsdale Waterfront — Fountain Hills' glamorous next-door neighbor. The Thursday ArtWalk and Scottsdale Fashion Square are both easy evening trips.", tags: ["Nightlife", "Galleries", "Shopping", "Dining"], link: "https://www.oldtownscottsdale.org" },
  { title: "Taliesin West", img: TALIESIN_WEST_IMG, distance: "~20 min", description: "Frank Lloyd Wright's winter home, studio, and architecture school, built into the desert foothills. Now a UNESCO World Heritage Site with guided tours of the grounds and workshops.", tags: ["Architecture", "UNESCO Site", "Guided Tours"], link: "https://franklloydwright.org/taliesin-west/" },
  { title: "Saguaro Lake", img: SAGUARO_LAKE_IMG, distance: "~30 min", description: "Boat, kayak, or paddleboard on this scenic lake in the Tonto National Forest, ringed by saguaro-studded cliffs. The marina rents watercraft, and the Salt River nearby is popular for float trips.", tags: ["Boating", "Kayaking", "Lake Day"], link: "https://www.fs.usda.gov/detail/tonto" },
  { title: "Fort McDowell Casino & Adventures", img: SONORAN_DESERT_IMG, distance: "~15 min", description: "Gaming, dining, and entertainment on Fort McDowell Yavapai Nation land, plus Fort McDowell Adventures for off-road desert tours and horseback rides — many hot air balloon flights also launch from this area.", tags: ["Casino", "Off-Roading", "Entertainment"], link: "https://www.fortmcdowellcasino.com" },
  { title: "Four Peaks & Tonto National Forest", img: FOUR_PEAKS_IMG, distance: "~45 min", description: "The iconic four-pointed silhouette on the eastern horizon marks the Four Peaks Wilderness — home to popular hiking trails and the historic Four Peaks amethyst mine. Part of the vast Tonto National Forest.", tags: ["Hiking", "Wilderness", "Scenic Drive"], link: "https://www.fs.usda.gov/detail/tonto" },
  { title: "McDowell Mountain Regional Park", img: MCDOWELL_IMG, distance: "~15 min", description: "21,000+ acres of Sonoran desert trails right next door — hiking, mountain biking, horseback riding, and some of the best stargazing near Phoenix.", tags: ["Hiking", "Mountain Biking", "Stargazing"], link: "https://www.experiencefountainhills.org/p/about/regional-park" },
];

/* ─── Dining ─────────────────────────────────────────────────────────────── */

export const DINING_LEDE =
  "Fountain Hills' small-town dining scene punches above its weight, and Scottsdale's full restaurant landscape is minutes away.";
export const DINING_GROUPS: { title: string; sub: string; items: { name: string; type: string; note: string }[] }[] = [
  {
    title: "In Fountain Hills",
    sub: "Local favorites along and near the Avenue of the Fountains",
    items: [
      { name: "Alexander's Greek Kitchen", type: "Mediterranean / Greek", note: "Beloved for authentic, old-world-style Greek cooking." },
      { name: "Pietro's", type: "Italian / Seafood", note: "A fine-dining favorite — try the eggplant parmesan." },
      { name: "Sapori D'Italia", type: "Italian / Pizza", note: "Known for calamari and a classic Caesar salad." },
      { name: "Arrivederci Cucina Italiana", type: "Italian", note: "One of the town's most consistent Italian kitchens — try the fettuccine." },
      { name: "Oka Sushi", type: "Japanese / Seafood", note: "A local go-to for sushi and standout fried rice." },
      { name: "Saddle Bronc Grill", type: "American / Bar", note: "Fall-off-the-bone ribs and a Prime Rib Special." },
      { name: "Phil's Filling Station Grill", type: "American / '50s Diner", note: "Classic diner fare in a fun, retro setting." },
    ],
  },
  {
    title: "Worth the Drive",
    sub: "Scottsdale & the Salt River area, ~15–30 minutes away",
    items: [
      { name: "Old Town Scottsdale restaurants", type: "Everything", note: "From rooftop cocktail bars to James Beard-nominated tasting menus — Scottsdale's dining scene is one of the Valley's best." },
      { name: "We-Ko-Pa / Fort McDowell dining", type: "Casino & Resort", note: "Multiple dining options at Fort McDowell Casino, a short drive down Fort McDowell Rd." },
      { name: "Saguaro Lake Ranch / Marina", type: "Lakeside", note: "Grab a bite after a morning on the water at Saguaro Lake." },
      { name: "M All American Sports Grill", type: "American / Bar", note: "Pizza, burgers, and seafood in a casual sports-bar setting." },
    ],
  },
];

/* ─── Guest tips ─────────────────────────────────────────────────────────── */

export const TIPS_LEDE = "Everything you need to know to make the most of your stay at Primrose Palace.";
export const GUEST_TIPS = [
  { title: "Fountain Timing", body: "The fountain sprays for about 15 minutes on the hour, 9am–9pm. Plan your Fountain Park visit or Avenue of the Fountains dinner around the top of the hour." },
  { title: "Getting Around", body: "A car is recommended — Fountain Hills is walkable around the Avenue of the Fountains, but Scottsdale, golf courses, and the lakes all require a short drive." },
  { title: "Best Time to Visit", body: "October–April offers the most comfortable weather for hiking and golf. Summer (June–August) is hot during the day but pool- and hot-tub-perfect in the evenings." },
  { title: "Dark Sky Nights", body: "Fountain Hills is a certified International Dark Sky Community — turn off patio lights on a clear night for excellent stargazing right from the backyard." },
  { title: "Book Balloon Flights Early", body: "Hot air balloon rides depend on calm morning winds and are sometimes rescheduled. Book early in your stay so there's room to reschedule if needed." },
  { title: "Emergency Contacts", body: "Fountain Hills Marshal's Office (non-emergency): 480-837-8971 · HonorHealth Scottsdale Shea Medical Center: ~20 min away. Wildlife note: javelina, coyotes, and rattlesnakes are present in the desert — keep a respectful distance." },
];

/* ─── House rules ────────────────────────────────────────────────────────── */

export const RULES_LEDE =
  "A few simple guidelines so everyone enjoys Primrose Palace — and so it stays lovely for the next guests too.";

export type Rule = { title: string; body?: ReactNode; steps?: ReactNode[] };

export const HOUSE_RULES: Rule[] = [
  { title: "Smoking", body: "No smoking or vaping inside the home or on the patios. Smoking is allowed elsewhere outside." },
  { title: "Visitors", body: "Visitors are welcome as long as the total number of people stays within the maximum guest count. No events or parties." },
  { title: "Pets", body: "Pets are welcome with a pet fee. No approval is needed within the pet limit; if you'd like to bring more pets, please reach out first. Pets may never be left alone in the home." },
  { title: "Fireplace", body: "Please don't use the fireplace." },
  {
    title: "Check-out Steps",
    body: `Check-out is by ${CHECKOUT}. Before you go:`,
    steps: ["Leave beds and used towels where they are.", "Put used dishes in the dishwasher.", "Turn off the lights.", "Lock all doors and windows."],
  },
  { title: "Late Check-out", body: "Late check-out usually isn't possible, but if the next night is free, you're welcome to book it." },
  { title: "Early Check-in", body: "Early check-in is free, subject to availability. Just ask." },
  { title: "Lost Items", body: "If you leave something behind, we'll gladly mail it back. Just send us a prepaid UPS label." },
  { title: "Supplies", body: "We provide a starter supply of household essentials, toiletries, coffee and basic cooking staples. Pantry foods such as rice and pasta aren't provided." },
  { title: "Spare Bedding", body: "Spare bedding is in the closets or in nearby storage benches or coffee tables." },
  { title: "Cameras", body: "Exterior cameras overlook the driveway, plus doorbell cameras." },
];

export const CONTACT = {
  title: "Questions? Text Us",
  body: "Texting is the quickest way to reach us — we're happy to help with anything during your stay.",
  button: `Text Veedu: ${HOST_PHONE}`,
};

/* ─── Distances ──────────────────────────────────────────────────────────── */

export const DISTANCES: [string, string][] = [
  ["Fountain Park", "~5 min drive"],
  ["Old Town Scottsdale", "~30 min drive"],
  ["Taliesin West", "~20 min drive"],
  ["McDowell Mountain Regional Park", "~15 min drive"],
  ["Fort McDowell Casino", "~15 min drive"],
  ["Saguaro Lake", "~30 min drive"],
  ["Sky Harbor Airport", "~40 min drive"],
  ["Four Peaks Wilderness", "~45 min drive"],
];

/* ─── Footer ─────────────────────────────────────────────────────────────── */

export const FOOTER_NOTE =
  "We hope this guide helps you make the most of your stay. Turn on the pool lights, look up at the stars, and enjoy the desert.";
export const FOOTER_LINKS: [string, string][] = [
  ["Experience Fountain Hills", "https://www.experiencefountainhills.org"],
  ["Town of Fountain Hills", "https://www.fountainhillsaz.gov"],
  ["Old Town Scottsdale", "https://www.oldtownscottsdale.org"],
];
export const FOOTER_LEGAL = "Guest Guidebook · 15843 E Primrose Dr, Fountain Hills, AZ · Updated 2026";
