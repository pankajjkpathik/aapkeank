import { analyzeMarriage, type MarriageAnalysis, kuaGroup, NUMBER_ELEMENT } from "./marriageNumerology";
import { FRIENDSHIP_CHART } from "./mobileNumerology";

// ─── Dimension Scoring Logic ────────────────────────────────────────────────
// Maps number relationships to 6 dimensions of life
// Emotional, Mental, Physical/Passion, Financial, Communication, Spiritual

export interface MarriageDimensions {
  emotional: number;
  mental: number;
  physical: number;
  financial: number;
  communication: number;
  spiritual: number;
}

export function calculateDimensions(analysis: MarriageAnalysis): MarriageDimensions {
  const { personA, personB, moolankRelation, bhagyankRelation, elementRelation, kuaMatch, gridOverlap } = analysis;
  
  // Base scores derived from existing relationship flags
  const relMultiplier = moolankRelation === 'friendly' ? 1.2 : moolankRelation === 'enemy' ? 0.6 : 0.9;
  const destinyMultiplier = bhagyankRelation === 'friendly' ? 1.2 : bhagyankRelation === 'enemy' ? 0.7 : 1.0;
  
  // 1. Emotional (Driven by Moolank Relationship + Element + Moon/Venus influence)
  let emotional = 50;
  if (moolankRelation === 'friendly') emotional += 20;
  if (elementRelation === 'supportive') emotional += 15;
  if (personA.digits.includes(2) && personB.digits.includes(2)) emotional += 10;
  if (personA.digits.includes(6) && personB.digits.includes(6)) emotional += 5;
  
  // 2. Mental (Driven by Moolank + Kua + Mercury/Jupiter influence)
  let mental = 50;
  if (kuaMatch) mental += 15;
  if (personA.moolank === personB.moolank) mental += 10;
  if (personA.digits.includes(3) && personB.digits.includes(3)) mental += 10;
  if (personA.digits.includes(5) && personB.digits.includes(5)) mental += 10;

  // 3. Physical/Passion (Driven by Mars/Venus + Element + Grid Overlap)
  let physical = 50;
  if (elementRelation === 'supportive') physical += 15;
  if (personA.digits.includes(9) && personB.digits.includes(9)) physical += 15;
  if (personA.digits.includes(6) || personB.digits.includes(6)) physical += 10;
  if (gridOverlap.shared.includes(9)) physical += 5;

  // 4. Financial (Driven by Destiny + Saturn/Earth + Practical Plane)
  let financial = 50;
  if (bhagyankRelation === 'friendly') financial += 20;
  if (NUMBER_ELEMENT[personA.bhagyank] === 'Earth' && NUMBER_ELEMENT[personB.bhagyank] === 'Earth') financial += 15;
  if (personA.digits.includes(8) && personB.digits.includes(8)) financial += 10;
  if (gridOverlap.shared.includes(8) || gridOverlap.shared.includes(4)) financial += 5;

  // 5. Communication (Driven by Mercury/Air + Grid Shared Numbers)
  let communication = 50;
  if (personA.digits.includes(5) && personB.digits.includes(5)) communication += 20;
  if (gridOverlap.shared.length >= 4) communication += 15;
  if (NUMBER_ELEMENT[personA.moolank] === 'Air' || NUMBER_ELEMENT[personB.moolank] === 'Air') communication += 10;

  // 6. Spiritual (Driven by Ketu/Kua + Kua Match)
  let spiritual = 50;
  if (kuaMatch) spiritual += 20;
  if (personA.digits.includes(7) && personB.digits.includes(7)) spiritual += 20;
  if (personA.kua === personB.kua) spiritual += 10;

  // Apply multipliers and cap at 100
  const clamp = (val: number) => Math.min(100, Math.max(10, Math.round(val)));
  
  return {
    emotional: clamp(emotional * relMultiplier),
    mental: clamp(mental * relMultiplier),
    physical: clamp(physical * relMultiplier),
    financial: clamp(financial * destinyMultiplier),
    communication: clamp(communication * relMultiplier),
    spiritual: clamp(spiritual * destinyMultiplier),
  };
}

// ─── Remedy Logic ──────────────────────────────────────────────────────────
export interface MarriageRemedy {
  planet: string;
  strengthens: string;
  rudraksha: string;
  gemstone: string;
  mantra: string;
  practice: string;
  itemUrl: string;
}

export const MARRIAGE_REMEDIES: Record<number, MarriageRemedy> = {
  1: {
    planet: "Sun",
    strengthens: "Leadership & Respect",
    rudraksha: "1 or 12 Mukhi",
    gemstone: "Ruby",
    mantra: "Om Suryaya Namah",
    practice: "Offer water to Sun at sunrise",
    itemUrl: "/shop/sun-remedy"
  },
  2: {
    planet: "Moon",
    strengthens: "Emotional Bond",
    rudraksha: "2 Mukhi",
    gemstone: "Pearl",
    mantra: "Om Chandraya Namah",
    practice: "Give gratitude to mother daily",
    itemUrl: "/shop/moon-remedy"
  },
  3: {
    planet: "Jupiter",
    strengthens: "Wisdom & Respect",
    rudraksha: "3 or 5 Mukhi",
    gemstone: "Yellow Sapphire",
    mantra: "Om Brihaspataye Namah",
    practice: "Respect elders and teachers",
    itemUrl: "/shop/jupiter-remedy"
  },
  4: {
    planet: "Rahu",
    strengthens: "Stability & Order",
    rudraksha: "8 Mukhi",
    gemstone: "Hessonite",
    mantra: "Om Rahave Namah",
    practice: "Feed birds daily",
    itemUrl: "/shop/rahu-remedy"
  },
  5: {
    planet: "Mercury",
    strengthens: "Communication",
    rudraksha: "4 Mukhi",
    gemstone: "Emerald",
    mantra: "Om Budhaya Namah",
    practice: "Spend time in nature/greenery",
    itemUrl: "/shop/mercury-remedy"
  },
  6: {
    planet: "Venus",
    strengthens: "Love & Harmony",
    rudraksha: "6 or 13 Mukhi",
    gemstone: "Diamond or Opal",
    mantra: "Om Shukraya Namah",
    practice: "Wear white or light pink on Fridays",
    itemUrl: "/shop/venus-remedy"
  },
  7: {
    planet: "Ketu",
    strengthens: "Spirituality & Intuition",
    rudraksha: "9 Mukhi",
    gemstone: "Cat's Eye",
    mantra: "Om Ketave Namah",
    practice: "Meditation and introspection",
    itemUrl: "/shop/ketu-remedy"
  },
  8: {
    planet: "Saturn",
    strengthens: "Patience & Discipline",
    rudraksha: "7 or 14 Mukhi",
    gemstone: "Blue Sapphire (with caution)",
    mantra: "Om Shanaischaraya Namah",
    practice: "Help the underprivileged",
    itemUrl: "/shop/saturn-remedy"
  },
  9: {
    planet: "Mars",
    strengthens: "Cooling Conflict",
    rudraksha: "3 Mukhi",
    gemstone: "Red Coral",
    mantra: "Om Mangalaya Namah",
    practice: "Hanuman Chalisa recitation",
    itemUrl: "/shop/mars-remedy"
  }
};

export const DIMENSION_LABELS: Record<keyof MarriageDimensions, string> = {
  emotional: "Emotional",
  mental: "Mental",
  physical: "Physical/Passion",
  financial: "Financial",
  communication: "Communication",
  spiritual: "Spiritual"
};

export function getDimensionNarrative(dim: keyof MarriageDimensions, score: number): string {
  if (score >= 80) return "Exceptional alignment and natural flow of energy in this area.";
  if (score >= 60) return "Healthy and supportive interaction with minor adjustments needed.";
  if (score >= 40) return "Moderate connection; requires conscious awareness and effort.";
  return "Challenging area; needs focused remedies and better understanding.";
}
