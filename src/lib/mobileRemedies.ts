// ─── Remedies & Commercial Config (owner-editable) ──────────────────────────
// NOTE: This file contains NO numerology calculation logic. It is a pure
// presentation/config lookup used by the Mobile Compatibility report.

export interface Remedy {
  planet: string;
  rudraksha: string;
  gem: string;
  mantra: string;
  colour: string;
  /** Product page for the recommended Rudraksha — edit freely. */
  productUrl: string;
}

/** Owner-editable: change the shop URLs to the exact product pages. */
export const REMEDY_CONFIG: Record<number, Remedy> = {
  1: { planet: "Sun", rudraksha: "1 or 12 Mukhi", gem: "Ruby", mantra: "Om Suryaya Namah", colour: "Orange / Gold", productUrl: "https://ankdarppan.com/shop?product=1-mukhi-rudraksha" },
  2: { planet: "Moon", rudraksha: "2 Mukhi", gem: "Pearl", mantra: "Om Chandraya Namah", colour: "White / Silver", productUrl: "https://ankdarppan.com/shop?product=2-mukhi-rudraksha" },
  3: { planet: "Jupiter", rudraksha: "3 or 5 Mukhi", gem: "Yellow Sapphire", mantra: "Om Brihaspataye Namah", colour: "Yellow", productUrl: "https://ankdarppan.com/shop?product=5-mukhi-rudraksha" },
  4: { planet: "Rahu", rudraksha: "8 Mukhi", gem: "Hessonite (Gomed)", mantra: "Om Rahave Namah", colour: "Grey / Smoke", productUrl: "https://ankdarppan.com/shop?product=8-mukhi-rudraksha" },
  5: { planet: "Mercury", rudraksha: "4 Mukhi", gem: "Emerald", mantra: "Om Budhaya Namah", colour: "Green", productUrl: "https://ankdarppan.com/shop?product=4-mukhi-rudraksha" },
  6: { planet: "Venus", rudraksha: "6 or 13 Mukhi", gem: "Diamond / Opal", mantra: "Om Shukraya Namah", colour: "White / Pink", productUrl: "https://ankdarppan.com/shop?product=6-mukhi-rudraksha" },
  7: { planet: "Ketu", rudraksha: "9 Mukhi", gem: "Cat's Eye", mantra: "Om Ketave Namah", colour: "Multi / Grey", productUrl: "https://ankdarppan.com/shop?product=9-mukhi-rudraksha" },
  8: { planet: "Saturn", rudraksha: "7 or 14 Mukhi", gem: "Blue Sapphire", mantra: "Om Shanaischaraya Namah", colour: "Blue / Black", productUrl: "https://ankdarppan.com/shop?product=7-mukhi-rudraksha" },
  9: { planet: "Mars", rudraksha: "3 Mukhi", gem: "Red Coral", mantra: "Om Mangalaya Namah", colour: "Red", productUrl: "https://ankdarppan.com/shop?product=3-mukhi-rudraksha" },
};

export const REMEDY_NOTE =
  "Remedies work best when energised and worn as guided — reply on WhatsApp for a personalised recommendation.";

/** Owner-editable contact / cross-sell links. */
export const BRAND_LINKS = {
  whatsapp: "https://wa.me/919317365025",
  whatsappDisplay: "wa.me/919317365025",
  instagram: "https://instagram.com/ankdarppan",
  instagramHandle: "@ankdarppan",
  website: "https://ankdarppan.com",
  shop: "https://ankdarppan.com/shop",
  booking: "https://wa.me/919317365025?text=I%20want%20a%20lucky%20mobile%20number%20suggestion",
};

export const CROSS_SELL = [
  {
    title: "Loshu Grid Report",
    desc: "Your complete 33-section numerology blueprint — planes, dashas, career, health and remedies.",
    price: "₹941",
    was: "₹2,100",
    url: "https://ankdarppan.com/shop?product=loshu-grid-report",
    cta: "Order Now",
  },
  {
    title: "Marriage Compatibility Report",
    desc: "Deep partner-matching across Moolank, Bhagyank, elements and Kua groups.",
    price: "₹941",
    was: "",
    url: "https://ankdarppan.com/shop?product=marriage-compatibility",
    cta: "Order Now",
  },
];

export const LUCKY_NUMBER_OFFER = {
  title: "Lucky Mobile Number Suggestion",
  desc: "We hand-pick a mobile number tuned to your Moolank & Bhagyank, and guide you through the switch.",
  price: "On Request",
  url: BRAND_LINKS.booking,
  cta: "Book on WhatsApp",
};

export const TESTIMONIALS = [
  { quote: "The Loshu Grid Report was an eye-opener… highly recommend!", author: "Anamika Sharma", city: "Solan" },
  { quote: "Actionable insights that helped my career decisions.", author: "Kusum Sharma", city: "Panchkula" },
  { quote: "Predictions are always spot on.", author: "Amit Goel", city: "Ghaziabad" },
];

export const REFERRAL_TEXT =
  "Share Ank Darppan with a friend — you both get ₹200 off your next reading. Send them to ankdarppan.com.";
