/* Driving map data, generated once (December 2026).
 * Pins: looked up on OpenStreetMap (Nominatim), or by street address where OpenStreetMap had no entry.
 * Drive times: road routes from OSRM, without traffic, rounded (to the minute under 20, then to 5 minutes).
 * To update, edit a place's lat/lng, mins and miles. */
export type DrivePlace = { id: number; name: string; cat: string; kind: string; address: string; note: string; lat: number; lng: number; mins: number; miles: number };

export const DRIVE_HOME = {"name": "Primrose Palace", "address": "15843 E Primrose Dr, Fountain Hills, AZ 85268", "lat": 33.60903, "lng": -111.73845};

export const DRIVE_COLORS: Record<string, string> = {
  Dining: "#D9502F",
  Golf: "#4E8A1F",
  Sights: "#7B4FB5",
  Outdoors: "#B7791F",
  Essentials: "#475569",
};

export const DRIVE_PLACES: DrivePlace[] = [
 {
  "id": 0,
  "name": "Phil's Filling Station Grill",
  "cat": "Dining",
  "kind": "American / '50s Diner",
  "address": "16852 E Parkview Ave, Fountain Hills",
  "note": "Classic diner fare in a fun, retro setting.",
  "lat": 33.60578,
  "lng": -111.71559,
  "mins": 5,
  "miles": 1.6
 },
 {
  "id": 1,
  "name": "SunRidge Canyon Golf Club",
  "cat": "Golf",
  "kind": "Golf course",
  "address": "13100 N Sagebrush Ln, Fountain Hills",
  "note": "Keith Foster design known for its closing 'Wicked Six' holes. Par 71, 6,823 yards.",
  "lat": 33.61154,
  "lng": -111.74462,
  "mins": 5,
  "miles": 1.7
 },
 {
  "id": 2,
  "name": "Alexander's Greek Kitchen",
  "cat": "Dining",
  "kind": "Mediterranean / Greek",
  "address": "13014 N Saguaro Blvd, Fountain Hills",
  "note": "Beloved for authentic, old-world-style Greek cooking.",
  "lat": 33.60462,
  "lng": -111.71488,
  "mins": 5,
  "miles": 1.8
 },
 {
  "id": 3,
  "name": "Oka Sushi",
  "cat": "Dining",
  "kind": "Japanese / Seafood",
  "address": "16725 E Avenue of the Fountains, Fountain Hills",
  "note": "A local go-to for sushi and standout fried rice.",
  "lat": 33.60398,
  "lng": -111.71948,
  "mins": 5,
  "miles": 1.8
 },
 {
  "id": 4,
  "name": "Fountain Park",
  "cat": "Sights",
  "kind": "Park & fountain",
  "address": "Avenue of the Fountains, Fountain Hills",
  "note": "The fountain sprays for about 15 minutes on the hour, 9am–9pm. Walking paths, lawns and lake views.",
  "lat": 33.60328,
  "lng": -111.7122,
  "mins": 5,
  "miles": 1.9
 },
 {
  "id": 5,
  "name": "Arrivederci Cucina Italiana",
  "cat": "Dining",
  "kind": "Italian",
  "address": "12645 N Saguaro Blvd, Fountain Hills",
  "note": "One of the town's most consistent Italian kitchens — try the fettuccine.",
  "lat": 33.60186,
  "lng": -111.71571,
  "mins": 5,
  "miles": 1.9
 },
 {
  "id": 6,
  "name": "M All American Sports Grill",
  "cat": "Dining",
  "kind": "American / Bar",
  "address": "16872 E Avenue of the Fountains, Fountain Hills",
  "note": "Pizza, burgers and seafood in a casual sports-bar setting.",
  "lat": 33.60395,
  "lng": -111.71619,
  "mins": 6,
  "miles": 1.9
 },
 {
  "id": 7,
  "name": "Sapori D'Italia",
  "cat": "Dining",
  "kind": "Italian / Pizza",
  "address": "11865 N Saguaro Blvd, Fountain Hills",
  "note": "Known for calamari and a classic Caesar salad.",
  "lat": 33.59449,
  "lng": -111.71382,
  "mins": 6,
  "miles": 2.2
 },
 {
  "id": 8,
  "name": "Saddle Bronc Grill",
  "cat": "Dining",
  "kind": "American / Bar",
  "address": "11056 N Saguaro Blvd, Fountain Hills",
  "note": "Fall-off-the-bone ribs and a Prime Rib Special.",
  "lat": 33.58791,
  "lng": -111.70822,
  "mins": 7,
  "miles": 2.9
 },
 {
  "id": 9,
  "name": "Eagle Mountain Golf Club",
  "cat": "Golf",
  "kind": "Golf course",
  "address": "Eagle Mountain, Fountain Hills",
  "note": "Scott Miller design through natural box canyons. Par 71, 6,800 yards.",
  "lat": 33.57771,
  "lng": -111.75816,
  "mins": 9,
  "miles": 3.7
 },
 {
  "id": 10,
  "name": "Desert Canyon Golf Club",
  "cat": "Golf",
  "kind": "Golf course",
  "address": "10440 N Indian Wells Dr, Fountain Hills",
  "note": "John Allen design with dramatic elevation changes — hole #7 has been voted Arizona's best. Par 71, 6,415 yards.",
  "lat": 33.58496,
  "lng": -111.71402,
  "mins": 9,
  "miles": 3.7
 },
 {
  "id": 11,
  "name": "Pietro's",
  "cat": "Dining",
  "kind": "Italian / Seafood",
  "address": "9800 N Summer Hill Blvd, Fountain Hills",
  "note": "A fine-dining favorite — try the eggplant parmesan.",
  "lat": 33.57563,
  "lng": -111.76174,
  "mins": 10,
  "miles": 3.8
 },
 {
  "id": 12,
  "name": "McDowell Mountain Regional Park",
  "cat": "Outdoors",
  "kind": "Regional park",
  "address": "McDowell Mountain Park Dr, Fountain Hills",
  "note": "21,000+ acres of desert trails for hiking, mountain biking and horseback riding, plus great stargazing.",
  "lat": 33.66693,
  "lng": -111.69663,
  "mins": 14,
  "miles": 5.7
 },
 {
  "id": 13,
  "name": "Fort McDowell Casino",
  "cat": "Sights",
  "kind": "Casino & adventures",
  "address": "10424 N Fort McDowell Rd, Fort McDowell",
  "note": "Gaming, dining and entertainment, plus Fort McDowell Adventures for off-road tours and horseback rides.",
  "lat": 33.58187,
  "lng": -111.6811,
  "mins": 14,
  "miles": 7.5
 },
 {
  "id": 14,
  "name": "We-Ko-Pa Golf Club",
  "cat": "Golf",
  "kind": "Golf (Saguaro & Cholla courses)",
  "address": "18200 E WeKoPa Way, Fort McDowell",
  "note": "Two courses: Saguaro (Coore & Crenshaw, Par 71) and Cholla (Scott Miller, Par 71).",
  "lat": 33.58803,
  "lng": -111.6888,
  "mins": 15,
  "miles": 7.4
 },
 {
  "id": 15,
  "name": "Taliesin West",
  "cat": "Sights",
  "kind": "Frank Lloyd Wright studio",
  "address": "12345 N Taliesin Dr, Scottsdale",
  "note": "Frank Lloyd Wright's winter home, studio and architecture school — a UNESCO World Heritage Site with guided tours.",
  "lat": 33.60658,
  "lng": -111.84499,
  "mins": 20,
  "miles": 9.9
 },
 {
  "id": 16,
  "name": "HonorHealth Scottsdale Shea Medical Center",
  "cat": "Essentials",
  "kind": "Hospital / emergency room",
  "address": "9003 E Shea Blvd, Scottsdale",
  "note": "Nearest major hospital. In an emergency, call 911.",
  "lat": 33.57974,
  "lng": -111.88413,
  "mins": 20,
  "miles": 10.5
 },
 {
  "id": 17,
  "name": "Old Town Scottsdale",
  "cat": "Sights",
  "kind": "Galleries, shops & nightlife",
  "address": "Scottsdale Civic Center, Scottsdale",
  "note": "Galleries, boutique shopping, rooftop bars and the Scottsdale Waterfront. Thursday ArtWalk.",
  "lat": 33.49244,
  "lng": -111.92214,
  "mins": 30,
  "miles": 19.3
 },
 {
  "id": 18,
  "name": "Saguaro Lake Marina",
  "cat": "Outdoors",
  "kind": "Lake & marina",
  "address": "Saguaro Lake, Tonto National Forest",
  "note": "Boat, kayak or paddleboard; the marina rents watercraft. The Salt River nearby is popular for float trips.",
  "lat": 33.57229,
  "lng": -111.53738,
  "mins": 30,
  "miles": 19.6
 },
 {
  "id": 19,
  "name": "Phoenix Sky Harbor Airport",
  "cat": "Essentials",
  "kind": "Airport",
  "address": "3400 E Sky Harbor Blvd, Phoenix",
  "note": "Phoenix's main airport.",
  "lat": 33.43285,
  "lng": -112.00679,
  "mins": 40,
  "miles": 27.3
 }
];
