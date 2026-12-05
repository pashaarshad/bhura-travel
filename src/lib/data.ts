import fs from "fs";
import path from "path";
import type {
  AffiliateLinkItem,
  Airport,
  BlogPost,
  NewsArticle,
  TravelArticle,
  Treatment,
  UserStory,
} from "./types";

export { SEEDED_HOSPITALS } from "./hospitals-data";

const DATA_DIR = path.join(process.cwd(), "data");

function readJsonFile<T>(filename: string, fallback: T): T {
  try {
    const fullPath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(fullPath)) return fallback;
    const raw = fs.readFileSync(fullPath, "utf8").replace(/^\uFEFF/, "");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function normalizePublicPath(imgPath?: string): string {
  if (!imgPath) return "/assets/images/generated/travel_deals.jpg";
  if (imgPath.startsWith("http://") || imgPath.startsWith("https://")) return imgPath;
  if (imgPath.startsWith("/")) return imgPath;
  return `/${imgPath}`;
}

export function getTreatments(): Treatment[] {
  return readJsonFile<Treatment[]>("treatments.json", []);
}

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return getTreatments().find((t) => t.slug === slug);
}

export function getNewsArticles(): NewsArticle[] {
  const list = readJsonFile<NewsArticle[]>("news.json", []);
  return list.map((item) => ({
    ...item,
    image_url: normalizePublicPath(item.image_url),
  }));
}

export function getAffiliateLinks(): {
  homepage: AffiliateLinkItem[];
  deals: AffiliateLinkItem[];
  destinations: AffiliateLinkItem[];
  styles: AffiliateLinkItem[];
} {
  return readJsonFile("affiliate_links.json", {
    homepage: [],
    deals: [],
    destinations: [],
    styles: [],
  });
}

export function getTourImagePath(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("australia")) return "/assets/images/affiliate/Australia orNew Zealand.jpg";
  if (lower.includes("last minute")) return "/assets/images/affiliate/Last Minute.webp";
  const candidateJpg = path.join(process.cwd(), "public/assets/images/affiliate", `${name}.jpg`);
  if (fs.existsSync(candidateJpg)) return `/assets/images/affiliate/${encodeURIComponent(name)}.jpg`;
  return "/assets/images/affiliate/Europe.jpg";
}

export function getUserStories(): UserStory[] {
  const stories = readJsonFile<UserStory[]>("user_stories.json", []);
  return [...stories].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

let cachedAirports: Airport[] | null = null;
export function getAllAirports(): Airport[] {
  if (cachedAirports) return cachedAirports;
  const raw = readJsonFile<{ airports?: Airport[] } | Airport[]>("airports.json", []);
  cachedAirports = Array.isArray(raw) ? raw : raw.airports || [];
  return cachedAirports;
}

export function getSeededBlogPosts(): BlogPost[] {
  const fromJson = readJsonFile<BlogPost[]>("blog_posts.json", []);
  if (fromJson.length > 0) return fromJson;

  return [
    {
      slug: "how-to-find-cheapest-international-flights-2026",
      title: "How to Find the Cheapest International Flights in 2026: Global Routing Hacks",
      type: "guide",
      destination: "Global",
      author: "Bhuraro Editorial",
      read_time: "6 min read",
      excerpt:
        "Learn how multi-hub routing, flexible shoulder-season calendars, and zero-markup metasearch save travellers up to 42% on long-haul airfare.",
      content:
        "Airfare pricing fluctuates dynamically across hundreds of global carriers and OTAs. The smartest international travellers never check just one airline site. By pairing a global metasearch router like Bhuraro with positioning hubs—such as flying via Istanbul, Doha, Singapore, or Reykjavik—you can routinely cut transatlantic and transpacific fares by 30% to 45%. Always compare round-trip versus open-jaw tickets, enable fare alerts 8 to 10 weeks before departure, and check low-price monthly calendars before locking in hotel nights.",
      image: "/assets/images/generated/travel_deals.jpg",
      published_at: "2026-11-18",
      keywords: ["cheap flights", "flight comparison", "global travel deals", "booking hacks"],
    },
    {
      slug: "ultimate-bali-7-day-itinerary-flights-villas",
      title: "7 Days in Bali: Luxury Villas, Secret Waterfalls & Smart Flight Routes",
      type: "guide",
      destination: "Bali, Indonesia",
      author: "Maya Lin",
      read_time: "8 min read",
      excerpt:
        "From Uluwatu cliffside sunsets to Ubud's emerald rice terraces—here is the complete global traveller blueprint for Bali without tourist traps.",
      content:
        "Flying into Ngurah Rai International Airport (DPS) is easiest via Singapore, Kuala Lumpur, or Dubai. Split your stay between three nights in Ubud for jungle wellness and four nights in Uluwatu or Canggu for surf and oceanfront dining. Pre-booking an airport transfer saves you from arrival-hall haggling, while renting a private driver for full-day temple circuits costs less than $45 per day.",
      image: "/assets/images/generated/asia_temple.jpg",
      published_at: "2026-10-29",
      keywords: ["Bali itinerary", "holiday packages", "adventure tours", "luxury villas"],
    },
    {
      slug: "europe-rail-vs-budget-flights-guide",
      title: "Europe on a Budget: High-Speed Rail vs. Short-Haul Flights Compared",
      type: "article",
      destination: "Europe",
      author: "Lucas Meyer",
      read_time: "5 min read",
      excerpt:
        "Paris to Amsterdam, Rome to Florence, or London to Madrid—when does the train beat flying once you factor in airport transfers?",
      content:
        "Once you add city-to-airport transfer time, baggage fees, and 2-hour security buffers, any European route under 4 hours by high-speed rail (Eurostar, TGV, Frecciarossa) beats short-haul flying on both comfort and total door-to-door cost. Save airfare for longer jumps like London to Athens or Madrid to Prague.",
      image: "/assets/images/generated/europe_landmark.jpg",
      published_at: "2026-10-12",
      keywords: ["Europe travel", "trains and buses", "budget travel tips", "European rail"],
    },
    {
      slug: "medical-tourism-cost-comparison-guide-2026",
      title: "Global Medical Tourism 2026: How Patients Save 60–80% Safely Abroad",
      type: "guide",
      destination: "Global Medical Hubs",
      author: "Dr. Arjun Kapoor & Bhuraro Health Desk",
      read_time: "7 min read",
      excerpt:
        "Comparing JCI and NABH accredited clinics across India, Turkey, and Thailand for dental implants, hair restoration, and fertility care.",
      content:
        "Rising healthcare wait times and out-of-pocket costs in the US, UK, Canada, and Australia have made accredited cross-border care mainstream. The key to safe medical travel is verifying JCI or NABH accreditation, securing a written treatment plan and recovery timeline before booking flights, and bundling flexible airfare with nearby recovery hotels.",
      image: "/assets/images/generated/luxury_hotel.jpg",
      published_at: "2026-09-24",
      keywords: ["medical tourism", "dental implants abroad", "hair transplant cost", "JCI hospitals"],
    },
    {
      slug: "tokyo-kyoto-first-timers-rail-hotels",
      title: "First Time in Japan: Tokyo to Kyoto Shinkansen, Hotels & eSIM Guide",
      type: "guide",
      destination: "Japan",
      author: "Kenji Sato",
      read_time: "6 min read",
      excerpt:
        "Everything global visitors need to navigate Haneda arrivals, pocket eSIM data, boutique ryokans, and bullet train bookings seamlessly.",
      content:
        "Japan rewards preparation. Land at Tokyo Haneda (HND) for a 20-minute monorail hop into central Tokyo, activate an international eSIM before takeoff so you can use Suica IC transit cards on your phone, and reserve Shinkansen seats on the right side (Mount Fuji view) heading toward Kyoto.",
      image: "/assets/images/affiliate/South Korea.jpg",
      published_at: "2026-09-04",
      keywords: ["Japan travel guide", "Tokyo hotels", "solo travel tips", "eSIM"],
    },
    {
      slug: "airport-transfer-scams-how-to-prebook-safely",
      title: "Stop Overpaying at Arrivals: How Fixed-Price Airport Transfers Work Globally",
      type: "article",
      destination: "Worldwide",
      author: "Bhuraro Mobility Team",
      read_time: "4 min read",
      excerpt:
        "Avoid surge pricing and unmetered airport taxis after long-haul flights by comparing vetted drivers with flight-tracking pickup.",
      content:
        "After a 12-hour overnight flight, negotiating with unlicensed terminal touts is the last thing you need. Pre-booking via global transfer aggregators like Kiwitaxi or GetTransfer locks in a fixed fare, includes 60 minutes of complimentary flight-delay waiting time, and connects you with a vetted driver holding a name sign.",
      image: "/assets/images/generated/resort_pool.jpg",
      published_at: "2026-08-19",
      keywords: ["airport transfers", "car hire", "fixed price taxi", "travel safety"],
    },
  ];
}

export function getSeededArticles(): TravelArticle[] {
  const fromJson = readJsonFile<TravelArticle[]>("articles.json", []);
  if (fromJson.length > 0) return fromJson;

  return [
    {
      slug: "best-time-to-book-international-flights",
      title: "Best Time to Book International Flights: Data-Backed Sweet Spots",
      category: "Flight Hacks",
      author: "Bhuraro Aviation Analysts",
      read_time: "5 min read",
      excerpt:
        "Discover the optimal booking windows for North America, Europe, Asia-Pacific, and Middle East routes—and why Tuesday isn't the only secret.",
      content: [
        "Across global routes, the lowest average international economy fares typically appear 8 to 14 weeks prior to departure during shoulder seasons (April–May and September–November).",
        "Rather than relying on a single day-of-week myth, set flexible +/- 3 day departure checks and compare nearby hub airports (for example EWR vs. JFK, or LGW vs. LHR).",
        "Using Bhuraro's global flight comparison routes you directly to verified OTAs and airline partners without adding agency surcharges.",
      ],
      image: "/assets/images/news/airplane_sunset_1783521929952.png",
      published_at: "2026-11-10",
      keywords: ["cheap flights", "when to book flights", "international travel"],
      faqs: [
        {
          q: "How many weeks ahead should I book long-haul international flights?",
          a: "For most intercontinental routes, booking 8 to 14 weeks ahead yields the strongest balance of seat availability and low fare classes.",
        },
        {
          q: "Are metasearch flight routers cheaper than airlines?",
          a: "Metasearch routers compare airlines and accredited OTAs side by side so you can pick the lowest transparent fare without markup.",
        },
      ],
    },
    {
      slug: "travel-insurance-checklist-global-trips",
      title: "Do You Need Travel Insurance in 2026? Coverage Checklist for Every Continent",
      category: "Insurance & Safety",
      author: "Sarah Jenkins",
      read_time: "6 min read",
      excerpt:
        "From medical evacuation limits to flight delay compensation and adventure sports riders—here is what to inspect before buying a policy.",
      content: [
        "Emergency medical treatment abroad can easily exceed $50,000 in North America or Western Europe, and standard domestic health insurance rarely travels with you.",
        "Always check four pillars: at least $100,000+ emergency medical cover, trip cancellation/interruption, baggage loss protection, and adventure activity riders if you plan to scuba dive, trek, or ski.",
        "If your flight was delayed or cancelled in the EU, UK, or eligible jurisdictions, you can also check EU261 compensation eligibility via Bhuraro's All Services hub.",
      ],
      image: "/assets/images/news/modern_airport_1783521949475.png",
      published_at: "2026-10-21",
      keywords: ["travel insurance", "flight delay compensation", "medical cover abroad"],
      faqs: [
        {
          q: "Does travel insurance cover adventure activities like trekking or diving?",
          a: "Standard policies may exclude high-altitude trekking or scuba diving; specialized insurers like World Nomads cover 200+ adventure activities.",
        },
        {
          q: "Can I claim compensation for a delayed flight even without travel insurance?",
          a: "Yes. Under passenger rights regulations such as EU261 and UK261, eligible delayed or cancelled flights can qualify for up to €600 via Compensair.",
        },
      ],
    },
    {
      slug: "how-to-plan-multi-country-world-trip",
      title: "How to Plan a Multi-Country World Itinerary Without Burning Out",
      category: "Trip Planning",
      author: "Elena Rostova",
      read_time: "7 min read",
      excerpt:
        "Learn the 3-night minimum rule, open-jaw flight routing, and how to balance big cities with coastal recovery stops.",
      content: [
        "The most common mistake on multi-country trips is cramming six cities into ten days. Follow the 3-night rule so transit days don't swallow half your trip.",
        "Use open-jaw routing—flying into London and out of Rome, for example—instead of backtracking to your arrival airport just to catch a flight home.",
        "Build your Bucket List on Bhuraro to organize destinations, preferred dates, and group travel preferences in one place.",
      ],
      image: "/assets/images/generated/hiking.jpg",
      published_at: "2026-09-15",
      keywords: ["itinerary planner", "multi city flights", "backpacking guide"],
      faqs: [
        {
          q: "What is an open-jaw flight ticket?",
          a: "An open-jaw ticket lets you fly into one city (e.g. Paris) and return home from a different city (e.g. Rome), saving backtracking time and money.",
        },
      ],
    },
  ];
}
