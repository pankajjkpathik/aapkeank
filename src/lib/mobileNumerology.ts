// ─── Mobile Numerology Engine ──────────────────────────────────────────────────
// Based on Conceptual / Vedic Mobile Numerology principles

import { reduce, extractDigits, buildGrid, calcMoolank, calcBhagyank, type LoShuGrid } from "./numerology";
import { readPair, analyzeLast4, type Last4Analysis, type PairReading } from "./last4Analyzer";

// ─── Number Friendship Chart (Mobile Numerology Notes — Compatibility Table) ──
// * marked relations in the notes are temporarily good but permanently enemy,
//   so they are treated as enemy for long-term mobile-number selection.
export const FRIENDSHIP_CHART: Record<number, { friendly: number[]; enemy: number[]; neutral: number[] }> = {
  1: { friendly: [1, 2, 3, 5, 6, 9], enemy: [8], neutral: [4, 7] },
  2: { friendly: [1, 2, 3, 5], enemy: [4, 8, 9], neutral: [6, 7] },
  3: { friendly: [1, 2, 3, 5], enemy: [6], neutral: [4, 7, 8, 9] },
  4: { friendly: [1, 5, 6, 7], enemy: [2, 4, 8, 9], neutral: [3] },
  5: { friendly: [1, 2, 3, 5, 6], enemy: [], neutral: [4, 7, 8, 9] },
  6: { friendly: [1, 5, 6, 7], enemy: [3], neutral: [2, 4, 8, 9] },
  7: { friendly: [1, 3, 4, 5, 6], enemy: [], neutral: [2, 7, 8, 9] },
  8: { friendly: [3, 5, 6, 7], enemy: [1, 2, 4, 8], neutral: [9] },
  9: { friendly: [1, 3, 5], enemy: [2, 4], neutral: [6, 7, 8, 9] },
};

export const PLANET_ROLE: Record<number, { planet: string; role: string }> = {
  1: { planet: "Sun", role: "King" },
  2: { planet: "Moon", role: "Queen" },
  3: { planet: "Jupiter", role: "Teacher" },
  4: { planet: "Rahu", role: "Mysterious" },
  5: { planet: "Mercury", role: "Prince" },
  6: { planet: "Venus", role: "Teacher" },
  7: { planet: "Ketu", role: "Saint" },
  8: { planet: "Saturn", role: "Judge" },
  9: { planet: "Mars", role: "Commander" },
};


// ─── Number Attributes (Conceptual Numerology) ──────────────────────────────
export const NUMBER_ATTRIBUTES: Record<number, { keywords: string[]; areas: string[] }> = {
  1: {
    keywords: ["Leadership", "Authority", "Status", "Confidence"],
    areas: ["Name & fame", "Government job", "Health & immunity", "Higher position", "IAS/IPS", "Courage"],
  },
  2: {
    keywords: ["Emotion", "Intuition", "Partnership", "Diplomacy"],
    areas: ["Partnerships", "Emotional balance", "Artistic work", "Counselling", "Nurturing"],
  },
  3: {
    keywords: ["Knowledge", "Mentorship", "Wisdom", "Teaching"],
    areas: ["Teaching", "Mentorship", "Professors", "Consultants", "Spiritual growth"],
  },
  4: {
    keywords: ["Stability", "Hard work", "Routine", "Discipline"],
    areas: ["Real estate", "Construction", "Engineering", "Technology", "Systematic work"],
  },
  5: {
    keywords: ["Balance", "Business", "Communication", "Money"],
    areas: ["Overall balance", "Business", "Communication", "Consultation", "Finance"],
  },
  6: {
    keywords: ["Luxury", "Glamour", "Love", "Romance"],
    areas: ["Luxury & glamour", "Love & romance", "Relationships", "Marriage", "Travel", "Brand conscious"],
  },
  7: {
    keywords: ["Spirituality", "Mysticism", "Research", "Healing"],
    areas: ["Spiritual growth", "Research", "Healing", "Occult sciences", "Deep thinking"],
  },
  8: {
    keywords: ["Power", "Karma", "Ambition", "Justice"],
    areas: ["Legal matters", "Karma", "Power", "Large organisations", "Politics"],
  },
  9: {
    keywords: ["Energy", "Courage", "Humanitarian", "Action"],
    areas: ["Military/police", "Sports", "Surgery", "Humanitarian work", "Leadership"],
  },
};

// ─── Beneficial / Neutral / Malefic base numbers ────────────────────────────
export const BENEFICIAL_TOTALS = [1, 3, 5, 6];
export const NEUTRAL_TOTALS = [2, 9];
export const MALEFIC_TOTALS = [4, 7, 8];

// ─── Mobile Digit-Pair Combination Readings ─────────────────────────────────
export const COMBO_READINGS: Record<string, string[]> = {
  "12": ["Attractive/photogenic face", "Good at saving money", "Life partner will be helpful"],
  "21": ["Spend more than they earn", "Generally have an attractive face", "Impulsive spending habits"],
  "13": ["Good advisor/counsellor", "Popular in friend circle", "Very professional & known for knowledge", "Will stay with father", "Good name & fame"],
  "31": ["Good advisor/counsellor", "Popular in friend circle", "Very professional & known for knowledge", "Will stay with father", "Good name & fame"],
  "14": ["Loan liability", "Legal notice possible", "Health issues", "Will have to work extra hard"],
  "41": ["Loan liability", "Legal notice possible", "Health issues", "Will have to work extra hard"],
  "15": ["Father's popularity increases", "They make their father famous", "Will get money without hard work", "Benefits from government"],
  "51": ["Father's popularity increases", "They make their father famous", "Will get money without hard work", "Benefits from government"],
  "16": ["Spouse health issues", "Married life disputes", "Less income during this number period", "Skin problems / UTI problems"],
  "61": ["Spouse health issues", "Married life disputes", "Less income during this number period", "Skin problems / UTI problems"],
  "17": ["Money-related work never stops", "Someone close in government job", "May work in MNC with extreme support", "Chances of 2 marriages", "Early job & early marriage"],
  "71": ["Money-related work never stops", "Someone close in government job", "May work in MNC with extreme support", "Chances of 2 marriages", "Early job & early marriage"],
  "18": ["Spouse health issues", "Issues related to government", "Needs to change job frequently", "Understanding issues between father and son", "Court cases / legal issues", "Disturbance in family"],
  "81": ["Spouse health issues", "Issues related to government", "Needs to change job frequently", "Understanding issues between father and son", "Court cases / legal issues", "Disturbance in family"],
  "19": ["You own what you want", "Always on a high place", "Possessive nature", "Professional person", "Independent work", "Good leader"],
  "91": ["You own what you want", "Always on a high place", "Possessive nature", "Professional person", "Independent work", "Good leader"],
  "23": ["Many enemies, but none can harm", "Can become egoistic", "Deprived of child's happiness"],
  "32": ["Many enemies, but none can harm", "Can become egoistic", "Deprived of child's happiness"],
  "24": ["Has patience to achieve goals", "Always making new plans", "Negative/destructive thinking tendency"],
  "42": ["Has patience to achieve goals", "Always making new plans", "Negative/destructive thinking tendency"],
  "25": ["Can work in medical line / healing", "Success through air travel", "Avoid finance-related stuff", "Good knowledge", "Good doctor/astrologer", "One who gives bail to others"],
  "52": ["Can work in medical line / healing", "Success through air travel", "Avoid finance-related stuff", "Good knowledge", "Good doctor/astrologer", "One who gives bail to others"],
  "26": ["Barrier in studies or break in education", "Girls: problems with mother-in-law", "Attraction towards money or opposite sex", "Chances of less sperm count or diabetes"],
  "62": ["Barrier in studies or break in education", "Girls: problems with mother-in-law", "Attraction towards money or opposite sex", "Chances of less sperm count or diabetes"],
  "27": ["Joint pain / arthritis", "Urine disease possible"],
  "72": ["Joint pain / arthritis", "Urine disease possible"],
  "28": ["Person has decent money", "Needs to spend money on medicine/hospital", "2 marriages in the family", "Beware of bad company", "Beware of water", "Egoistic", "Accident prone", "Seepage on walls"],
  "82": ["Person has decent money", "Needs to spend money on medicine/hospital", "2 marriages in the family", "Beware of bad company", "Beware of water", "Egoistic", "Accident prone", "Seepage on walls"],
  "29": ["Have decent amount of money", "Live happily on someone else's money", "Person becomes egoistic", "Money without hard work"],
  "92": ["Have decent amount of money", "Live happily on someone else's money", "Person becomes egoistic", "Money without hard work"],
  "34": ["Legs shivering", "Paralysis risk to family member", "Breathing-related issues", "Risk of heart issues in family"],
  "43": ["Legs shivering", "Paralysis risk to family member", "Breathing-related issues", "Risk of heart issues in family"],
  "35": ["Success away from family", "Fear of father leads to success", "Good economic condition but liquidity issues"],
  "53": ["Success away from family", "Fear of father leads to success", "Good economic condition but liquidity issues"],
  "36": ["Principle-oriented person", "Barrier in studies", "Knowledgeable but struggles", "Success after marriage", "Higher education", "Religious"],
  "63": ["Principle-oriented person", "Barrier in studies", "Knowledgeable but struggles", "Success after marriage", "Higher education", "Religious"],
  "37": ["Raj Yoga", "Benefits from knowledge", "Good advisor", "Success in love & affairs", "Complete personality"],
  "73": ["Raj Yoga", "Benefits from knowledge", "Good advisor", "Success in love & affairs", "Complete personality"],
  "38": ["Real estate agent", "Good consultant/counsellor", "Always the peacemaker", "Success after marriage", "Judge/astrologer/consultant/mediator", "Success after hard work"],
  "83": ["Real estate agent", "Good consultant/counsellor", "Always the peacemaker", "Success after marriage", "Judge/astrologer/consultant/mediator", "Success after hard work"],
  "39": ["Loves to show off", "Dual nature person", "More hard work, less result", "Can be doctor, politician, leader"],
  "93": ["Loves to show off", "Dual nature person", "More hard work, less result", "Can be doctor, politician, leader"],
  "45": ["Needs to visit court/hospital", "Lives with restrictions", "Possibility of loss & jail", "Intelligent", "Court cases / hospital / FIR"],
  "54": ["Needs to visit court/hospital", "Lives with restrictions", "Possibility of loss & jail", "Intelligent", "Court cases / hospital / FIR"],
  "46": ["Skin problem / UTI problem", "Extra-marital relationship risk", "Inter-caste marriage", "Problem in conceiving", "Dual marriage possibility"],
  "64": ["Skin problem / UTI problem", "Extra-marital relationship risk", "Inter-caste marriage", "Problem in conceiving", "Dual marriage possibility"],
  "47": ["Honest person", "Jugaadu (resourceful)", "Brilliant mind"],
  "74": ["Honest person", "Jugaadu (resourceful)", "Brilliant mind"],
  "48": ["Incurable problems", "Marriage difficulties", "Blood disease — sudden problem", "Unexpected accidents", "Beware of fire", "Stay away from bad habits", "Maximum cancer cases"],
  "84": ["Incurable problems", "Marriage difficulties", "Blood disease — sudden problem", "Unexpected accidents", "Beware of fire", "Stay away from bad habits", "Maximum cancer cases"],
  "49": ["Does risky work", "Uniform work (Khaki)", "Criminal-minded / extremely naughty", "Earn money after hard work"],
  "94": ["Does risky work", "Uniform work (Khaki)", "Criminal-minded / extremely naughty", "Earn money after hard work"],
  "56": ["Hesitates in asking for own money", "Home near a big landmark", "Business-minded with good ideas", "Problems completing higher education"],
  "65": ["Hesitates in asking for own money", "Home near a big landmark", "Business-minded with good ideas", "Problems completing higher education"],
  "57": ["Speaker, writer", "Public relations", "Good expressive person", "Many people seek advice from them", "Good relations with influential people"],
  "75": ["Speaker, writer", "Public relations", "Good expressive person", "Many people seek advice from them", "Good relations with influential people"],
  "58": ["Money gets stuck", "Calculated mind", "Talks about lakhs and crores — dreams big", "Can destroy relationships through bad speech"],
  "85": ["Money gets stuck", "Calculated mind", "Talks about lakhs and crores — dreams big", "Can destroy relationships through bad speech"],
  "59": ["Can destroy relations through bad speech", "Research-oriented — many doctors/scientists"],
  "95": ["Can destroy relations through bad speech", "Research-oriented — many doctors/scientists"],
  "67": ["Chances of love marriage", "Issues in spouse health", "Disturbed married life possible", "Remarriage possibility", "Musical lover", "Will have music instrument at home"],
  "76": ["Chances of love marriage", "Issues in spouse health", "Disturbed married life possible", "Remarriage possibility", "Musical lover", "Will have music instrument at home"],
  "68": ["Eye problem", "Issues in one organ", "Major surgery possibility", "Married life disturbed"],
  "86": ["Eye problem", "Issues in one organ", "Major surgery possibility", "Married life disturbed"],
  "69": ["Good management skill", "Good planner", "Opposite sex involvement"],
  "96": ["Good management skill", "Good planner", "Opposite sex involvement"],
  "78": ["Healer", "Depressed / idealistic", "Solves problems by own power", "Works according to rules", "Stay away from bad habits", "Should do meditation", "Has more expectations"],
  "87": ["Healer", "Depressed / idealistic", "Solves problems by own power", "Works according to rules", "Stay away from bad habits", "Should do meditation", "Has more expectations"],
  "79": ["Success after separation from father", "Good knowledge"],
  "97": ["Success after separation from father", "Good knowledge"],
  "89": ["Argumentative", "Works with principles", "Chronic issue in later life", "Can be lawyer", "Iron deficiency"],
  "98": ["Argumentative", "Works with principles", "Chronic issue in later life", "Can be lawyer", "Iron deficiency"],
};

// ─── Repetition readings for mobile numbers ──────────────────────────────────
export const REPETITION_EFFECTS: Record<number, { double: string[]; triple: string[] }> = {
  1: { double: ["Very strong ego and leadership drive", "May face authority clashes"], triple: ["Extreme dominance, dictatorship tendency", "Massive ego issues"] },
  2: { double: ["Over-emotional", "Strong intuition but mood swings"], triple: ["Extreme emotional turbulence", "Highly psychic but unstable"] },
  3: { double: ["Excellent knowledge & wisdom", "Strong advisory skills"], triple: ["Over-confident in knowledge", "May become preachy"] },
  4: { double: ["Excessive hard work with less reward", "Legal issues may increase"], triple: ["Severe obstacles and delays", "Chronic health problems possible"] },
  5: { double: ["Excellent communication & business acumen", "May become restless"], triple: ["Extreme restlessness", "Scattered energy, commitment issues"] },
  6: { double: ["Strong love life & luxury", "May attract multiple relationships"], triple: ["Obsession with luxury", "Multiple relationship complications"] },
  7: { double: ["Deep spiritual inclination", "Strong healing ability"], triple: ["Extreme isolation tendency", "May become disconnected from reality"] },
  8: { double: ["Heavy karmic load", "Financial ups and downs"], triple: ["Severe karmic challenges", "Major health and legal issues"] },
  9: { double: ["Very energetic and aggressive", "Strong leadership in action"], triple: ["Extreme aggression", "Accident prone, anger management needed"] },
};

// ─── Analysis Interfaces ─────────────────────────────────────────────────────
export interface PointCheck {
  rule: string;
  status: "pass" | "warn" | "fail";
  detail: string;
}

export interface NumberSuggestion {
  full: string;
  prefix: string;
  lastSix: string;
  total: number;
  totalSingle: number;
  goodPairs: number;
  neutralPairs: number;
  pairs: PairReading[];
  why: string[];
}

export interface MobileAnalysis {
  mobileNumber: string;
  dob: string;
  moolank: number;
  bhagyank: number;
  grid: LoShuGrid;
  missingNumbers: number[];
  luckyNumbers: number[];
  unluckyNumbers: number[];
  neutralNumbers: number[];
  mobileDigits: number[];
  mobileTotal: number;
  mobileTotalSingle: number;
  digitPairs: string[];
  pairReadings: { pair: string; readings: string[] }[];
  bookPairReadings: PairReading[];
  repetitions: { digit: number; count: number; effects: string[] }[];
  friendshipAnalysis: {
    moolankFriendly: number[];
    moolankEnemy: number[];
    moolankNeutral: number[];
    bhagyankFriendly: number[];
    bhagyankEnemy: number[];
    bhagyankNeutral: number[];
  };
  totalCompatibility: "beneficial" | "neutral" | "malefic";
  totalAttributes: { keywords: string[]; areas: string[] };
  recommendations: string[];
  idealTotals: number[];
  warnings: string[];
  pointsToRemember: PointCheck[];
  last4: Last4Analysis | null;
  isNumberSuitable: boolean;
  suggestions: NumberSuggestion[];
  overallScore: number; // 0-100
}

// ─── Internal pairs (zeros excluded, as per the notes) ───────────────────────
export function internalPairs(mobile: string): string[] {
  const s = mobile.replace(/\D/g, "").replace(/0/g, "");
  const out: string[] = [];
  for (let i = 0; i < s.length - 1; i++) out.push(s[i] + s[i + 1]);
  return out;
}

// ─── Last-six-digit suggestion engine ────────────────────────────────────────
// Keeps the operator/series prefix intact and searches for the best possible
// last six digits that satisfy every "Points to Remember" rule.
export function suggestLastSix(mobile: string, targets: number[], limit = 2): NumberSuggestion[] {
  const clean = mobile.replace(/\D/g, "");
  const prefix = clean.length > 6 ? clean.slice(0, clean.length - 6) : clean.slice(0, Math.max(0, clean.length - 6));
  const prefixDigits = prefix.split("").map(Number);
  const prefixSum = prefixDigits.reduce((a, b) => a + b, 0);
  const prefixNoZero = prefix.replace(/0/g, "");

  const baseCounts: Record<number, number> = {};
  for (const d of prefixDigits) if (d !== 0) baseCounts[d] = (baseCounts[d] || 0) + 1;

  const maxCount = (d: number) => ([4, 7, 8].includes(d) ? 1 : 2);
  const results: NumberSuggestion[] = [];
  const targetSet = targets.length ? targets : [1, 3, 5, 6];

  for (const target of targetSet) {
    let best: NumberSuggestion | null = null;
    const counts = { ...baseCounts };
    const chosen: number[] = [];

    const walk = (idx: number, prev: number, sum: number, goodPairs: number, neutralPairs: number) => {
      if (best) return; // first (best-ordered) hit per target is enough
      if (idx === 6) {
        if (reduce(sum) !== target) return;
        const lastSix = chosen.join("");
        const full = prefix + lastSix;
        const pairs = internalPairs(full).map(readPair);
        // Only the new (suggested) portion must be free of malefic pairs; the
        // untouched operator prefix is kept as-is.
        const newPairStart = Math.max(0, prefixNoZero.length - 1);
        if (pairs.slice(newPairStart).some(p => p.type === "bad")) return;
        best = {
          full,
          prefix,
          lastSix,
          total: sum,
          totalSingle: reduce(sum),
          goodPairs: pairs.filter(p => p.type === "good").length,
          neutralPairs: pairs.filter(p => p.type === "neutral").length,
          pairs,
          why: [
            `Mobile total reduces to ${target} — a universal benefic total that is friendly to your Moolank and Bhagyank.`,
            `No malefic internal pair anywhere in the number.`,
            `4, 7 and 8 appear at most once; benefic numbers never exceed two occurrences.`,
            `No zeroes in the last six digits, so nothing is weakened at the centre or the end.`,
          ],
        };
        return;
      }
      // digits ordered so benefic numbers are attempted first
      for (const d of [1, 3, 5, 6, 2, 9, 7, 4, 8]) {
        if ((counts[d] || 0) >= maxCount(d)) continue;
        if (idx === 0 && prefixNoZero.length === 0 && false) continue;
        const prevDigit = idx === 0 ? (prefixNoZero ? Number(prefixNoZero[prefixNoZero.length - 1]) : 0) : prev;
        if (prevDigit) {
          const r = readPair(String(prevDigit) + String(d));
          if (r.type === "bad") continue;
          counts[d] = (counts[d] || 0) + 1;
          chosen.push(d);
          walk(idx + 1, d, sum + d, goodPairs + (r.type === "good" ? 1 : 0), neutralPairs + (r.type === "neutral" ? 1 : 0));
          chosen.pop();
          counts[d] -= 1;
        } else {
          counts[d] = (counts[d] || 0) + 1;
          chosen.push(d);
          walk(idx + 1, d, sum + d, goodPairs, neutralPairs);
          chosen.pop();
          counts[d] -= 1;
        }
        if (best) return;
      }
    };

    walk(0, 0, prefixSum, 0, 0);
    if (best && !results.find(r => r.full === (best as NumberSuggestion).full)) results.push(best);
    if (results.length >= limit) break;
  }

  return results.slice(0, limit);
}

// ─── Core Analysis Function ──────────────────────────────────────────────────
export function analyzeMobileNumber(mobileNumber: string, dob: string): MobileAnalysis {
  const cleanMobile = mobileNumber.replace(/\D/g, "");
  const moolank = calcMoolank(dob);
  const bhagyank = calcBhagyank(dob);
  const digits = extractDigits(dob);
  const grid = buildGrid(digits);
  const missingNumbers = grid.missing;

  // Mobile digits (only non-zero)
  const mobileDigits = cleanMobile.split("").map(Number).filter(d => d !== 0);
  const mobileTotal = mobileDigits.reduce((a, b) => a + b, 0);
  const mobileTotalSingle = reduce(mobileTotal);

  // Internal combinations — zeros excluded as per the notes
  const digitPairs = internalPairs(cleanMobile);
  const bookPairReadings = Array.from(new Set(digitPairs)).map(readPair);


  // Pair readings
  const pairReadings = digitPairs
    .filter(p => COMBO_READINGS[p])
    .reduce((acc: { pair: string; readings: string[] }[], p) => {
      if (!acc.find(a => a.pair === p)) {
        acc.push({ pair: p, readings: COMBO_READINGS[p] });
      }
      return acc;
    }, []);

  // Repetitions
  const digitCounts: Record<number, number> = {};
  for (const d of mobileDigits) {
    digitCounts[d] = (digitCounts[d] || 0) + 1;
  }
  const repetitions = Object.entries(digitCounts)
    .filter(([, count]) => count >= 2)
    .map(([digit, count]) => {
      const d = Number(digit);
      const effects = count >= 3
        ? REPETITION_EFFECTS[d]?.triple || []
        : REPETITION_EFFECTS[d]?.double || [];
      return { digit: d, count, effects };
    });

  // Friendship analysis
  const moolankChart = FRIENDSHIP_CHART[moolank] || { friendly: [], enemy: [], neutral: [] };
  const bhagyankChart = FRIENDSHIP_CHART[bhagyank] || { friendly: [], enemy: [], neutral: [] };

  // Total compatibility
  let totalCompatibility: "beneficial" | "neutral" | "malefic" = "neutral";
  if (BENEFICIAL_TOTALS.includes(mobileTotalSingle)) totalCompatibility = "beneficial";
  else if (MALEFIC_TOTALS.includes(mobileTotalSingle)) totalCompatibility = "malefic";

  const totalAttributes = NUMBER_ATTRIBUTES[mobileTotalSingle] || { keywords: [], areas: [] };

  // Generate recommendations
  const recommendations: string[] = [];
  const warnings: string[] = [];

  // Step 1: Check if total is enemy to moolank or bhagyank
  if (moolankChart.enemy.includes(mobileTotalSingle)) {
    warnings.push(`Mobile total ${mobileTotalSingle} is ENEMY to your Moolank ${moolank}. This may cause conflicts.`);
  }
  if (bhagyankChart.enemy.includes(mobileTotalSingle)) {
    warnings.push(`Mobile total ${mobileTotalSingle} is ENEMY to your Bhagyank ${bhagyank}. This may hinder your destiny path.`);
  }

  // Step 2: Check for malefic individual digits (4, 7, 8)
  const maleficInMobile = mobileDigits.filter(d => [4, 7, 8].includes(d));
  if (maleficInMobile.length > 0) {
    warnings.push(`Your mobile contains malefic number(s): ${[...new Set(maleficInMobile)].join(", ")}. Try to minimize 4, 7, 8 unless specifically needed.`);
  }

  // Step 3: Check malefic total
  if (MALEFIC_TOTALS.includes(mobileTotalSingle)) {
    warnings.push(`Mobile total ${mobileTotalSingle} is a malefic number. Preferred totals are 1, 3, 5, or 6.`);
  }

  // Step 4: Generate ideal totals
  const idealTotals = BENEFICIAL_TOTALS.filter(t => {
    return !moolankChart.enemy.includes(t) && !bhagyankChart.enemy.includes(t);
  });

  // Step 5: Prioritize missing numbers from DOB that are beneficial
  const missingBeneficial = missingNumbers.filter(n => BENEFICIAL_TOTALS.includes(n));
  if (missingBeneficial.length > 0) {
    recommendations.push(`From your missing numbers, ${missingBeneficial.join(", ")} are beneficial. Consider these as your mobile total for maximum benefit.`);
  }

  // Step 6: Friendly total recommendation
  const friendlyBeneficial = idealTotals.filter(t =>
    moolankChart.friendly.includes(t) || bhagyankChart.friendly.includes(t)
  );
  if (friendlyBeneficial.length > 0) {
    recommendations.push(`Best mobile totals for you: ${friendlyBeneficial.join(", ")} — these are both beneficial and friendly to your birth/destiny numbers.`);
  }

  // Step 7: Attribute-based recommendation
  if (totalCompatibility === "beneficial") {
    recommendations.push(`Your current mobile total ${mobileTotalSingle} is beneficial! It supports: ${totalAttributes.areas.slice(0, 3).join(", ")}.`);
  }

  // Step 8: Specific number attribute advice
  for (const t of idealTotals) {
    const attr = NUMBER_ATTRIBUTES[t];
    if (attr) {
      recommendations.push(`Total ${t} brings: ${attr.areas.slice(0, 3).join(", ")}.`);
    }
  }

  // Overall score calculation
  let score = 50; // base
  if (totalCompatibility === "beneficial") score += 20;
  else if (totalCompatibility === "malefic") score -= 20;

  if (moolankChart.friendly.includes(mobileTotalSingle)) score += 15;
  else if (moolankChart.enemy.includes(mobileTotalSingle)) score -= 15;

  if (bhagyankChart.friendly.includes(mobileTotalSingle)) score += 15;
  else if (bhagyankChart.enemy.includes(mobileTotalSingle)) score -= 15;

  // Penalize malefic individual digits
  score -= maleficInMobile.length * 3;

  // Bonus for missing number coverage
  const coveredMissing = missingNumbers.filter(n => mobileDigits.includes(n));
  score += coveredMissing.length * 5;

  // Clamp
  score = Math.max(5, Math.min(100, score));

  // Malefic internal pairs

  const badPairs = bookPairReadings.filter(p => p.type === "bad");
  if (badPairs.length) {
    warnings.push(`Malefic internal combination(s) found: ${badPairs.map(p => p.pair).join(", ")}. These pull the number down regardless of the total.`);
  }

  // Lucky / unlucky / neutral numbers (common to Moolank & Bhagyank)
  const luckyNumbers = moolankChart.friendly.filter(n => bhagyankChart.friendly.includes(n));
  const unluckyNumbers = Array.from(new Set([...moolankChart.enemy, ...bhagyankChart.enemy])).sort((a, b) => a - b);
  const neutralNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(n => !luckyNumbers.includes(n) && !unluckyNumbers.includes(n));

  // Points to Remember (book checklist)
  const counts: Record<number, number> = digitCounts;
  const zeros = cleanMobile.split("").filter(d => d === "0").length;
  const centreZero = cleanMobile.slice(2, -2).includes("0");
  const endZero = cleanMobile.endsWith("0");
  const overRepeatedMalefic = [4, 7, 8].filter(d => (counts[d] || 0) > 1);
  const overRepeatedBenefic = [1, 3, 5, 6].filter(d => (counts[d] || 0) > 2);
  const overRepeated29 = [2, 9].filter(d => (counts[d] || 0) > 1);

  const pointsToRemember: PointCheck[] = [
    {
      rule: "The mobile total should be good",
      status: BENEFICIAL_TOTALS.includes(mobileTotalSingle) ? "pass" : MALEFIC_TOTALS.includes(mobileTotalSingle) ? "fail" : "warn",
      detail: `Your mobile total is ${mobileTotal} → ${mobileTotalSingle}. Universal benefic totals are 1, 3, 5 and 6.`,
    },
    {
      rule: "The internal pairs should be good",
      status: badPairs.length ? "fail" : bookPairReadings.some(p => p.type === "neutral") ? "warn" : "pass",
      detail: badPairs.length
        ? `Malefic pairs: ${badPairs.map(p => p.pair).join(", ")}.`
        : "No malefic internal combination in your number.",
    },
    {
      rule: "Avoid multiples of 2, 4, 7, 8, 9",
      status: overRepeatedMalefic.length ? "fail" : overRepeated29.length ? "warn" : "pass",
      detail: [...overRepeatedMalefic, ...overRepeated29].length
        ? `Repeated: ${[...overRepeatedMalefic, ...overRepeated29].map(d => `${d}×${counts[d]}`).join(", ")}.`
        : "No repetition of 2, 4, 7, 8 or 9.",
    },
    {
      rule: "Benefic numbers 1, 3, 5, 6 should not appear more than twice",
      status: overRepeatedBenefic.length ? "warn" : "pass",
      detail: overRepeatedBenefic.length
        ? `Over-used: ${overRepeatedBenefic.map(d => `${d}×${counts[d]}`).join(", ")}.`
        : "All benefic numbers are within the two-time limit.",
    },
    {
      rule: "Too many zeroes should be avoided, especially at the centre and end",
      status: centreZero || endZero ? "warn" : zeros > 2 ? "warn" : "pass",
      detail: zeros === 0 ? "No zero in your number." : `${zeros} zero(s)${centreZero ? ", including one at the centre" : ""}${endZero ? ", and the number ends in zero" : ""}.`,
    },
  ];

  // Last-4 detailed analysis
  const last4 = cleanMobile.length >= 4 ? analyzeLast4(cleanMobile.slice(-4)) : null;

  // Is the number suitable?
  const isNumberSuitable = !pointsToRemember.some(p => p.status === "fail") && score >= 60;

  // Two alternative last-six suggestions when the number is not suitable
  const suggestionTargets = (luckyNumbers.filter(n => BENEFICIAL_TOTALS.includes(n)).length
    ? luckyNumbers.filter(n => BENEFICIAL_TOTALS.includes(n))
    : idealTotals);
  const suggestions = isNumberSuitable ? [] : suggestLastSix(cleanMobile, suggestionTargets, 2);

  return {
    mobileNumber: cleanMobile,
    dob,
    moolank,
    bhagyank,
    grid,
    missingNumbers,
    luckyNumbers,
    unluckyNumbers,
    neutralNumbers,
    mobileDigits,
    mobileTotal,
    mobileTotalSingle,
    digitPairs,
    pairReadings,
    bookPairReadings,
    repetitions,
    friendshipAnalysis: {
      moolankFriendly: moolankChart.friendly,
      moolankEnemy: moolankChart.enemy,
      moolankNeutral: moolankChart.neutral,
      bhagyankFriendly: bhagyankChart.friendly,
      bhagyankEnemy: bhagyankChart.enemy,
      bhagyankNeutral: bhagyankChart.neutral,
    },
    totalCompatibility,
    totalAttributes,
    recommendations,
    idealTotals,
    warnings,
    pointsToRemember,
    last4,
    isNumberSuitable,
    suggestions,
    overallScore: score,
  };
}
