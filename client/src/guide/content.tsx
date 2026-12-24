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
    ["Entry", "$10 per vehicle (Maricopa County day use)"],
  ],
};

export const DARK_SKY = {
  title: "World's 17th International Dark Sky Community",
  body: "Fountain Hills is a certified International Dark Sky Community — one of only a handful in the world at the time of designation. Low light pollution means genuinely dark, star-filled nights right from the backyard hot tub, and the town is home to an International Dark Sky Discovery Center. Best viewing is on a clear, moonless night away from streetlights.",
};

export const OUTDOOR_TIPS: { title: string; body: ReactNode }[] = [
  { title: "In-Town Hiking", body: <>Fountain Hills' own McDowell Mountain Preserve trailheads, such as Adero Canyon, offer quick desert hikes close to the house. For bigger terrain, McDowell Mountain Regional Park is about 15 minutes away. See <a href="#hikes">Hikes</a> for 25 trails by area.</> },
  { title: "Saguaro Lake & Salt River", body: <>Kayak, paddleboard, or boat on Saguaro Lake, or float the Lower Salt River (tubing runs about late April to late September) — both part of the Tonto National Forest lakes chain, roughly 25–30 minutes from the house. See <a href="#things-on-the-water">On the Water</a>.</> },
  { title: "Stargazing at Home", body: "Skip the drive — Fountain Hills' Dark Sky Community status means the pool deck and hot tub are already a solid spot for stargazing on a clear night." },
  { title: "Best Time to Visit", body: "October through April brings the most comfortable hiking and pool weather. Summer days are hot (June–Aug), but mornings and evenings by the pool stay pleasant." },
];

/* ─── Hikes ──────────────────────────────────────────────────────────────── */

export const HIKES_LEDE =
  "From a flat stroll around Fountain Park to Four Peaks' summit — 25 trails grouped by area, with drive times from the house.";
export const HIKE_TIP: ReactNode = (
  <>
    Carry plenty of water and start early in the warm months — most desert trails have little shade. Parking: a{" "}
    <b>Tonto Daily Pass ($8)</b> covers the Saguaro Lake and Butcher Jones sites and is sold at gas stations and shops in town;
    Maricopa County parks (McDowell Mountain, Usery) charge <b>$10 per vehicle</b>; Scottsdale's preserve trailheads are{" "}
    <b>free</b>. Dogs aren't allowed on Camelback or Pinnacle Peak.
  </>
);
/** miles = the hike's own length; mins = drive from the house to the trailhead. */
export type Hike = {
  name: string;
  difficulty: string;
  miles: number;
  gain?: number;
  route: string;
  trailhead: string;
  address: string;
  fee: string;
  dogs: string;
  season: string;
  mins?: number;
  note: string;
};
export const HIKE_GROUPS: { title: string; sub: string; items: Hike[] }[] = [
  {
    title: "Fountain Hills & Adero Canyon",
    sub: "In-town walks and the town's own preserve, a few minutes from the house",
    items: [
      { name: "Fountain Park Lake Loop", difficulty: "Easy", miles: 1.2, route: "loop", trailhead: "Fountain Park", address: "12925 N Saguaro Blvd, Fountain Hills, AZ 85268", fee: "Free", dogs: "Leashed dogs welcome", season: "Year-round; early or late in summer", mins: 5, note: "Flat paved path around the lake and the famous fountain, which runs for about 15 minutes at the top of each hour during the day." },
      { name: "Promenade and Western Trail Loop", difficulty: "Moderate", miles: 2.3, route: "loop", trailhead: "Adero Canyon Trailhead", address: "14800 N Eagle Ridge Dr, Fountain Hills, AZ 85268", fee: "Free", dogs: "Leashed dogs allowed", season: "Trailhead open dawn to dusk; best Oct–Apr", mins: 13, note: "Closest preserve trailhead to the house, with restrooms and wide views over Fountain Hills; the Western segment is short but steep." },
      { name: "Adero Canyon Overlook", difficulty: "Moderate", miles: 3.2, gain: 650, route: "loop", trailhead: "Adero Canyon Trailhead", address: "14800 N Eagle Ridge Dr, Fountain Hills, AZ 85268", fee: "Free", dogs: "Leashed dogs allowed", season: "Dawn to dusk; best Oct–Apr", mins: 13, note: "Gradual climb on the Promenade, Western and Andrews-Kinsey trails to an overlook above Adero and SunRidge canyons." },
      { name: "Sunrise Peak from Adero Canyon", difficulty: "Hard", miles: 6.4, route: "out-and-back", trailhead: "Adero Canyon Trailhead", address: "14800 N Eagle Ridge Dr, Fountain Hills, AZ 85268", fee: "Free", dogs: "Leashed dogs allowed", season: "Cool months; start early", mins: 13, note: "Longer route to Sunrise Peak's summit from the town preserve, just over 3 miles each way." },
      { name: "Dixie Mine Trail", difficulty: "Moderate", miles: 5.5, gain: 591, route: "out-and-back", trailhead: "Golden Eagle Park Trailhead", address: "Golden Eagle Blvd, Fountain Hills, AZ 85268 (Golden Eagle Park)", fee: "County park trail-user fee (check the current rate)", dogs: "Leashed dogs allowed", season: "Very little shade; avoid warm afternoons", mins: 3, note: "Desert wash walk to an old mine site and seasonal pool; restrooms and water at the trailhead, little shade on the trail." },
    ],
  },
  {
    title: "McDowell Mountain Regional Park",
    sub: "Wide-open county park trails just north of town ($10 per vehicle)",
    items: [
      { name: "Lousley Hill Trail", difficulty: "Easy", miles: 1.2, gain: 325, route: "loop", trailhead: "Lousley Hill Trailhead (inside park)", address: "16300 McDowell Mountain Park Dr, Fountain Hills, AZ 85268", fee: "$10 per vehicle (Maricopa County day use)", dogs: "Leashed dogs allowed", season: "Best Oct–Apr", mins: 25, note: "Short hike-only hill loop with big views of Four Peaks and the McDowells; the county rates it moderate." },
      { name: "Wagner Short Loop", difficulty: "Easy", miles: 1.6, route: "loop", trailhead: "Pemberton / campground area", address: "16300 McDowell Mountain Park Dr, Fountain Hills, AZ 85268", fee: "$10 per vehicle", dogs: "Leashed dogs allowed", season: "Best Oct–Apr", mins: 20, note: "Gentle, family-friendly desert loop." },
      { name: "Scenic Trail", difficulty: "Moderate", miles: 4.5, route: "loop", trailhead: "Pemberton Trailhead", address: "16300 McDowell Mountain Park Dr, Fountain Hills, AZ 85268", fee: "$10 per vehicle", dogs: "Leashed dogs allowed", season: "Best Oct–Apr", mins: 20, note: "Ridge-top loop that finishes on the Pemberton Trail, with sweeping valley views." },
      { name: "Pemberton Trail", difficulty: "Hard", miles: 15.3, route: "loop", trailhead: "Pemberton Trailhead", address: "16300 McDowell Mountain Park Dr, Fountain Hills, AZ 85268", fee: "$10 per vehicle", dogs: "Leashed dogs allowed", season: "Cool months only; carry plenty of water", mins: 20, note: "Long, steady loop around the park, hard because of its length rather than steepness; shared with bikes and horses." },
    ],
  },
  {
    title: "McDowell Sonoran Preserve & Pinnacle Peak",
    sub: "Scottsdale's free preserve trailheads, west over the McDowells",
    items: [
      { name: "Sunrise Trail to Sunrise Peak", difficulty: "Hard", miles: 3.7, gain: 1109, route: "out-and-back", trailhead: "Sunrise Trailhead", address: "12101 N 145th Way, Scottsdale, AZ 85259", fee: "Free", dogs: "Leashed dogs (6 ft); not above 90F", season: "Sunrise to sunset; start early", mins: 15, note: "Switchbacks to a summit that overlooks Fountain Hills; the lot fills early." },
      { name: "Lost Dog Wash to Ringtail Loop", difficulty: "Moderate", miles: 4.4, gain: 518, route: "loop", trailhead: "Lost Dog Wash Trailhead", address: "12601 N 124th St, Scottsdale, AZ 85259", fee: "Free", dogs: "Leashed dogs (6 ft); not above 90F", season: "Sunrise to sunset; best Oct–Apr", mins: 16, note: "Easy-going southern preserve loop, with the option to extend to the Taliesin Overlook for city views." },
      { name: "Gateway Loop", difficulty: "Moderate", miles: 4.4, gain: 705, route: "loop", trailhead: "Gateway Trailhead", address: "18333 N Thompson Peak Pkwy, Scottsdale, AZ 85255", fee: "Free", dogs: "Leashed dogs (6 ft); not above 90F", season: "Sunrise to sunset; best Oct–Apr", mins: 25, note: "Classic loop from the preserve's flagship trailhead, which has restrooms, water and a shaded plaza." },
      { name: "Tom's Thumb", difficulty: "Hard", miles: 4.0, gain: 1200, route: "out-and-back", trailhead: "Tom's Thumb Trailhead", address: "23015 N 128th St, Scottsdale, AZ 85255", fee: "Free", dogs: "Leashed dogs (6 ft); not above 90F", season: "Sunrise to sunset; start early", mins: 45, note: "Steep switchbacks to a giant granite thumb with views across the valley; no drinking water at the trailhead." },
      { name: "Cholla Mountain and Brown's Ranch Road Loop", difficulty: "Moderate", miles: 7.1, gain: 318, route: "loop", trailhead: "Brown's Ranch Trailhead", address: "30301 N Alma School Pkwy, Scottsdale, AZ 85262", fee: "Free", dogs: "Leashed dogs (6 ft); not above 90F", season: "Trailhead reported reopened Oct 30, 2026 after renovation; check before you go", note: "Gentle high-desert loop past Cathedral Rock's boulder piles, from a trailhead renovated in 2026." },
      { name: "Pinnacle Peak Trail", difficulty: "Moderate", miles: 4.0, gain: 1300, route: "out-and-back", trailhead: "Pinnacle Peak Park", address: "26802 N 102nd Way, Scottsdale, AZ 85262", fee: "Free", dogs: "No dogs", season: "Hours vary by season; check city site", mins: 40, note: "Well-groomed trail around a granite peak, with rock climbers to watch; 2 miles each way." },
    ],
  },
  {
    title: "Saguaro Lake & Salt River",
    sub: "Tonto National Forest trails with lake and river views",
    items: [
      { name: "Butcher Jones Trail", difficulty: "Moderate", miles: 5.5, route: "out-and-back", trailhead: "Butcher Jones Recreation Site", address: "Butcher Jones Recreation Site, off Bush Hwy, Saguaro Lake", fee: "Tonto Daily Pass ($8) or America the Beautiful pass", dogs: "Leashed dogs allowed", season: "Best Oct–Apr", mins: 35, note: "Lakeshore trail to Burro Cove with saguaros and water views." },
      { name: "Hawes Trail System loop (Saguaro, Granite, Ridge)", difficulty: "Moderate", miles: 5.3, gain: 715, route: "loop", trailhead: "Hawes Trailhead off N Bush Hwy", address: "N Bush Hwy near Hawes Rd, Mesa, AZ 85215", fee: "Free at the roadside lot; Tonto Pass if you park at Granite Reef", dogs: "Leashed dogs allowed", season: "Oct–May; avoid summer heat", mins: 35, note: "Ridge trails with Salt River and valley views; busy with mountain bikers." },
    ],
  },
  {
    title: "Usery Mountain",
    sub: "Mesa's county park on Pass Mountain ($10 per vehicle)",
    items: [
      { name: "Merkle Trail", difficulty: "Easy", miles: 1.0, route: "loop", trailhead: "Merkle Trailhead (inside park)", address: "3939 N Usery Pass Rd, Mesa, AZ 85207", fee: "$10 per vehicle", dogs: "Leashed dogs allowed", season: "Year-round in cool hours", mins: 40, note: "Flat, accessible loop around the Merkle Hills, ideal for kids." },
      { name: "Wind Cave Trail", difficulty: "Moderate", miles: 3.0, gain: 812, route: "out-and-back", trailhead: "Wind Cave Trailhead (inside park)", address: "3939 N Usery Pass Rd, Mesa, AZ 85207", fee: "$10 per vehicle", dogs: "Leashed dogs allowed", season: "Best Oct–Apr; start early", mins: 40, note: "Climb to a shallow wind-carved alcove on Pass Mountain with hanging plants and big valley views; the county rates it difficult." },
      { name: "Pass Mountain Loop", difficulty: "Hard", miles: 7.5, route: "loop", trailhead: "Wind Cave Trailhead", address: "3939 N Usery Pass Rd, Mesa, AZ 85207", fee: "$10 per vehicle", dogs: "Leashed dogs allowed", season: "Cool months; carry plenty of water", mins: 40, note: "The park's longest hike, circling Pass Mountain with a saddle crossing and quiet backside views." },
    ],
  },
  {
    title: "Lost Dutchman & the Superstitions",
    sub: "Trails at the foot of the Superstition cliffs",
    items: [
      { name: "Treasure Loop", difficulty: "Easy", miles: 2.4, route: "loop", trailhead: "Cholla Day Use Area", address: "6109 N Apache Trail, Apache Junction, AZ 85119", fee: "State park fee: $10 (1 person) or $20 per vehicle (2–4)", dogs: "Leashed dogs (6 ft)", season: "Trails 6am-8pm; best Oct–Apr", mins: 55, note: "Close-up views of the Superstition cliffs, with options to add Prospector's View and Jacob's Crosscut." },
      { name: "Siphon Draw to the Flatiron", difficulty: "Hard", miles: 5.6, gain: 2600, route: "out-and-back", trailhead: "Siphon Draw Trailhead", address: "6109 N Apache Trail, Apache Junction, AZ 85119", fee: "State park fee: $10 (1 person) or $20 per vehicle (2–4)", dogs: "Leashed dogs; upper scramble not suited to dogs", season: "Cool months only; start early", mins: 55, note: "Very steep scramble to the iconic Flatiron; the lower draw to the slickrock basin makes a good shorter turnaround." },
    ],
  },
  {
    title: "Camelback",
    sub: "Phoenix's best-known summit; both routes are steep with scrambling",
    items: [
      { name: "Echo Canyon Trail (Camelback)", difficulty: "Hard", miles: 2.5, gain: 1280, route: "out-and-back", trailhead: "Echo Canyon Trailhead", address: "4925 E McDonald Dr, Phoenix, AZ 85018", fee: "Free", dogs: "No dogs", season: "Sunrise to sunset; closes on summer heat-warning days", mins: 35, note: "Phoenix's iconic summit hike with handrail sections and boulder scrambling; the lot fills by late morning." },
      { name: "Cholla Trail (Camelback)", difficulty: "Hard", miles: 3.0, gain: 1250, route: "out-and-back", trailhead: "Cholla Trailhead", address: "6131 E Cholla Ln, Paradise Valley, AZ 85253", fee: "Free", dogs: "No dogs", season: "Sunrise to sunset; closes on summer heat-warning days", mins: 35, note: "Longer, gentler-grade route to the summit with a rocky final ridge; no restrooms or water at the trailhead." },
    ],
  },
  {
    title: "Four Peaks",
    sub: "The big peaks on the eastern horizon",
    items: [
      { name: "Brown's Peak (Four Peaks)", difficulty: "Hard", miles: 6.4, gain: 2800, route: "out-and-back", trailhead: "Lone Pine Saddle Trailhead", address: "End of FR 143 (Four Peaks Rd) off SR 87", fee: "No fee listed", dogs: "Leashed dogs; not suited to the final scramble", season: "Winter snow or ice possible; best spring and fall", note: "Highest of the Four Peaks at 7,657 ft, with a final rock scramble. The trailhead sits at the end of about 19 miles of dirt road that needs a high-clearance or 4WD vehicle, so allow well over 45 minutes for the drive." },
    ],
  },
];

/* ─── Things to do ───────────────────────────────────────────────────────── */

export const THINGS_LEDE =
  "Lake cruises, wild horses, museums, spring training and dark-sky nights — plus desert golf and sunrise balloon flights.";
/** mins = drive from the house; seasonal items only run part of the year. */
export type Thing = { name: string; mins?: number; seasonal?: boolean; address: string; note: string; hours: string; booking: string; price: string };
export const THING_GROUPS: { title: string; sub: string; items: Thing[] }[] = [
  {
    title: "In Fountain Hills",
    sub: "Close to home, in and around town",
    items: [
      { name: "Fountain Hills Botanical Garden", mins: 5, address: "11300 N Fountain Hills Blvd, Fountain Hills, AZ 85268", note: "Free, easy desert trail among saguaros right in town; bring water.", hours: "Sunrise to sunset daily", booking: "No", price: "$" },
      { name: "River of Time Museum & Exploration Center", mins: 5, address: "12901 N La Montana Blvd, Fountain Hills, AZ 85268", note: "Small, well-done local history museum on the Verde River valley and the town's origins.", hours: "Tue–Sat 10am-4pm", booking: "No", price: "$" },
      { name: "Spring Fountain Festival of Fine Art & Crafts", seasonal: true, address: "Avenue of the Fountains, Fountain Hills, AZ 85268", note: "Big outdoor art fair downtown; expect road closures and busy parking.", hours: "Late February, about 10am-5pm (the Chamber posts each year's dates)", booking: "No", price: "$" },
      { name: "3rd Thursday Concert Series", mins: 5, seasonal: true, address: "Centennial Pavilion, 13001 N La Montana Dr, Fountain Hills, AZ 85268", note: "Free evening concerts next to the Community Center; bring a chair.", hours: "Third Thursdays, 6–7:30pm, in the cooler months", booking: "No", price: "$" },
      { name: "Fountain Hills Theater", mins: 7, address: "11445 N Saguaro Blvd, Fountain Hills, AZ 85268", note: "Community theater close to the house, with plays and musicals through the season.", hours: "Evening shows Thu–Sat, Sunday matinees during runs", booking: "Yes, tickets", price: "$$" },
    ],
  },
  {
    title: "On the Water",
    sub: "Lake cruises, river floats and lake days",
    items: [
      { name: "Desert Belle cruise, Saguaro Lake", mins: 30, address: "Saguaro Lake Marina, 14011 N Bush Hwy, Mesa, AZ 85215", note: "80-minute narrated cruise through the canyon; live-music cruises on weekends.", hours: "Check the online calendar for departures", booking: "Recommended", price: "$$" },
      { name: "Salt River Tubing", mins: 40, seasonal: true, address: "9200 N Bush Hwy, Mesa, AZ 85215", note: "Classic summer float with shuttle; not operating in winter.", hours: "Seasonal, about late April to late September", booking: "Online passes recommended", price: "$" },
      { name: "Bartlett Lake Marina", address: "Bartlett Lake Marina, end of Bartlett Dam Rd, Tonto National Forest, AZ", note: "Boat and jet ski rentals on a quieter lake; call to confirm availability in winter.", hours: "Busy season starts about April; call (602) 316-3378", booking: "Yes for rentals", price: "$$$" },
      { name: "Tortilla Flat", mins: 75, address: "1 Main St, Tortilla Flat, AZ 85190", note: "Old stage stop on the Apache Trail with saloon, store and ice cream; open even while Canyon Lake is drawn down.", hours: "Generally 9 or 10am to 5 or 6pm; check site", booking: "No", price: "$" },
      { name: "Verde River at Needle Rock", mins: 40, address: "Needle Rock Day Use Area, FR 20 off Rio Verde Dr, Tonto National Forest, AZ", note: "Quiet riverside picnic and birding spot; Tonto Pass required, day use only.", hours: "Day use; check seasonal bald eagle closures (Dec 1–Jun 30)", booking: "No (Tonto Pass)", price: "$" },
    ],
  },
  {
    title: "Nature & Wildlife",
    sub: "Gardens, wild horses, aquariums and desert parks",
    items: [
      { name: "Salt River wild horses (Coon Bluff and Phon D Sutton)", mins: 50, address: "Coon Bluff Recreation Site, off Bush Hwy, Mesa, AZ 85215", note: "Watch from a distance (50 ft or more), never feed or approach; Tonto Pass required to park.", hours: "Sunrise and sunset are best", booking: "No (Tonto Pass)", price: "$" },
      { name: "Butterfly Wonderland", mins: 25, address: "9500 E Via de Ventura, Ste A-100, Scottsdale, AZ 85256", note: "Large indoor butterfly conservatory; good for kids and hot or rainy days.", hours: "Daily 9am-5pm, last entry 4pm", booking: "Online tickets recommended", price: "$$" },
      { name: "OdySea Aquarium", mins: 25, address: "9500 E Via de Ventura, Scottsdale, AZ 85256", note: "Next to Butterfly Wonderland; buy online since peak times can sell out.", hours: "Daily 9am-7pm (Thu to 6pm), last entry 1 hr before close", booking: "Online recommended", price: "$$$" },
      { name: "Desert Botanical Garden", mins: 35, address: "1201 N Galvin Pkwy, Phoenix, AZ 85008", note: "The region's best desert-plant garden; Las Noches de las Luminarias lights it up on select nights in December.", hours: "Daytime daily; Luminarias 5–9:30pm on select nights", booking: "Timed tickets (required for Luminarias)", price: "$$" },
      { name: "Phoenix Zoo", mins: 35, address: "455 N Galvin Pkwy, Phoenix, AZ 85008", note: "Full-day zoo; ZooLights holiday lights run from late November into mid-January.", hours: "Daytime daily; ZooLights 5:30-10:30pm", booking: "Online tickets recommended", price: "$$" },
      { name: "Usery Mountain Regional Park (Wind Cave Trail)", mins: 40, address: "3939 N Usery Pass Rd, Mesa, AZ 85207", note: "Popular moderate hike to a rock overhang with big views; parking fills on weekends.", hours: "Daily; arrive early", booking: "No ($10 per vehicle day-use fee)", price: "$" },
      { name: "Lost Dutchman State Park", mins: 55, address: "6109 N Apache Trail, Apache Junction, AZ 85119", note: "Hiking at the foot of the Superstitions; walk-ins and hiker drop-offs not permitted.", hours: "Trails about 6am–7 or 8pm; closed Christmas Day", booking: "No (per-vehicle day-use fee)", price: "$" },
    ],
  },
  {
    title: "Museums & Culture",
    sub: "Art, history and a few Old West stops",
    items: [
      { name: "Musical Instrument Museum (MIM)", mins: 35, address: "4725 E Mayo Blvd, Phoenix, AZ 85050", note: "World-class instrument museum with headsets; plan at least 3 hours.", hours: "Daily 9am-5pm, last admission 4pm", booking: "Online optional", price: "$$" },
      { name: "Heard Museum", mins: 45, address: "2301 N Central Ave, Phoenix, AZ 85004", note: "Leading museum of American Indian art and culture.", hours: "About 9:30 or 10am to 4 or 5pm; check the site", booking: "Online optional", price: "$$" },
      { name: "Western Spirit: Scottsdale's Museum of the West", mins: 35, address: "3830 N Marshall Way, Scottsdale, AZ 85251", note: "Western art and history in Old Town; docent tours included.", hours: "Mon–Sat 9:30am-5pm, Sun 11am-5pm; Thu to 8pm Nov–Apr", booking: "No", price: "$$" },
      { name: "Cosanti", mins: 30, address: "6433 E Doubletree Ranch Rd, Paradise Valley, AZ 85253", note: "Paolo Soleri's studio and bronze bell foundry; free to wander, with bell pours on some mornings.", hours: "Mon–Sat 9am-5pm, Sun 11am-5pm; closed major holidays", booking: "No (tours/experiences optional)", price: "$" },
      { name: "Goldfield Ghost Town", mins: 55, address: "4650 N Mammoth Mine Rd, Apache Junction, AZ 85119", note: "Rebuilt 1890s mining town with mine tour, train and shops; free to enter, pay per attraction.", hours: "About 10am-5pm daily", booking: "No", price: "$" },
      { name: "Superstition Mountain Museum", mins: 50, address: "4087 N Apache Trail, Apache Junction, AZ 85119", note: "Lost Dutchman legends and film-set buildings; grounds walk is free.", hours: "About 9am–4pm, Oct–Apr; call (480) 983-4888 to confirm", booking: "No", price: "$" },
    ],
  },
  {
    title: "Tours & Adventure",
    sub: "Guided desert tours, rides and paddles — book ahead",
    items: [
      { name: "Desert Storm Hummer Tours", mins: 25, address: "15525 N 83rd Way, Scottsdale, AZ 85260", note: "Long-running guided Hummer tours into the Sonoran Desert; confirm current schedule.", hours: "Half-day tours, morning departures", booking: "Yes", price: "$$$" },
      { name: "Scottsdale Adventure Tours (jeep)", mins: 35, address: "8711 E Pinnacle Peak Rd, Ste F-108, Scottsdale, AZ 85255", note: "Permitted low-speed jeep tours into Tonto National Forest; sunset tours available; 275 lb limit per person.", hours: "Daily departures incl. sunset", booking: "Yes", price: "$$$" },
      { name: "Saguaro Lake Ranch horseback rides", mins: 35, address: "13020 N Bush Hwy, Mesa, AZ 85215", note: "Guided 1–2 hr rides along the Salt River with chances to see wild horses; age 7+, 220 lb limit.", hours: "Riding season; book ahead", booking: "Yes", price: "$$" },
      { name: "Lower Salt River guided kayak tours", address: "Lower Salt River launch sites off Bush Hwy, Mesa, AZ 85215", note: "Half-day guided paddles from operators such as REI Experiences or Cliff Creek Outfitters; horse sightings not guaranteed.", hours: "Fall/spring about 9am and 1pm departures; best late spring-summer", booking: "Yes", price: "$$$" },
    ],
  },
  {
    title: "Shopping",
    sub: "Scottsdale's big shopping districts",
    items: [
      { name: "Scottsdale Fashion Square", mins: 35, address: "7014 E Camelback Rd, Scottsdale, AZ 85251", note: "Largest mall in the area, recently renovated south wing with luxury shops and dining.", hours: "Mon–Sat 10am-9pm, Sun 11am-6pm", booking: "No", price: "$$" },
      { name: "Kierland Commons", mins: 30, address: "15205 N Kierland Blvd, Scottsdale, AZ 85254", note: "Open-air village of shops and restaurants; pairs well with Scottsdale Quarter across the street.", hours: "About Mon–Sat 10am-9pm, Sun 12-6pm", booking: "No", price: "$$" },
      { name: "Scottsdale Quarter", mins: 30, address: "15279 N Scottsdale Rd, Scottsdale, AZ 85254", note: "Upscale outdoor shopping and dining district.", hours: "Open 7 days; store hours vary", booking: "No", price: "$$" },
    ],
  },
  {
    title: "Sports & Big Events",
    sub: "Seasonal: spring training and the Phoenix Open",
    items: [
      { name: "Salt River Fields at Talking Stick (spring training)", mins: 25, seasonal: true, address: "7555 N Pima Rd, Scottsdale, AZ 85258", note: "Diamondbacks and Rockies spring home; lawn seats are a relaxed option.", hours: "Spring training, late February through March", booking: "Tickets", price: "$$" },
      { name: "Scottsdale Stadium (spring training)", mins: 35, seasonal: true, address: "7408 E Osborn Rd, Scottsdale, AZ 85251", note: "Giants spring home in Old Town, walkable to restaurants.", hours: "Spring training, late February through March", booking: "Tickets", price: "$$" },
      { name: "WM Phoenix Open", mins: 30, seasonal: true, address: "TPC Scottsdale, 17020 N Hayden Rd, Scottsdale, AZ 85255", note: "Huge, lively PGA Tour event; use shuttles, since parking and traffic are heavy.", hours: "Early-to-mid February each year", booking: "Tickets (GA on sale)", price: "$$" },
    ],
  },
  {
    title: "Stargazing",
    sub: "Dark skies in a certified International Dark Sky Community",
    items: [
      { name: "Fountain Hills Dark Sky Festival", mins: 5, seasonal: true, address: "Fountain Hills Community Center area, 13001 N La Montana Dr, Fountain Hills, AZ 85268", note: "Free annual festival with telescopes and a laser constellation tour.", hours: "A spring evening each year (date set by the town)", booking: "No", price: "$" },
      { name: "McDowell Mountain Regional Park stargazing programs", address: "16300 McDowell Mountain Park Dr, Fort McDowell, AZ 85264", note: "Occasional ranger-led stargazing (limit about 20); also a dark spot on your own after sunset.", hours: "Check the county events page; Nature Center (602) 506-2930 ext 3", booking: "Registration required for programs", price: "$" },
      { name: "Dark-sky viewing at home and nearby", address: "Fountain Hills, AZ 85268 (International Dark Sky Community)", note: "Fountain Hills is a certified dark-sky town; a backyard, the Saguaro Lake area or Lost Dutchman (Galaxy Gazer events) work well on moonless nights.", hours: "After dark, best near new moon", booking: "No", price: "$" },
    ],
  },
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

/* ─── Scenic drives ──────────────────────────────────────────────────────── */

export const DRIVES_LEDE =
  "Fountain Hills sits at the start of some of Arizona's best desert drives. Road conditions change, so check az511.gov before heading out.";
export type ScenicDrive = { name: string; route: string; miles: number; time: string; road: string; highlights: string; status: string; season: string };
export const DRIVES: ScenicDrive[] = [
  { name: "Apache Trail to Tortilla Flat (paved section)", route: "Fountain Hills → Shea Blvd/SR-87 → Bush Hwy → Usery Pass Rd → Apache Junction → SR-88 east past Lost Dutchman, Goldfield and Canyon Lake to Tortilla Flat", miles: 45, time: "About 1 hr each way; half day with stops", road: "Paved to Tortilla Flat and a few miles beyond; past the pavement, about 22 mi of dirt to Roosevelt Dam, high clearance or 4WD", highlights: "Lost Dutchman State Park, Goldfield Ghost Town, Superstition Mountain Museum, Canyon Lake overlooks, Tortilla Flat saloon and general store", status: "Paved to Tortilla Flat and a few miles past it; the unpaved Fish Creek Hill section beyond is for high-clearance or 4WD vehicles only. Canyon Lake was drawn down for dam work in fall 2026, with reopening planned for early 2027, so check before planning a boat trip. Check az511.gov on the day.", season: "October to April; avoid the dirt section after rain" },
  { name: "Beeline Highway (SR-87) to Payson", route: "Fountain Hills → SR-87 north past Four Peaks, Sycamore Creek and Mount Ord pass → Payson", miles: 70, time: "About 1 hr 15 min each way; full day with stops", road: "Paved four-lane divided highway", highlights: "Four Peaks views, Sugarloaf/Sycamore Creek pullouts, Mount Ord pass, Mazatzal Mountains, Payson town and pine forest", status: "Open; occasional ADOT resurfacing lane restrictions", season: "Year-round; Payson is cooler, and snow is possible in winter" },
  { name: "Tonto Natural Bridge via Payson", route: "SR-87 north to Payson, continue about 10 mi north on SR-87, then the park road to Tonto Natural Bridge State Park", miles: 83, time: "About 1 hr 40 min each way", road: "Paved; the park entrance road is steep and winding", highlights: "Very large natural travertine bridge, short hiking trails, Goodfellow Lodge", status: "Open; regular hours 9am-5pm, trails close 1 hr before the park; adult fee $10; closed Christmas Day", season: "Spring and fall are best; winter is fine on clear days" },
  { name: "Bush Highway and Usery Pass loop", route: "Fountain Hills → SR-87 south → Bush Hwy past Saguaro Lake and the Salt River sites → Usery Pass Rd → back via Mesa/SR-87", miles: 45, time: "1 to 1.5 hrs loop", road: "Paved", highlights: "Saguaro Lake and Desert Belle cruises, Coon Bluff and Phon D Sutton (wild horse viewing), Usery Mountain Regional Park (Wind Cave Trail)", status: "Open; Tonto Pass ($8/day) needed to park at Forest Service recreation sites", season: "Year-round; sunrise and sunset are best for horses" },
  { name: "Four Peaks Road (FR 143)", route: "SR-87 north to the FR 143 turnoff, then about 18 mi of dirt climbing toward Lone Pine Saddle and Four Peaks trailheads", miles: 36, time: "1.5 to 2 hrs each way", road: "Dirt, high clearance required; 4WD advised in wet weather", highlights: "Big views of the Valley and Roosevelt Lake side, pine forest near the top, Four Peaks trailheads", status: "No current closure found. FR 143 has closed in the past for snow or poor conditions, so check with the Tonto NF Mesa Ranger District before going.", season: "Spring and fall; avoid after rain or snow" },
  { name: "Rio Verde to Needle Rock and Bartlett Lake", route: "Fountain Hills → McDowell Mountain Rd → Rio Verde Dr; Needle Rock via FR 20; continue west to Cave Creek Rd and Bartlett Dam Rd east to Bartlett Lake", miles: 45, time: "About 1 hr each way", road: "Mostly paved; the last 1/4 mi to Needle Rock beach is gravel", highlights: "Verde River at Needle Rock, Bartlett Lake marina and beaches, desert foothills", status: "Open; Tonto Pass required at day-use sites; Forest Service lists bald eagle seasonal closures Dec 1 to Jun 30 on parts of the Verde", season: "October to April" },
  { name: "Cave Creek Road to Seven Springs (FR 24)", route: "Fountain Hills → Carefree/Cave Creek → Cave Creek Rd north into Tonto NF, becoming FR 24 to Seven Springs", miles: 55, time: "About 1 hr 45 min each way", road: "Partly paved, then washboard gravel with hairpins; 2WD with decent clearance, not a low sedan; shallow water crossing at the springs", highlights: "Carefree and Cave Creek towns, desert-to-sycamore riparian change, Seven Springs and Cave Creek trailheads", status: "No closures found in recent (2024–2025) reports; check conditions before going.", season: "October to April; avoid after storms" },
  { name: "Superstition Mountains and Lost Dutchman", route: "Fountain Hills → Usery Pass Rd → Apache Junction → SR-88 to Lost Dutchman State Park, Superstition Mountain Museum and Goldfield", miles: 28, time: "About 40 min each way", road: "Paved", highlights: "Siphon Draw and Treasure Loop trails, the Superstition cliffs at sunset, Goldfield, Superstition Mountain Museum", status: "Open; park fee $10 for one person or $20 per vehicle with 2–4 people; trails 6am to 7 or 8pm; closed Christmas Day", season: "October to April" },
  { name: "Roosevelt Lake via SR-87 and SR-188", route: "Fountain Hills → SR-87 north → SR-188 south to Roosevelt Lake, bridge and dam", miles: 88, time: "About 1 hr 45 min each way", road: "Paved; returning via the Apache Trail needs high clearance/4WD", highlights: "Roosevelt Lake Bridge (1,080 ft), Theodore Roosevelt Dam, Inspiration Point overlook, Tonto Basin", status: "Open; check az511.gov", season: "October to April" },
];

/* ─── Dining ─────────────────────────────────────────────────────────────── */

export const DINING_LEDE =
  "Fountain Hills' small-town dining scene punches above its weight, and Scottsdale's full restaurant landscape is minutes away.";
/** A restaurant card. mins = drive from the house; tags = what it's good for. */
export type Eat = { name: string; type: string; price?: string; area?: string; mins?: number; address: string; note: string; tags?: string[] };
export const DINING_GROUPS: { title: string; sub: string; items: Eat[] }[] = [
  {
    title: "Fountain Hills: Breakfast, Coffee & Sweets",
    sub: "Early starts and treats, most within about 5 minutes of the house",
    items: [
      { name: "Georgie's", type: "Breakfast / Diner", price: "$$", mins: 5, address: "16725 E Avenue of the Fountains, Suite C110, Fountain Hills, AZ 85268", note: "Family-run breakfast and lunch spot steps from the fountain, known for its omelets, Greek skillet and large coffee mugs.", tags: ["breakfast", "family"] },
      { name: "Sun Baked Food 4 The Soul", type: "Bakery / Breakfast", price: "$", mins: 4, address: "16842 E Parkview Ave, Suite 1, Fountain Hills, AZ 85268", note: "Scratch-made quiches, biscuits and gravy, cinnamon rolls and pecan sticky buns, with donuts on Saturdays. Short hours (about 7am–2pm Wed–Sat).", tags: ["breakfast", "family", "takeout"] },
      { name: "Papaya'z Crepes & Juice Bar", type: "Crepes / Juice bar", price: "$", mins: 5, address: "16845 E Avenue of the Fountains, Suite D-105, Fountain Hills, AZ 85268", note: "Sweet and savory crepes, smoothies and avocado sandwiches, with vegan and gluten-free options (closed Tuesdays).", tags: ["breakfast", "family"] },
      { name: "Fountain View Coffee", type: "Coffee shop", price: "$", mins: 6, address: "12645 N Saguaro Blvd, Suite 17, Fountain Hills, AZ 85268", note: "Local coffee shop in Plaza Fountainside serving bagels and pastries, with a dog-friendly patio looking onto the fountain and lake.", tags: ["breakfast", "views", "patio"] },
      { name: "Snowbird Ice Cream Co.", type: "Ice cream / Dessert", price: "$", mins: 5, address: "16725 E Avenue of the Fountains, Suite C-109, Fountain Hills, AZ 85268", note: "The town's only dedicated ice cream shop, serving super-premium flavors from Wisconsin's Chocolate Shoppe.", tags: ["family"] },
    ],
  },
  {
    title: "Fountain Hills: Lunch & Dinner",
    sub: "Local favorites along and near the Avenue of the Fountains",
    items: [
      { name: "Alexander's Greek Kitchen", type: "Mediterranean / Greek", mins: 5, address: "13014 N Saguaro Blvd, Fountain Hills, AZ 85268", note: "Beloved for authentic, old-world-style Greek cooking." },
      { name: "Pietro's", type: "Italian / Seafood", mins: 10, address: "9800 N Summer Hill Blvd, Fountain Hills, AZ 85268", note: "A fine-dining favorite — try the eggplant parmesan." },
      { name: "Sapori D'Italia", type: "Italian / Pizza", mins: 6, address: "11865 N Saguaro Blvd, Fountain Hills, AZ 85268", note: "Known for calamari and a classic Caesar salad." },
      { name: "Arrivederci Cucina Italiana", type: "Italian", mins: 5, address: "12645 N Saguaro Blvd, Fountain Hills, AZ 85268", note: "One of the town's most consistent Italian kitchens — try the fettuccine." },
      { name: "Oka Sushi", type: "Japanese / Seafood", mins: 5, address: "16725 E Avenue of the Fountains, Fountain Hills, AZ 85268", note: "A local go-to for sushi and standout fried rice." },
      { name: "Saddle Bronc Grill", type: "American / Bar", mins: 7, address: "11056 N Saguaro Blvd, Fountain Hills, AZ 85268", note: "Fall-off-the-bone ribs and a Prime Rib Special." },
      { name: "Haan Korean BBQ", type: "Korean BBQ", price: "$$", mins: 7, address: "17149 Amhurst Dr, Fountain Hills, AZ 85268", note: "Tabletop Korean grill from the owners of Oka Sushi.", tags: ["family", "date night"] },
      { name: "El Encanto de la Fuente", type: "Mexican", price: "$$", mins: 7, address: "11044 N Saguaro Blvd, Fountain Hills, AZ 85268", note: "Mission-style restaurant with a patio and water features; reviewers mention the margaritas, queso fundido and shrimp tacos.", tags: ["patio", "date night", "family"] },
      { name: "La Mai Thai Cuisine", type: "Thai", price: "$$", mins: 6, address: "12015 N Saguaro Blvd, Suite 102, Fountain Hills, AZ 85268", note: "Local favorite for pad thai and Panang curry; you can bring your own wine for a small corkage fee.", tags: ["takeout", "family"] },
      { name: "Zab Thai Food Kitchen", type: "Thai", price: "$$", mins: 5, address: "16720 E Avenue of the Fountains, Fountain Hills, AZ 85268", note: "Cozy Thai kitchen near the fountain; delivery reviewers recommend the drunken noodles and spicy crispy basil chicken.", tags: ["takeout"] },
      { name: "Cielo at ADERO Scottsdale", type: "New American (resort)", price: "$$$", mins: 9, address: "13225 N Eagle Ridge Dr, Fountain Hills, AZ 85268", note: "Hilltop resort restaurant with a big terrace overlooking the valley and dark-sky stargazing.", tags: ["views", "date night", "patio", "bar"] },
    ],
  },
  {
    title: "Fountain Hills: Pizza & Casual",
    sub: "Easy, family-friendly meals and takeout",
    items: [
      { name: "Streets of New York", type: "Pizza / Italian", price: "$$", mins: 6, address: "12645 N Saguaro Blvd, Fountain Hills, AZ 85268", note: "Family-owned pizza-and-pasta spot with a full bar, a to-go counter and a covered patio facing the park and fountain.", tags: ["family", "takeout", "patio", "views", "bar"] },
      { name: "Rosati's Pizza", type: "Pizza (Chicago-style)", price: "$$", mins: 5, address: "12605 N Saguaro Blvd, Suite 4, Fountain Hills, AZ 85268", note: "Chicago-style pies, wings and pasta; one recent reviewer called it the best pizza in Fountain Hills.", tags: ["takeout", "family"] },
      { name: "Pisa Pizza", type: "Pizza (NY-style)", price: "$", mins: 4, address: "16650 E Palisades Blvd, Suite 100, Fountain Hills, AZ 85268", note: "Family-owned counter-service spot for New York and Sicilian pies, such as the Pisa Supreme.", tags: ["takeout", "family"] },
      { name: "Phil's Filling Station Grill", type: "American / '50s Diner", mins: 5, address: "16852 E Parkview Ave, Fountain Hills, AZ 85268", note: "Classic diner fare in a fun, retro setting." },
      { name: "M All American Sports Grill", type: "American / Bar", mins: 6, address: "16872 E Avenue of the Fountains, Fountain Hills, AZ 85268", note: "Pizza, burgers, and seafood in a casual sports-bar setting." },
      { name: "Que Bueno", type: "Mexican", price: "$$", mins: 4, address: "13207 N La Montana Dr, Suite 2, Fountain Hills, AZ 85268", note: "Long-running family-owned Mexican spot known for its award-winning salsa and generous portions.", tags: ["family", "takeout"] },
      { name: "Maskadores Taco Shop", type: "Mexican / Tacos", price: "$", mins: 5, address: "16754 E Glenbrook Blvd, Fountain Hills, AZ 85268", note: "Casual taco shop for burritos, tacos and breakfast burritos; reviewers like the salsa and the mountain views.", tags: ["takeout", "family", "breakfast"] },
      { name: "The Grill at Desert Canyon Golf Club", type: "American / Tacos", price: "$$", mins: 9, address: "10440 N Indian Wells Dr, Fountain Hills, AZ 85268", note: "Family-owned golf-course grill known for its street tacos, with daily happy hour and a Taco Tuesday.", tags: ["patio", "family", "bar"] },
    ],
  },
  {
    title: "Fountain Hills: Bars, Wine & Brewery",
    sub: "A drink with a view, live music or a local pint",
    items: [
      { name: "Grapeables Wine Bar", type: "Wine bar", price: "$$", mins: 6, address: "12645 N Saguaro Blvd, Suite 9, Fountain Hills, AZ 85268", note: "Fountain-side wine bar with a patio and live music on weekend evenings.", tags: ["bar", "patio", "views", "date night"] },
      { name: "The Wicked 6 Bar & Grill", type: "American / Taphouse", price: "$$", mins: 5, address: "13100 N SunRidge Dr, Fountain Hills, AZ 85268", note: "Golf-clubhouse taphouse serving burgers, steaks and wood-fired pizza, with live music by the fire pit on several nights a week.", tags: ["patio", "views", "bar", "date night"] },
      { name: "Bone Haus Brewing", type: "Brewery / Taproom", price: "$$", mins: 9, address: "14825 E Shea Blvd, Suite 101, Fountain Hills, AZ 85268", note: "Quirky catacomb-themed taproom with rotating hazy IPAs, stouts and a prickly pear ale, plus live music nights.", tags: ["bar"] },
      { name: "Desert Decanter / Flora Springs Tasting Room", type: "Wine bar", price: "$$", mins: 10, address: "9800 N Summer Hill Blvd, Fountain Hills, AZ 85268", note: "Arizona's only Flora Springs tasting room, inside the Inn at Eagle Mountain; limited hours (Thu–Fri late afternoon).", tags: ["bar", "date night"] },
      { name: "Alamo Saloon", type: "Bar / Saloon", price: "$", mins: 6, address: "11807 N Saguaro Blvd, Fountain Hills, AZ 85268", note: "Old-school local saloon with free popcorn, pool tables, live music and karaoke nights.", tags: ["bar"] },
    ],
  },
  {
    title: "Fort McDowell & Rio Verde",
    sub: "Multiple dining options at Fort McDowell Casino, a short drive down Fort McDowell Rd.",
    items: [
      { name: "Ember at We-Ko-Pa Casino Resort", type: "Steakhouse", price: "$$$", mins: 14, area: "Fort McDowell", address: "10438 Wekopa Way, Fort McDowell, AZ 85264", note: "AAA Four Diamond steakhouse cooking steaks and seafood over wood-fired grills, with a whiskey library.", tags: ["date night", "bar"] },
      { name: "We-Ko-Pa Grille (We-Ko-Pa Golf Club)", type: "American / Breakfast & Lunch", price: "$$", mins: 15, area: "Fort McDowell", address: "18200 E WeKoPa Way, Fort McDowell, AZ 85264", note: "Golf-club grill serving breakfast burritos, carne asada tacos and burgers on a patio overlooking the Sonoran Desert.", tags: ["breakfast", "patio", "views"] },
      { name: "Needle Rock Kitchen at Verde River", type: "American / Wood-fired", price: "$$", mins: 35, area: "Rio Verde", address: "28509 N Verde River Way W, Rio Verde, AZ 85263", note: "Open to the public through the Verde River club gate, with artisan wood-fired pizzas and an OpenTable-awarded view.", tags: ["views", "patio", "date night", "family", "takeout"] },
    ],
  },
  {
    title: "Saguaro Lake & Talking Stick",
    sub: "Grab a bite after a morning on the water at Saguaro Lake.",
    items: [
      { name: "Saguaro Lake Grill & Bar (Saguaro Lake Marina)", type: "American", price: "$$", mins: 30, area: "Salt River", address: "14011 N Bush Hwy, Mesa, AZ 85215", note: "The renovated marina restaurant (formerly Shiprock) has a lakeside patio with lake and mountain views; reviews of the food are mixed.", tags: ["views", "patio", "family"] },
      { name: "Orange Sky at Talking Stick Resort", type: "Steakhouse", price: "$$$", mins: 30, area: "Salt River", address: "9800 E Talking Stick Way, Scottsdale, AZ 85256", note: "15th-floor steakhouse with 360-degree valley views; book for sunset.", tags: ["views", "date night", "bar"] },
    ],
  },
  {
    title: "Scottsdale (Shea Corridor)",
    sub: "Straight down Shea Blvd, about 20–25 minutes away",
    items: [
      { name: "The Italiano", type: "Italian", price: "$$$", mins: 20, address: "9301 E Shea Blvd, Suite 137, Scottsdale, AZ 85260", note: "Chef Joey Maggiore's homemade-pasta restaurant with a roving antipasti cart; reservations recommended.", tags: ["date night", "bar"] },
      { name: "Ni Hao Bao Dumpling House", type: "Asian / Dumplings", price: "$", mins: 20, address: "9301 E Shea Blvd, Suite 105, Scottsdale, AZ 85260", note: "Fast-casual handmade dumplings, bao and boba from a former P.F. Chang's culinary chef.", tags: ["family", "takeout"] },
      { name: "Hao Hao", type: "Chinese", price: "$$", mins: 25, address: "9210 E Via de Ventura, Suite 106, Scottsdale, AZ 85258", note: "Praised by Phoenix Magazine for proper Chinese cooking, including its orange chicken (closed Tuesdays).", tags: ["family", "takeout"] },
      { name: "Four Desserts", type: "Bakery / Dessert", price: "$", mins: 20, address: "8930 N 90th St, Suite 118, Scottsdale, AZ 85258", note: "Specialty dessert shop from the Silver Rose Bakery team.", tags: ["family", "takeout"] },
      { name: "Butterfield's Pancake House", type: "Breakfast", price: "$$", mins: 25, address: "7388 E Shea Blvd, Scottsdale, AZ 85260", note: "Busy breakfast institution known for omelets and blueberry pancakes, open about 6:30am–2:30pm.", tags: ["breakfast", "family"] },
    ],
  },
  {
    title: "Old Town Scottsdale",
    sub: "From rooftop cocktail bars to James Beard-nominated tasting menus — Scottsdale's dining scene is one of the Valley's best.",
    items: [
      { name: "The Mission", type: "Latin / Mexican", price: "$$$", mins: 35, address: "3815 N Brown Ave, Scottsdale, AZ 85251", note: "Old Town favorite for tableside guacamole and craft cocktails; reservations recommended.", tags: ["date night", "bar", "patio"] },
      { name: "Cafe Monarch", type: "Fine dining (prix fixe)", price: "$$$", mins: 35, address: "6939 E 1st Ave, Scottsdale, AZ 85251", note: "Special-occasion Old Town restaurant offering four-course prix fixe and eight-course tasting menus.", tags: ["date night"] },
      { name: "Sugar Bowl", type: "Ice cream parlor / Diner", price: "$", mins: 35, address: "4005 N Scottsdale Rd, Scottsdale, AZ 85251", note: "Pink 1958 ice cream parlor and diner that is a designated Founding Business of Scottsdale; try a Camelback Soda.", tags: ["family"] },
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
