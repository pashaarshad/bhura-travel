export interface NzFlagshipPackage {
  slug: "north-island-7-days" | "south-island-10-days" | "best-of-nz-14-days";
  code: string;
  name: string;
  durationDays: number;
  nights: number;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  overview: string;
  privatePriceNzd: number;
  smallGroupPriceNzd: number;
  heroImage: string;
  routeSummary: string;
  dayByDay: { day: string; title: string; details: string }[];
  included: string[];
  notIncluded: string[];
  goodToKnow: string[];
  faqs: { q: string; a: string }[];
}

export interface NzRegionalPackage {
  id: string;
  island: "North Island" | "South Island" | "West Coast" | "Fiordland & South";
  title: string;
  days: number;
  nights: number;
  priceNzd: number;
  summary: string;
  popular?: boolean;
}

export interface NzMarketConfig {
  slug: "uk" | "india" | "australia" | "usa";
  country: string;
  currencyCode: "GBP" | "INR" | "AUD" | "USD";
  currencySymbol: string;
  nzdRate: number;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  bestWindow: string;
  flightTip: string;
  visaNote: string;
  visaUrl: string;
  visaLabel: string;
  supportHours: string;
  highlights: string[];
  recommendedSlugs: NzFlagshipPackage["slug"][];
}

export const WHATSAPP_NUMBER = "919521852198";
export const WHATSAPP_DISPLAY = "+91 95218 52198";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Bhuraro, I would like a quote for a New Zealand tour."
)}`;

export const NZ_FLAGSHIP_PACKAGES: NzFlagshipPackage[] = [
  {
    slug: "north-island-7-days",
    code: "Package A",
    name: "North Island Highlights",
    durationDays: 7,
    nights: 6,
    seoTitle: "7 Day North Island Tour | Private & Small Group | Bhuraro",
    seoDescription:
      "Seven days across the North Island: Waitomo caves, Rotorua culture, Taupo and Wellington. Hotels and door to door pickup included.",
    headline: "Seven days through the heart of the North Island, with hotels and pickup included.",
    overview:
      "Geothermal valleys, Maori cultural experiences, glowworm caves, and New Zealand's capital city—without the stress of driving or coordinating separate bookings. Starts and ends in Auckland.",
    privatePriceNzd: 5060,
    smallGroupPriceNzd: 4395,
    heroImage: "/assets/images/affiliate/Australia orNew Zealand.jpg",
    routeSummary: "Auckland · Waitomo · Rotorua · Taupo · Wellington",
    dayByDay: [
      {
        day: "Day 1",
        title: "Arrive Auckland",
        details: "Airport pickup and private transfer to your hotel. Optional city waterfront and skyline highlights.",
      },
      {
        day: "Day 2",
        title: "Auckland to Waitomo & Rotorua",
        details: "Morning pickup and scenic drive south to the Waitomo Glowworm Caves, continuing onward to geothermal Rotorua.",
      },
      {
        day: "Day 3",
        title: "Rotorua Culture & Geothermal Parks",
        details: "Explore Rotorua's geothermal valleys and Maori cultural heritage with an optional evening hangi feast.",
      },
      {
        day: "Day 4",
        title: "Rotorua to Lake Taupo via Huka Falls",
        details: "Visit thunderous Huka Falls and spend relaxed afternoon time beside Lake Taupo.",
      },
      {
        day: "Day 5",
        title: "Taupo to Wellington",
        details: "Full scenic journey south along the Central Plateau and Kapiti Coast into Wellington, with a free evening.",
      },
      {
        day: "Day 6",
        title: "Wellington Highlights & Return to Auckland",
        details: "Visit Te Papa museum, the Wellington Cable Car, and harbour waterfront before returning to Auckland by regional flight or overland transfer.",
      },
      {
        day: "Day 7",
        title: "Auckland Departure",
        details: "Door-to-door hotel pickup and timely transfer to Auckland Airport for your onward flight.",
      },
    ],
    included: [
      "6 nights hotel accommodation (twin-share; Budget, Mid-range, or Premium tier available)",
      "Private vehicle with dedicated driver/driver-guide, or small-group touring coach",
      "Daily door-to-door pickup from your accommodation and airport transfers",
      "Scheduled attraction entries confirmed on your final itinerary",
    ],
    notIncluded: [
      "International airfare to and from New Zealand",
      "Comprehensive travel insurance",
      "Meals and optional activities not specified in your confirmed quote",
      "Personal expenses",
    ],
    goodToKnow: [
      "Prices are per person (twin share) in NZD and vary with travel season and group size.",
      "Peak New Zealand summer runs December to February; shoulder months (March–May, September–November) offer milder crowds.",
      "Halal, vegetarian, vegan, and child-seat requests can be arranged—note your preferences in the quote form.",
    ],
    faqs: [
      {
        q: "Can I change the itinerary?",
        a: "Yes. Every private trip can be tailored around your flight arrival times, pace, hotel tier, and interests.",
      },
      {
        q: "Can I travel privately with just my family?",
        a: "Yes. Private touring is our core offering, with a dedicated vehicle and driver or driver-guide staying with your party throughout.",
      },
      {
        q: "When do I pay?",
        a: "Your deposit percentage and final balance due date are confirmed clearly in writing with your itinerary quote before any payment is taken.",
      },
    ],
  },
  {
    slug: "south-island-10-days",
    code: "Package B",
    name: "South Island Explorer",
    durationDays: 10,
    nights: 9,
    seoTitle: "10 Day South Island Tour | Queenstown & Milford Sound | Bhuraro",
    seoDescription:
      "Ten days in the South Island: Tekapo, Queenstown, Milford Sound and Fiordland. Private or small group, hotels and door to door pickup included.",
    headline: "Ten days of the South Island's biggest views, planned for you.",
    overview:
      "Alpine passes, glacial lakes, dark-sky reserves, and dramatic fjords from Christchurch to Queenstown and Fiordland. Private or small group, with hotels and daily door-to-door pickup included.",
    privatePriceNzd: 7370,
    smallGroupPriceNzd: 7255,
    heroImage: "/assets/images/generated/hiking.jpg",
    routeSummary: "Christchurch · Lake Tekapo · Mount Cook · Queenstown · Milford Sound · West Coast",
    dayByDay: [
      {
        day: "Day 1",
        title: "Arrive Christchurch",
        details: "Airport pickup and transfer to your central Christchurch accommodation.",
      },
      {
        day: "Day 2",
        title: "Christchurch to Lake Tekapo",
        details: "Cross the Canterbury Plains to turquoise Lake Tekapo with an optional evening stargazing experience.",
      },
      {
        day: "Day 3",
        title: "Tekapo to Aoraki / Mount Cook & Queenstown",
        details: "View New Zealand's highest peaks in the Mount Cook region before continuing through Lindis Pass to Queenstown.",
      },
      {
        day: "Day 4",
        title: "Queenstown & Lake Wakatipu",
        details: "Skyline Gondola panoramas and lakeside leisure, with optional adventure activities arranged on request.",
      },
      {
        day: "Day 5",
        title: "Milford Sound Day Excursion",
        details: "Travel through Fiordland National Park for a scenic Milford Sound fjord cruise, returning to Queenstown.",
      },
      {
        day: "Day 6",
        title: "Arrowtown & Gibbston Valley",
        details: "Explore historic gold-mining village Arrowtown and Central Otago's scenic valley, or enjoy a relaxed day in Queenstown.",
      },
      {
        day: "Day 7",
        title: "Queenstown to Wanaka & Franz Josef Glacier",
        details: "Journey past Lake Wanaka and Haast Pass toward West Coast glacier country.",
      },
      {
        day: "Day 8",
        title: "Glacier Region to Hokitika / Arthur's Pass",
        details: "Morning West Coast views before heading toward Hokitika and the alpine corridor.",
      },
      {
        day: "Day 9",
        title: "Scenic Return to Christchurch",
        details: "Cross the Southern Alps via Arthur's Pass (optional TranzAlpine rail leg available) back to Christchurch.",
      },
      {
        day: "Day 10",
        title: "Christchurch Departure",
        details: "Hotel pickup and airport transfer for your departure flight.",
      },
    ],
    included: [
      "9 nights hotel accommodation (twin-share; Budget, Mid-range, or Premium tier available)",
      "Private vehicle with dedicated driver/driver-guide, or small-group touring vehicle",
      "Daily door-to-door pickup and airport transfers",
      "Milford Sound fjord cruise (confirmed per departure)",
    ],
    notIncluded: [
      "International airfare",
      "Travel insurance",
      "Meals and optional adventure activities not listed in your final itinerary",
      "Personal spending",
    ],
    goodToKnow: [
      "The Milford Sound highway is an alpine road that can occasionally close in severe winter weather; alternate Fiordland or Lake Wakatipu experiences are coordinated if needed.",
      "This route can also be operated in reverse starting in Queenstown.",
      "Prices are per person (twin share) in NZD and vary with travel season and group size.",
    ],
    faqs: [
      {
        q: "Can I change the itinerary?",
        a: "Yes. Every private trip can be customized for extra nights in Queenstown, Wanaka, or Milford Sound.",
      },
      {
        q: "Can I travel privately with just my family?",
        a: "Yes. Private touring gives your group exclusive use of the vehicle and dedicated driver or driver-guide.",
      },
      {
        q: "When do I pay?",
        a: "Your deposit and balance schedule are confirmed clearly in writing when you accept your personalized quote.",
      },
    ],
  },
  {
    slug: "best-of-nz-14-days",
    code: "Package C",
    name: "Best of New Zealand",
    durationDays: 14,
    nights: 13,
    seoTitle: "14 Day Best of New Zealand Tour | Both Islands | Bhuraro",
    seoDescription:
      "Fourteen days across both islands: Auckland, Rotorua, Wellington, Queenstown and Milford Sound. Private or small group, hotels and pickup included.",
    headline: "Both islands in two weeks, with everything arranged.",
    overview:
      "Combine the North Island's geothermal wonders and Maori culture with the South Island's Southern Alps, glaciers, and fjords. One booking, one WhatsApp contact, daily door-to-door pickup.",
    privatePriceNzd: 9180,
    smallGroupPriceNzd: 7740,
    heroImage: "/assets/images/generated/travel_deals.jpg",
    routeSummary: "Auckland · Waitomo · Rotorua · Taupo · Wellington · Christchurch · Queenstown · Milford Sound",
    dayByDay: [
      {
        day: "Days 1–6",
        title: "North Island Highlights",
        details: "Auckland arrival pickup, Waitomo Glowworm Caves, Rotorua geothermal parks & cultural evening, Lake Taupo, Huka Falls, and Wellington.",
      },
      {
        day: "Day 7",
        title: "Cook Strait Crossing to South Island",
        details: "Morning in Wellington followed by an inter-island Cook Strait ferry or regional flight to the South Island.",
      },
      {
        day: "Days 8–9",
        title: "Marlborough / Kaikoura to Christchurch & Southern Alps",
        details: "Coastal scenery and journey south into Christchurch and the Canterbury alpine foothills.",
      },
      {
        day: "Days 10–12",
        title: "Queenstown, Milford Sound & Fiordland",
        details: "Explore Queenstown, Arrowtown, and Fiordland including a scenic Milford Sound cruise.",
      },
      {
        day: "Day 13",
        title: "Return via Lake Tekapo or Queenstown Extension",
        details: "Scenic alpine transfer back toward Christchurch via Lake Tekapo and Mount Cook views, or regional flight from Queenstown.",
      },
      {
        day: "Day 14",
        title: "Departure Transfer",
        details: "Hotel pickup and airport drop-off for your onward international flight.",
      },
    ],
    included: [
      "13 nights hotel accommodation (twin-share; Budget, Mid-range, or Premium tier)",
      "Private vehicle and driver/driver-guide, or small-group touring vehicle",
      "Inter-island Cook Strait ferry or domestic flight segment (confirmed in your quote)",
      "Daily door-to-door accommodation pickup and airport transfers",
    ],
    notIncluded: [
      "International flights",
      "Travel insurance",
      "Meals not specified in your confirmed itinerary",
      "Optional adventure activities and personal expenses",
    ],
    goodToKnow: [
      "Can be shortened or extended on request to match long-haul flight schedules from the UK, USA, or India.",
      "Domestic flight or ferry inclusion is itemized transparently in your quote.",
      "Dietary preferences (vegetarian, halal, vegan) and rest-day stops can be built in.",
    ],
    faqs: [
      {
        q: "Can I change the itinerary?",
        a: "Yes. Every 14-day route can be adapted for pace, additional rest nights, or specific regions.",
      },
      {
        q: "Can I travel privately with just my family?",
        a: "Yes. Private tours are tailored exclusively for your family or group.",
      },
      {
        q: "When do I pay?",
        a: "Deposit and balance payment dates are confirmed in writing on your personalized quote.",
      },
    ],
  },
];

export const NZ_REGIONAL_PACKAGES: NzRegionalPackage[] = [
  {
    id: "queenstown-milford-5d",
    island: "South Island",
    title: "Queenstown & Milford Sound",
    days: 5,
    nights: 4,
    priceNzd: 4400,
    summary: "Lake Wakatipu and alpine base featuring a Milford Sound fjord cruise and historic Arrowtown.",
    popular: true,
  },
  {
    id: "auckland-waitomo-rotorua-4d",
    island: "North Island",
    title: "Auckland, Waitomo & Rotorua",
    days: 4,
    nights: 3,
    priceNzd: 1980,
    summary: "Harbour city highlights, Waitomo glowworm caves, Maori cultural experience, and geothermal parks.",
    popular: true,
  },
  {
    id: "west-coast-glaciers-4d",
    island: "West Coast",
    title: "West Coast: Franz Josef, Fox & Hokitika",
    days: 4,
    nights: 3,
    priceNzd: 2200,
    summary: "Ancient glaciers, temperate rainforest, Hokitika Gorge, and Punakaiki Pancake Rocks via Arthur's Pass.",
    popular: true,
  },
  {
    id: "northland-bay-of-islands-3d",
    island: "North Island",
    title: "Northland & Bay of Islands",
    days: 3,
    nights: 2,
    priceNzd: 1520,
    summary: "Auckland north to the Bay of Islands, Hole in the Rock cruise, Waitangi Treaty Grounds, and kauri forests.",
  },
  {
    id: "taupo-tongariro-wellington-4d",
    island: "North Island",
    title: "Taupo, Tongariro & Wellington",
    days: 4,
    nights: 3,
    priceNzd: 2090,
    summary: "Lake Taupo, Huka Falls, volcanic alpine landscapes, and coastal arrival into Wellington.",
  },
  {
    id: "christchurch-tekapo-mt-cook-4d",
    island: "South Island",
    title: "Christchurch, Tekapo & Mount Cook",
    days: 4,
    nights: 3,
    priceNzd: 2200,
    summary: "Canterbury Plains, turquoise glacial lakes, Aoraki / Mount Cook valleys, and dark-sky stargazing.",
  },
  {
    id: "kaikoura-marlborough-3d",
    island: "South Island",
    title: "Kaikoura & Marlborough",
    days: 3,
    nights: 2,
    priceNzd: 1650,
    summary: "Marine wildlife coastal encounters in Kaikoura paired with Marlborough's scenic wine country.",
  },
  {
    id: "fiordland-doubtful-sound-3d",
    island: "Fiordland & South",
    title: "Fiordland, Doubtful Sound & Te Anau",
    days: 3,
    nights: 2,
    priceNzd: 1925,
    summary: "Remote wilderness cruising on Doubtful Sound and scenic lakeside stays in Te Anau.",
  },
  {
    id: "nelson-abel-tasman-4d",
    island: "South Island",
    title: "Nelson, Abel Tasman & Golden Bay",
    days: 4,
    nights: 3,
    priceNzd: 2420,
    summary: "Golden sand beaches, coastal national park boat and kayak excursions, and sunny Nelson bays.",
  },
  {
    id: "east-coast-napier-4d",
    island: "North Island",
    title: "East Coast: Napier, Hawke's Bay & Gisborne",
    days: 4,
    nights: 3,
    priceNzd: 1650,
    summary: "Art Deco heritage streets in Napier, Hawke's Bay vineyards, and East Cape Pacific coastline.",
  },
  {
    id: "stewart-island-southland-3d",
    island: "Fiordland & South",
    title: "Stewart Island & Southland",
    days: 3,
    nights: 2,
    priceNzd: 1150,
    summary: "Quiet native birdlife sanctuaries, coastal trails, and southern island tranquility.",
  },
];

export const NZ_MARKETS: Record<NzMarketConfig["slug"], NzMarketConfig> = {
  uk: {
    slug: "uk",
    country: "United Kingdom",
    currencyCode: "GBP",
    currencySymbol: "£",
    nzdRate: 0.47,
    seoTitle: "New Zealand Tours from the UK | Private & Small Group | Bhuraro",
    seoDescription:
      "New Zealand tours for UK travellers with hotels and door to door pickup. Plan around the long flight and time difference.",
    headline: "New Zealand Tours Tailored for UK Travellers",
    intro:
      "Flying from London, Manchester, or Edinburgh means crossing hemispheres. We build in a gentle arrival pace—including an optional rest day in Auckland or Christchurch—so you recover comfortably before touring.",
    bestWindow: "December to February offers warm New Zealand summer days during the UK winter, while March–April brings crisp autumn colours.",
    flightTip: "Add 1–2 recovery nights on arrival before starting long scenic drives.",
    visaNote: "UK passport holders generally require an NZeTA (New Zealand Electronic Travel Authority) before boarding.",
    visaUrl: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
    visaLabel: "Check official NZeTA guidance (immigration.govt.nz)",
    supportHours: "UK-friendly WhatsApp & email coordination (08:00–20:00 GMT / BST)",
    highlights: [
      "Indicative pricing shown in GBP alongside NZD",
      "Optional 'Rest Day on Arrival' built into your first 48 hours",
      "Private driver-guide options so you never drive jet-lagged on unfamiliar mountain roads",
    ],
    recommendedSlugs: ["best-of-nz-14-days", "south-island-10-days", "north-island-7-days"],
  },
  india: {
    slug: "india",
    country: "India",
    currencyCode: "INR",
    currencySymbol: "₹",
    nzdRate: 50.5,
    seoTitle: "New Zealand Tours from India | Vegetarian & Halal Options | Bhuraro",
    seoDescription:
      "New Zealand tour packages for Indian travellers: vegetarian and Indian meal options, family groups and door to door pickup.",
    headline: "New Zealand Private & Family Tours for Indian Travellers",
    intro:
      "Designed for multi-generation Indian families, couples, and honeymooners—with daily door-to-door pickup, comfortable private vans, and thoughtful planning around vegetarian, Jain-friendly, or halal dining.",
    bestWindow: "October to April is ideal for pleasant sightseeing; December–January is peak summer for family holidays.",
    flightTip: "Seamless connections via Singapore, Kuala Lumpur, or Sydney into Auckland or Christchurch.",
    visaNote: "Indian passport holders require a Visitor Visa before travelling to New Zealand. Apply well ahead of your departure dates.",
    visaUrl: "https://www.immigration.govt.nz/new-zealand-visas",
    visaLabel: "Official New Zealand Immigration Visitor Visa Portal",
    supportHours: "Dedicated WhatsApp-first support in IST (09:00–21:00 IST)",
    highlights: [
      "Indicative pricing shown in INR alongside NZD",
      "Vegetarian, halal, and Indian meal stops arranged along touring routes",
      "Direct WhatsApp planning for family & multi-generation groups before paying",
    ],
    recommendedSlugs: ["north-island-7-days", "best-of-nz-14-days", "south-island-10-days"],
  },
  australia: {
    slug: "australia",
    country: "Australia",
    currencyCode: "AUD",
    currencySymbol: "A$",
    nzdRate: 0.91,
    seoTitle: "New Zealand Tours from Australia | Short Breaks | Bhuraro",
    seoDescription:
      "Short New Zealand tour packages for Australian travellers. Private or small group, hotels and pickup included.",
    headline: "Short Breaks & Island Tours from Australia",
    intro:
      "Only a 3-to-4 hour hop across the Tasman from Sydney, Melbourne, or Brisbane—New Zealand is ideal for focused 3 to 7 day escapes, long weekends, and June–September alpine winter breaks.",
    bestWindow: "Year-round easy escape: June–September for Southern Alps snow & ski scenery; October–April for hiking and fjords.",
    flightTip: "Fly direct into Queenstown, Christchurch, Wellington, or Auckland to maximize every day.",
    visaNote: "Australian citizens generally do not need a visa or NZeTA to visit New Zealand; non-citizen residents in Australia should verify entry rules.",
    visaUrl: "https://www.immigration.govt.nz/new-zealand-visas",
    visaLabel: "Verify entry rules on immigration.govt.nz",
    supportHours: "AEST / NZST aligned WhatsApp & email coordination",
    highlights: [
      "Indicative pricing shown in AUD alongside NZD",
      "Focused 3 to 7 day itineraries for short breaks and long weekends",
      "Winter alpine & Queenstown snow-season routing from June to September",
    ],
    recommendedSlugs: ["north-island-7-days", "south-island-10-days", "best-of-nz-14-days"],
  },
  usa: {
    slug: "usa",
    country: "United States",
    currencyCode: "USD",
    currencySymbol: "$",
    nzdRate: 0.59,
    seoTitle: "New Zealand Tours from the USA | Private & Small Group | Bhuraro",
    seoDescription:
      "Private and small group New Zealand tours for US travellers. Full itinerary, hotels and door to door pickup included.",
    headline: "Private & Small Group New Zealand Tours from the USA",
    intro:
      "Direct overnight flights from Los Angeles, San Francisco, Houston, or Dallas put you in Auckland in one sleep—making 10 to 14 day two-island itineraries the ideal way to experience New Zealand.",
    bestWindow: "Remember seasons are reversed: US winter (Dec–Feb) is New Zealand summer; US summer (Jun–Aug) is crisp alpine winter.",
    flightTip: "Choose our 10-day South Island or 14-day Best of NZ itinerary to justify the transpacific flight.",
    visaNote: "US passport holders travelling under the visa waiver program require an approved NZeTA before travel.",
    visaUrl: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
    visaLabel: "Official NZeTA Information (immigration.govt.nz)",
    supportHours: "US Pacific / Eastern overlap support via WhatsApp & email",
    highlights: [
      "Indicative pricing shown in USD alongside NZD",
      "10-day and 14-day itineraries paced for transpacific arrivals",
      "Private driver-guides eliminating left-hand-drive stress on mountain roads",
    ],
    recommendedSlugs: ["best-of-nz-14-days", "south-island-10-days", "north-island-7-days"],
  },
};

export function getNzFlagshipBySlug(slug: string): NzFlagshipPackage | undefined {
  return NZ_FLAGSHIP_PACKAGES.find((p) => p.slug === slug);
}

export function formatMarketPrice(nzdAmount: number, market: NzMarketConfig): string {
  const converted = Math.round(nzdAmount * market.nzdRate);
  return `${market.currencySymbol}${converted.toLocaleString("en-US")} ${market.currencyCode}`;
}
