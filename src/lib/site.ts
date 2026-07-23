export const site = {
  name: "Lakeshore Lawn Care",
  shortName: "Lakeshore Lawn Care",
  facebookUrl: "#", // placeholder — swap for the real Facebook Page URL
  email: "info@lakeshorelawncaretn.com", // placeholder — confirm with client
  address: "Chattanooga, TN",
  mapsHref: "https://maps.google.com/?q=Chattanooga,+TN",
  hours: "Mon–Sat, 7 AM – 6 PM — message us anytime, we reply fast",
  tagline: "Chattanooga's reliable lawn care crew — mowing, cleanup & seasonal care done right.",
  serving: "Lawn mowing, cleanup & seasonal care for Chattanooga & Hamilton County",
  city: "Chattanooga",
  region: "Hamilton County", // broader service region, used in narrative copy
  license: "", // e.g. "Lic. #1043718" — leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Lawns Done Right · Every Time", // only shown in wordmark mode
  },

  // ── Header green strip ───────────────────────────────────────────────
  headerTag: "Chattanooga's reliable lawn care crew — mowing, cleanup & seasonal care",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "A local crew handling mowing, edging, mulching, fertilization, leaf removal and seasonal cleanup for homes and businesses across Chattanooga and Hamilton County — reliable, on schedule, done right.",
  footerVisitLine: "Free estimates — message us anytime",
  footerAreaSuffix: "and surrounding Hamilton County, Tennessee communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready for a lawn",
  ctaHeadingAccent: "you don't have to think about?",
  ctaSub:
    "Message us on Facebook with your address and what you need — we'll get back to you fast with a free estimate.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "leaf" as "droplets" | "paintroller" | "wrench" | "flame" | "leaf",
    greeting: "Hey there! 👋 Welcome to Lakeshore Lawn Care. What can we help you with?",
    quick: [
      { key: "estimate", label: "🌱 Free estimate" },
      { key: "schedule", label: "📅 Set up recurring service" },
      { key: "cleanup", label: "🍂 One-time cleanup" },
      { key: "visit", label: "📍 Service area & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      estimate: "Free estimate",
      schedule: "Recurring service",
      cleanup: "One-time cleanup",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's the property like and what do you need done?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Lakeshore Lawn Care | Lawn Mowing & Yard Care in Chattanooga, TN",
      description:
        "Lakeshore Lawn Care serves Chattanooga, TN with mowing, edging, mulching, fertilization, leaf removal and seasonal cleanup. Free estimates — message us on Facebook.",
      keywords: [
        "lawn care Chattanooga TN",
        "lawn mowing Chattanooga",
        "yard cleanup Hamilton County",
        "mulching service Chattanooga",
        "lawn fertilization Chattanooga TN",
        "leaf removal Chattanooga",
        "landscaping Red Bank TN",
        "lawn service East Ridge TN",
      ],
    },
    services: {
      title: "Services | Lakeshore Lawn Care — Chattanooga, TN",
      description:
        "Mowing, edging & trimming, mulching, fertilization, leaf removal and seasonal cleanup — Lakeshore Lawn Care serving Chattanooga and Hamilton County, TN.",
    },
    contact: {
      title: "Contact | Lakeshore Lawn Care — Chattanooga, TN",
      description:
        "Message Lakeshore Lawn Care on Facebook for a free estimate — mowing, cleanup and seasonal lawn care across Chattanooga and Hamilton County, TN.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Chattanooga,+TN", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Mowing & Edging",
  "Mulching",
  "Fertilization",
  "Leaf Removal",
  "Seasonal Cleanup",
  "Recurring Service Plan",
  "Something Else",
];
export const contactFormButtonLabel = "Request Free Estimate";

// Green icon strip directly under the hero
export const serviceStrip = [
  { label: "Weekly Mowing", icon: "wrench" },
  { label: "Edging & Trimming", icon: "droplets" },
  { label: "Mulching", icon: "gauge" },
  { label: "Seasonal Cleanup", icon: "showerhead" },
];

// "Tired of…" pain points
export const painPoints = [
  "A mowing crew that shows up whenever they feel like it",
  "Yards left half-trimmed with clippings everywhere",
  "No-shows during peak growing season",
  "Getting a different price every time they come",
  "Flower beds that never get mulched or weeded",
  "Leaves piling up until they kill the grass underneath",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Same Crew, Every Visit",
    desc: "You get to know us and we get to know your property — no rotating strangers showing up with your key.",
  },
  {
    icon: "handshake",
    title: "Upfront, Flat Pricing",
    desc: "One clear price for your property before we start. No surprise add-ons once the mower's already running.",
  },
  {
    icon: "store",
    title: "On Schedule, Every Week",
    desc: "Recurring service means your lawn gets cut on a real schedule — not whenever we get around to it.",
  },
  {
    icon: "warehouse",
    title: "Local & Family-Run",
    desc: "A Chattanooga crew, not a franchise call center. Message us and a real person gets back to you.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "A consistent crew that knows your property",
  "Upfront, flat pricing before any work begins",
  "Weekly, bi-weekly, or one-time visits — your call",
  "Cleanup after every visit, every time",
  "Residential and small commercial properties",
];

// Honest trust strip
export const trustBadges = [
  "Locally Owned",
  "Upfront Pricing",
  "Free Estimates",
  "Recurring & One-Time",
  "Residential & Commercial",
  "Reliable Scheduling",
];

// What We Do (image cards)
export const services = [
  {
    title: "Lawn Mowing",
    desc: "Weekly or bi-weekly mowing with a clean, even cut every time — schedule it once and stop thinking about it.",
    img: "/images/mowing.jpg",
  },
  {
    title: "Edging & Trimming",
    desc: "Crisp edges along walkways, driveways and beds, plus trimming around trees, fences and hedges.",
    img: "/images/trimming.jpg",
  },
  {
    title: "Mulching",
    desc: "Fresh mulch laid in flower beds and around trees to lock in moisture, block weeds, and finish the look.",
    img: "/images/mulching.jpg",
  },
  {
    title: "Fertilization",
    desc: "Seasonal fertilization programs that build a thicker, greener lawn and crowd out weeds over time.",
    img: "/images/fertilization.jpg",
  },
  {
    title: "Leaf Removal",
    desc: "Full-property leaf clearing and hauling so fall leaves don't smother your grass over the winter.",
    img: "/images/leafremoval.jpg",
  },
  {
    title: "Seasonal Cleanup",
    desc: "Spring and fall cleanups — beds cleared, lawn edged, and the yard reset for the season ahead.",
    img: "/images/cleanup.jpg",
  },
];

export const reasons = [
  {
    title: "Reliable Scheduling",
    desc: "We show up on the day we say we will — recurring visits you can actually plan your week around.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before we start. No surprise numbers once the crew is already on your lawn.",
  },
  {
    title: "Real Attention to Detail",
    desc: "Edges trimmed, clippings cleared, beds tidy — we treat every yard like it's the one we'll be judged on.",
  },
  {
    title: "Hometown, Not a Franchise",
    desc: "A local Chattanooga crew — straight answers and fair prices, every visit and every season.",
  },
];

export const steps = [
  {
    title: "Message Us",
    desc: "Send us your address and what you need on Facebook — mowing, cleanup, or a full seasonal plan.",
  },
  {
    title: "We Walk the Property",
    desc: "We take a look (in person or from photos) and put together a clear, flat-rate quote.",
  },
  {
    title: "Upfront Price, No Surprises",
    desc: "One number before any work starts — recurring plan or one-time job.",
  },
  {
    title: "The Crew Gets to Work",
    desc: "Mowing, edging, mulching or cleanup — done on schedule and cleaned up after.",
  },
  {
    title: "A Lawn You're Proud Of",
    desc: "Consistent care, season after season, without you having to lift a finger.",
  },
];

export const testimonials = [
  {
    name: "Megan T.",
    area: "Chattanooga, TN",
    text: "Switched to Lakeshore this spring and it's been the easiest lawn service I've ever had. Same crew every week, always on schedule, and my yard has never looked better.",
  },
  {
    name: "Brian K.",
    area: "Red Bank, TN",
    text: "They handled a huge fall cleanup for us — leaves everywhere — and had the whole yard clear in an afternoon. Fair price, no upsell, just good work.",
  },
  {
    name: "Angela P.",
    area: "East Ridge, TN",
    text: "Signed up for the fertilization program after years of a patchy lawn. Noticeable difference by mid-summer. They message back fast too, which I appreciate.",
  },
];

export const areas = [
  "Chattanooga",
  "Red Bank",
  "East Ridge",
  "Hixson",
  "Signal Mountain",
  "Lookout Mountain",
  "Soddy-Daisy",
  "Collegedale",
  "Ooltewah",
  "Lakesite",
  "Fort Oglethorpe",
  "Harrison",
  "Apison",
  "Ridgeside",
];

export const faqs = [
  {
    q: "What areas do you serve?",
    a: "We serve Chattanooga and all of Hamilton County, TN — including Red Bank, East Ridge, Hixson, Signal Mountain and surrounding communities. Message us your address and we'll confirm.",
  },
  {
    q: "Do you offer recurring service or just one-time jobs?",
    a: "Both. Most customers set up weekly or bi-weekly mowing, but we also handle one-time cleanups, mulching jobs and seasonal work with no contract required.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. You'll get a clear, flat-rate price before any mowing, mulching or cleanup begins — no surprise numbers once the crew is on-site.",
  },
  {
    q: "How do I get a free estimate?",
    a: "Message us on Facebook with your address and what you need — mowing, cleanup, mulching, or a full seasonal plan — and we'll get back to you fast with a quote.",
  },
  {
    q: "Do you handle leaf removal and fall cleanup?",
    a: "Yes — full-property leaf clearing and hauling, plus spring and fall seasonal cleanups to reset beds and lawn for the season ahead.",
  },
  {
    q: "Do you offer lawn fertilization programs?",
    a: "Yes. We run seasonal fertilization programs designed to build a thicker, greener lawn and crowd out weeds over time.",
  },
  {
    q: "Do you work with businesses, or just homeowners?",
    a: "Both. We handle residential yards as well as small commercial properties across Chattanooga and Hamilton County.",
  },
  {
    q: "How do I reach you if I don't use Facebook?",
    a: "Email us at info@lakeshorelawncaretn.com or use the contact form on this site — we check both regularly and get back to you fast.",
  },
];

export const gallery = [
  { img: "/images/mowing.jpg", title: "Weekly lawn mowing" },
  { img: "/images/trimming.jpg", title: "Edging & trimming" },
  { img: "/images/mulching.jpg", title: "Fresh mulch beds" },
  { img: "/images/fertilization.jpg", title: "Lawn fertilization" },
  { img: "/images/leafremoval.jpg", title: "Leaf removal" },
  { img: "/images/cleanup.jpg", title: "Seasonal cleanup" },
  { img: "/images/hardscape.jpg", title: "Yard & bed design" },
  { img: "/images/lawn.jpg", title: "Every lawn, done right" },
];
