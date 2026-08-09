// ─── Ank Darppan • Last 4 Digits Mobile Numerology Analyzer ────────────────────
// Book-based (Ank Darppan / Mobile Numerology Notes) pair classification with a
// clearly-labelled Chaldean-derived fallback layer for unclassified pairs.

export type PairType = "good" | "neutral" | "bad";

export interface PairEntry {
  c: string;
  t: PairType;
  title: string;
  x: string;
}

export const PAIR_DB: Record<string, PairEntry> = {
  // ── Benefic ───────────────────────────────────────────────────────────────
  "13": { c: "13, 31", t: "good", title: "Leadership + Wisdom", x: "Sun–Jupiter: good advisor and counsellor, professional respect, name & fame, popularity in the friend circle." },
  "31": { c: "13, 31", t: "good", title: "Leadership + Wisdom", x: "Sun–Jupiter: good advisor and counsellor, professional respect, name & fame, popularity in the friend circle." },
  "15": { c: "15, 51", t: "good", title: "Authority + Communication", x: "Sun–Mercury: leadership with expression, business and government benefits, makes the father famous, money without excessive struggle." },
  "51": { c: "15, 51", t: "good", title: "Authority + Communication", x: "Sun–Mercury: leadership with expression, business and government benefits, makes the father famous, money without excessive struggle." },
  "19": { c: "19, 91", t: "good", title: "Leadership + Action", x: "Sun–Mars: powerful and influential native, higher positions, independent professional work, good for politics and surgery; watch anger and dictatorship." },
  "91": { c: "19, 91", t: "good", title: "Leadership + Action", x: "Sun–Mars: powerful and influential native, higher positions, independent professional work, good for politics and surgery; watch anger and dictatorship." },
  "25": { c: "25, 52", t: "good", title: "Intuition + Communication", x: "Moon–Mercury: healing and medical line, good knowledge, doctor/astrologer aptitude, success through travel; avoid pure finance work." },
  "52": { c: "25, 52", t: "good", title: "Intuition + Communication", x: "Moon–Mercury: healing and medical line, good knowledge, doctor/astrologer aptitude, success through travel; avoid pure finance work." },
  "37": { c: "37, 73", t: "good", title: "Wisdom + Spirituality (Raj Yoga)", x: "Jupiter–Ketu: benefits from knowledge, excellent advisor, complete personality, success in love and affairs." },
  "73": { c: "37, 73", t: "good", title: "Wisdom + Spirituality (Raj Yoga)", x: "Jupiter–Ketu: benefits from knowledge, excellent advisor, complete personality, success in love and affairs." },
  "38": { c: "38, 83", t: "good", title: "Wisdom + Discipline", x: "Jupiter–Saturn: consultant, counsellor, judge, mediator, real-estate aptitude; success after marriage and after sustained hard work." },
  "83": { c: "38, 83", t: "good", title: "Wisdom + Discipline", x: "Jupiter–Saturn: consultant, counsellor, judge, mediator, real-estate aptitude; success after marriage and after sustained hard work." },
  "47": { c: "47, 74", t: "good", title: "Rahu–Ketu: Integrity Combination", x: "Honest, intelligent, resourceful and organized; values integrity, spiritually inclined." },
  "74": { c: "47, 74", t: "good", title: "Rahu–Ketu: Integrity Combination", x: "Honest, intelligent, resourceful and organized; values integrity, spiritually inclined." },
  "57": { c: "57, 75", t: "good", title: "Communication + Insight", x: "Mercury–Ketu: speaker, writer, public relations; expressive, sought for advice, good relations with influential people." },
  "75": { c: "57, 75", t: "good", title: "Communication + Insight", x: "Mercury–Ketu: speaker, writer, public relations; expressive, sought for advice, good relations with influential people." },
  "69": { c: "69, 96", t: "good", title: "Harmony + Compassion", x: "Venus–Mars: good management and planning, balance between caring for others, harmony and higher ideals." },
  "96": { c: "69, 96", t: "good", title: "Harmony + Compassion", x: "Venus–Mars: good management and planning, balance between caring for others, harmony and higher ideals." },
  "78": { c: "78, 87", t: "good", title: "Wisdom + Material Achievement", x: "Ketu–Saturn: healer, strategic thinker, solves problems by own power, works to rules; meditation strongly advised." },
  "87": { c: "78, 87", t: "good", title: "Wisdom + Material Achievement", x: "Ketu–Saturn: healer, strategic thinker, solves problems by own power, works to rules; meditation strongly advised." },

  // ── Neutral ───────────────────────────────────────────────────────────────
  "17": { c: "17, 71", t: "neutral", title: "Leadership + Intuition", x: "Good leader, government support, name/fame, intuition and research. Notes attach conditional cautions (early job/marriage themes)." },
  "71": { c: "17, 71", t: "neutral", title: "Leadership + Intuition", x: "Good leader, government support, name/fame, intuition and research. Notes attach conditional cautions (early job/marriage themes)." },
  "23": { c: "23, 32", t: "neutral", title: "Education + Knowledge", x: "Moon–Jupiter: good in education and knowledgeable qualities; ego can build up if unchecked." },
  "32": { c: "23, 32", t: "neutral", title: "Education + Knowledge", x: "Moon–Jupiter: good in education and knowledgeable qualities; ego can build up if unchecked." },
  "24": { c: "24, 42", t: "neutral", title: "Illusion / Planning Theme", x: "Moon–Rahu: patience to pursue goals and constant new plans, but impractical/changing plans and illusion; context matters." },
  "42": { c: "24, 42", t: "neutral", title: "Illusion / Planning Theme", x: "Moon–Rahu: patience to pursue goals and constant new plans, but impractical/changing plans and illusion; context matters. Compound 42 is favourable for marriage matters." },
  "35": { c: "35, 53", t: "neutral", title: "Communication + Economic Theme", x: "Jupiter–Mercury: good communication, good overall economic condition and success away from home, but liquid-money issues." },
  "53": { c: "35, 53", t: "neutral", title: "Communication + Economic Theme", x: "Jupiter–Mercury: good communication, good overall economic condition and success away from home, but liquid-money issues." },
  "36": { c: "36, 63", t: "neutral", title: "Knowledge + Contrasting Thoughts", x: "Jupiter–Venus: knowledgeable and religious, principle-oriented; contrasting thoughts create clashes/confusion and barriers in studies." },
  "63": { c: "36, 63", t: "neutral", title: "Knowledge + Contrasting Thoughts", x: "Jupiter–Venus: knowledgeable and religious, principle-oriented; contrasting thoughts create clashes/confusion and barriers in studies." },
  "39": { c: "39, 93", t: "neutral", title: "Action + Recognition", x: "Jupiter–Mars: strong desire to act and display skills, dual nature, more effort for recognition; doctor/politician/leader aptitude." },
  "93": { c: "39, 93", t: "neutral", title: "Action + Recognition", x: "Jupiter–Mars: strong desire to act and display skills, dual nature, more effort for recognition; doctor/politician/leader aptitude." },
  "49": { c: "49, 94", t: "neutral", title: "Risk + Impulsiveness", x: "Rahu–Mars: overconfidence, impulsiveness, adventurous and risky work; uniform (khaki) services; earnings after hard work." },
  "94": { c: "49, 94", t: "neutral", title: "Risk + Impulsiveness", x: "Rahu–Mars: overconfidence, impulsiveness, adventurous and risky work; uniform (khaki) services; earnings after hard work." },
  "56": { c: "56, 65", t: "neutral", title: "Business + Relationship Hurdles", x: "Mercury–Venus: business-minded with good ideas and travel themes; hesitation in asking for one's own money, hurdles in higher education." },
  "65": { c: "56, 65", t: "neutral", title: "Business + Relationship Hurdles", x: "Mercury–Venus: business-minded with good ideas and travel themes; hesitation in asking for one's own money, hurdles in higher education." },
  "58": { c: "58, 85", t: "neutral", title: "Delay + Slow Progress", x: "Mercury–Saturn: calculated, practical business mind that dreams big, but delays, struggles and money getting stuck." },
  "85": { c: "58, 85", t: "neutral", title: "Delay + Slow Progress", x: "Mercury–Saturn: calculated, practical business mind that dreams big, but delays, struggles and money getting stuck." },
  "59": { c: "59, 95", t: "neutral", title: "Communication Intensity", x: "Mercury–Mars: manipulation, impulsiveness and bluntness in speech leading to relationship issues; strong research aptitude." },
  "95": { c: "59, 95", t: "neutral", title: "Communication Intensity", x: "Mercury–Mars: manipulation, impulsiveness and bluntness in speech leading to relationship issues; strong research aptitude." },
  "79": { c: "79, 97", t: "neutral", title: "Ketu–Mars Theme", x: "Success after separation from father/home; good knowledge, growth when living away from the birth home." },
  "97": { c: "79, 97", t: "neutral", title: "Ketu–Mars Theme", x: "Success after separation from father/home; good knowledge, growth when living away from the birth home." },

  // ── Malefic ───────────────────────────────────────────────────────────────
  "12": { c: "12, 21", t: "neutral", title: "Sun–Moon: Attraction + Spending", x: "Attractive/photogenic presence and a supportive life partner; the reversed order tends to spend more than it earns." },
  "21": { c: "12, 21", t: "neutral", title: "Sun–Moon: Attraction + Spending", x: "Attractive/photogenic presence and a supportive life partner; the reversed order tends to spend more than it earns." },
  "14": { c: "14, 41", t: "bad", title: "Sun–Rahu: Government / Legal Obstacles", x: "Defamation, government-related struggles, loan liability, legal notices, health issues and extra hard work." },
  "41": { c: "14, 41", t: "bad", title: "Sun–Rahu: Government / Legal Obstacles", x: "Defamation, government-related struggles, loan liability, legal notices, health issues and extra hard work." },
  "16": { c: "16, 61", t: "bad", title: "Sun–Venus: Loss / Relationship Challenges", x: "Money or job loss, married-life disputes, spouse health issues, skin and UTI-related themes." },
  "61": { c: "16, 61", t: "bad", title: "Sun–Venus: Loss / Relationship Challenges", x: "Money or job loss, married-life disputes, spouse health issues, skin and UTI-related themes." },
  "18": { c: "18, 81", t: "bad", title: "Sun–Saturn: Authority / Family Challenges", x: "Father–son friction, government-related issues, problems with seniors and bosses, spouse health issues, frequent job changes." },
  "81": { c: "18, 81", t: "bad", title: "Sun–Saturn: Authority / Family Challenges", x: "Father–son friction, government-related issues, problems with seniors and bosses, spouse health issues, frequent job changes." },
  "26": { c: "26, 62", t: "bad", title: "Moon–Venus: Attachment / Family Theme", x: "Blend of feminine energy, easy attachment, mother-in-law issues, break in education, UTI/diabetes-type health observations." },
  "62": { c: "26, 62", t: "bad", title: "Moon–Venus: Attachment / Family Theme", x: "Blend of feminine energy, easy attachment, mother-in-law issues, break in education, UTI/diabetes-type health observations." },
  "27": { c: "27, 72", t: "bad", title: "Moon–Ketu: Emotional / Overthinking Theme", x: "Emotional intensity, anxiety and overthinking, strong intuition; joint pain, arthritis and urinary themes." },
  "72": { c: "27, 72", t: "bad", title: "Moon–Ketu: Emotional / Overthinking Theme", x: "Emotional intensity, anxiety and overthinking, strong intuition; joint pain, arthritis and urinary themes." },
  "28": { c: "28, 82", t: "bad", title: "Moon–Saturn: Partnership + Struggle", x: "Money is present but partnership issues, medical spending, ego, accident-proneness and caution around water and bad company." },
  "82": { c: "28, 82", t: "bad", title: "Moon–Saturn: Partnership + Struggle", x: "Money is present but partnership issues, medical spending, ego, accident-proneness and caution around water and bad company." },
  "29": { c: "29, 92", t: "neutral", title: "Moon–Mars: Money Without Effort", x: "Decent money, often through others' resources, but ego can build; effort-free gains reduce persistence." },
  "92": { c: "29, 92", t: "neutral", title: "Moon–Mars: Money Without Effort", x: "Decent money, often through others' resources, but ego can build; effort-free gains reduce persistence." },
  "34": { c: "34, 43", t: "bad", title: "Jupiter–Rahu: Challenge Theme", x: "Family and physical-health cautions — breathing issues, paralysis and heart-related risks in the family; stronger when 8 repeats in the DOB." },
  "43": { c: "34, 43", t: "bad", title: "Jupiter–Rahu: Challenge Theme", x: "Family and physical-health cautions — breathing issues, paralysis and heart-related risks in the family; stronger when 8 repeats in the DOB." },
  "45": { c: "45, 54", t: "bad", title: "Rahu–Mercury: Bandhan Yog", x: "Hospital and court/jail visits, life with restrictions, skin issues; intelligent and sharp-minded nonetheless." },
  "54": { c: "45, 54", t: "bad", title: "Rahu–Mercury: Bandhan Yog", x: "Hospital and court/jail visits, life with restrictions, skin issues; intelligent and sharp-minded nonetheless." },
  "46": { c: "46, 64", t: "bad", title: "Rahu–Venus: Relationship / Negative Thinking", x: "Skin and UTI issues, extra-marital risk, inter-caste or dual marriage themes, difficulty in conceiving, negative thinking." },
  "64": { c: "46, 64", t: "bad", title: "Rahu–Venus: Relationship / Negative Thinking", x: "Skin and UTI issues, extra-marital risk, inter-caste or dual marriage themes, difficulty in conceiving, negative thinking." },
  "48": { c: "48, 84", t: "bad", title: "Rahu–Saturn: Very Negative Theme", x: "Explicitly labelled very negative — incurable and blood-related illness, sudden accidents, marriage difficulty, caution with fire and addictions." },
  "84": { c: "48, 84", t: "bad", title: "Rahu–Saturn: Very Negative Theme", x: "Explicitly labelled very negative — incurable and blood-related illness, sudden accidents, marriage difficulty, caution with fire and addictions." },
  "67": { c: "67, 76", t: "bad", title: "Venus–Ketu: Relationship Challenges", x: "Love-marriage and loyalty themes, luxury focus, spouse health issues, disturbed married life, remarriage possibility; musical inclination." },
  "76": { c: "67, 76", t: "bad", title: "Venus–Ketu: Relationship Challenges", x: "Love-marriage and loyalty themes, luxury focus, spouse health issues, disturbed married life, remarriage possibility; musical inclination." },
  "68": { c: "68, 86", t: "bad", title: "Venus–Saturn: Organ / Chronic-Health Theme", x: "Eye or single-organ issues, possibility of major surgery, chronic-health themes and disturbance in married life." },
  "86": { c: "68, 86", t: "bad", title: "Venus–Saturn: Organ / Chronic-Health Theme", x: "Eye or single-organ issues, possibility of major surgery, chronic-health themes and disturbance in married life." },
  "89": { c: "89, 98", t: "bad", title: "Saturn–Mars: Argument / Chronic Theme", x: "Argumentative, works strictly with principles, lawyer aptitude; chronic issues and iron deficiency in the later part of life." },
  "98": { c: "89, 98", t: "bad", title: "Saturn–Mars: Argument / Chronic Theme", x: "Argumentative, works strictly with principles, lawyer aptitude; chronic issues and iron deficiency in the later part of life." },
};

export const ROOT: Record<number, { planet: string; core: string; book: string }> = {
  0: { planet: "Zero", core: "Void / amplification / pause", book: "Too many zeroes should be avoided, especially in the centre and at the end of the number." },
  1: { planet: "Sun", core: "Leadership • authority • initiative", book: "Leadership, courage, achievement, independence and originality. Repetition amplifies ego, attitude, aggression and attention-seeking." },
  2: { planet: "Moon", core: "Sensitivity • cooperation • intuition", book: "Cooperation, emotional sensitivity, creativity, caring and balance. 2 is permitted twice only when the other combinations are very good." },
  3: { planet: "Jupiter", core: "Knowledge • wisdom • expression", book: "Creativity, knowledge, wisdom, communication, planning, education and sociability. Repetition can become arrogance and unfinished projects." },
  4: { planet: "Rahu", core: "Research • structure • disruption", book: "Practicality, discipline and research, with confusion, delay, obstacles and uncertainty. Use 4 only once and only in friendly/neutral combinations." },
  5: { planet: "Mercury", core: "Communication • commerce • adaptability", book: "Adventure, freedom, change and youthfulness. Repetition amplifies communication but can turn casual or overly risk-taking." },
  6: { planet: "Venus", core: "Harmony • family • luxury", book: "Harmony, responsibility and nurturing. Repetition amplifies family/luxury themes, insecurity, doubt and luxury spending." },
  7: { planet: "Ketu", core: "Introspection • spirituality • research", book: "Introspection, spirituality and wisdom. Use 7 only once and in friendly/neutral combinations; repetition brings overthinking and relationship strain." },
  8: { planet: "Saturn", core: "Discipline • ambition • karma • delay", book: "Ambition, hard work, justice and power, with delay and struggle. Use 8 only once; repetition brings hurdles, debt and money issues." },
  9: { planet: "Mars", core: "Action • courage • intensity", book: "Compassion, idealism and humanitarian vision; repetition is associated with aggression, anger and debt or relationship damage." },
};

export const REPEAT: Record<number, string> = {
  0: "Repeated zero: the notes warn against too many zeroes, especially at the centre or the end. Zero acts as an amplifier/void, so placement matters more than a generic good/bad label.",
  1: "11 / 111 / 1111: Sun energy becomes highly concentrated. 1 is allowed up to twice; more than two gives bad results — ego, aggression, dominance and attention-seeking.",
  2: "22 / 222: Moon energy becomes concentrated. 2 is permitted twice only when the rest of the combinations are very good; more intensifies sensitivity, dependency and mood swings.",
  3: "33 / 333: Jupiter energy becomes concentrated. Up to two is the practical allowance; beyond that knowledge turns to arrogance, over-trust and unfinished work. Compound 33 supports foreign travel and visas.",
  4: "44 / 444: Rahu energy becomes concentrated. 4 should appear only once and only in friendly/neutral combinations — otherwise gastric issues, false accusation, court cases, delay, struggle, obstacles and uncertainty.",
  5: "55 / 555: Mercury energy becomes concentrated. Up to two is allowed; beyond that communication turns into excessive adventure, casualness or extreme risk-taking.",
  6: "66 / 666: Venus energy becomes concentrated. Up to two is allowed; beyond that family and luxury themes turn into insecurity, doubt and excessive spending.",
  7: "77 / 777: Ketu energy becomes concentrated. 7 should appear only once — repetition intensifies overthinking, emotional confusion, health and marriage-related cautions.",
  8: "88 / 888: Saturn energy becomes concentrated. 8 should appear only once — repetition intensifies delay, struggle, disturbance, responsibility, debt and money issues.",
  9: "99 / 999: Mars energy becomes concentrated. 9 is permitted twice only when the rest is very good — repetition amplifies aggression, anger, debt and relationship damage (noble/spiritual fields are an exception).",
};

// ─── Chaldean-derived fallback layer ─────────────────────────────────────────
const CHALDEAN_REL: Record<number, { f: number[]; n: number[]; e: number[] }> = {
  1: { f: [2, 3, 5, 6, 9], n: [4, 7], e: [8] },
  2: { f: [1, 3, 5], n: [6, 7], e: [4, 8, 9] },
  3: { f: [1, 2, 5, 7, 9], n: [4, 8], e: [6] },
  4: { f: [1, 5, 6, 7, 8], n: [3], e: [2, 9] },
  5: { f: [1, 2, 3, 6], n: [4, 7, 8, 9], e: [] },
  6: { f: [4, 5, 7, 8], n: [3, 9], e: [1, 2] },
  7: { f: [1, 3, 4, 5, 6], n: [2], e: [8, 9] },
  8: { f: [5, 6, 7], n: [3], e: [1, 2, 4, 9] },
  9: { f: [1, 3, 5, 7], n: [2, 6], e: [4] },
};

function reduceNum(n: number): number {
  while (n > 9) n = String(n).split("").reduce((a, b) => a + Number(b), 0);
  return n;
}

function directedRelation(a: number, b: number): number {
  const r = CHALDEAN_REL[a];
  if (!r) return 0;
  if (r.f.includes(b)) return 1;
  if (r.e.includes(b)) return -1;
  return 0;
}

function chaldeanPairClass(a: number, b: number): { t: PairType; label: string; why: string } {
  if (a === 0 || b === 0)
    return { t: "neutral", label: "Neutral • Chaldean-derived", why: "Zero has no conventional planetary ruler in this layer; placement and repetition matter more than forcing a friend/enemy label." };
  if (a === b) {
    if ([4, 7, 8].includes(a))
      return { t: "bad", label: "Malefic / Challenging • Chaldean-derived", why: `Repeated ${a} is already a cautionary pattern in the Ank Darppan notes, and the Chaldean layer does not override that rule.` };
    if ([1, 2, 3, 5, 6].includes(a))
      return { t: "good", label: "Benefic • Chaldean-derived", why: `Self-repetition reinforces the ${ROOT[a].planet} vibration; the repetition limits still apply.` };
    return { t: "neutral", label: "Neutral • Chaldean-derived", why: `Repeated ${a} reinforces its own vibration; the complete-number repetition rules decide whether the amplification is supportive or excessive.` };
  }
  const score = directedRelation(a, b) + directedRelation(b, a);
  if (score >= 2) return { t: "good", label: "Benefic • Chaldean-derived", why: "The two planetary rulers are mutually supportive in the Chaldean compatibility table." };
  if (score <= -2) return { t: "bad", label: "Malefic / Challenging • Chaldean-derived", why: "The two planetary rulers show a strongly conflicting relationship in the Chaldean compatibility table." };
  return { t: "neutral", label: "Neutral • Chaldean-derived", why: "The planetary relationship is mixed or neutral in the Chaldean compatibility table." };
}

export interface PairReading {
  pair: string;
  type: PairType;
  label: string;
  title: string;
  text: string;
  source: "book" | "chaldean";
}

export function readPair(pair: string): PairReading {
  const db = PAIR_DB[pair];
  const typeName: Record<PairType, string> = { good: "Benefic", neutral: "Neutral", bad: "Malefic / Challenging" };
  if (db) {
    return { pair, type: db.t, label: `${typeName[db.t]} • Ank Darppan Book`, title: db.title, text: db.x, source: "book" };
  }
  const a = Number(pair[0]), b = Number(pair[1]);
  const cls = chaldeanPairClass(a, b);
  if (pair === "00")
    return { pair, type: "neutral", label: "Neutral • Chaldean-derived", title: "Zero + Zero: placement-sensitive pattern", text: REPEAT[0], source: "chaldean" };
  if (a === b)
    return { pair, type: cls.t, label: cls.label, title: `Repeated ${a} • ${ROOT[a].planet} concentration`, text: `${REPEAT[a]} Chaldean layer: ${cls.why}`, source: "chaldean" };
  const r = reduceNum(a + b);
  return {
    pair,
    type: cls.t,
    label: cls.label,
    title: `${ROOT[a].planet} + ${ROOT[b].planet} • Compound ${pair} → Root ${r}`,
    text: `${cls.why} ${ROOT[a].core} combines with ${ROOT[b].core}. The compound ${pair} reduces to ${r}, giving a ${ROOT[r].planet} / ${ROOT[r].core} root vibration. The book does not explicitly classify this pair, so this label is the Chaldean-derived layer.`,
    source: "chaldean",
  };
}

export interface PatternCheck {
  title: string;
  status: "ok" | "caution" | "bad";
  detail: string;
  note: string;
}

export interface Last4Analysis {
  digits: string;
  pairs: string[];
  pairReadings: PairReading[];
  digitReadings: { digit: number; planet: string; core: string; book: string }[];
  checks: PatternCheck[];
  repeated: { digit: number; count: number; note: string }[];
  goodCount: number;
  badCount: number;
  neutralCount: number;
  summary: string;
}

export function analyzeLast4(input: string): Last4Analysis {
  const s = input.replace(/\D/g, "");
  if (s.length !== 4) throw new Error("Please enter exactly 4 digits.");

  const pairs = [s.slice(0, 2), s.slice(1, 3), s.slice(2, 4)];
  const pairReadings = pairs.map(readPair);

  const count: Record<string, number> = {};
  for (const d of s) count[d] = (count[d] || 0) + 1;

  const good = ["1", "3", "5", "6"], mal = ["4", "7", "8"];
  const g = good.filter(n => count[n] > 1);
  const m = mal.filter(n => count[n] > 1);
  const twoNine = ["2", "9"].filter(n => count[n] > 1);
  const z = count["0"] || 0;

  const checks: PatternCheck[] = [
    {
      title: "Benefic multiples (1 / 3 / 5 / 6)",
      status: g.length ? "caution" : "ok",
      detail: g.length ? g.map(n => `${n} appears ${count[n]}×`).join(", ") : "No 1/3/5/6 appears more than once in the last 4.",
      note: "Benefic numbers are allowed up to two times, but repeated use must be assessed against the full number.",
    },
    {
      title: "4 / 7 / 8 multiples",
      status: m.length ? "bad" : "ok",
      detail: m.length ? m.map(n => `${n} appears ${count[n]}×`).join(", ") : "No repeated 4, 7 or 8 in the last 4.",
      note: "The notes advise avoiding repeated 4, 7 and 8 entirely.",
    },
    {
      title: "2 / 9 multiples",
      status: twoNine.length ? "caution" : "ok",
      detail: twoNine.length ? twoNine.map(n => `${n} appears ${count[n]}×`).join(", ") : "No 2 or 9 repeated in the last 4.",
      note: "These are allowed twice only when the rest of the combinations are very good.",
    },
    {
      title: "Zero check",
      status: z ? "caution" : "ok",
      detail: z ? `0 appears ${z}× in the last 4.` : "No zero in the last 4.",
      note: "Too many zeroes should be avoided, especially in the centre and at the end of the number.",
    },
  ];

  const repeated = Object.keys(count)
    .map(Number)
    .filter(d => count[String(d)] > 1)
    .sort((a, b) => a - b)
    .map(d => ({ digit: d, count: count[String(d)], note: REPEAT[d] }));

  const goodCount = pairReadings.filter(p => p.type === "good").length;
  const badCount = pairReadings.filter(p => p.type === "bad").length;
  const neutralCount = pairReadings.filter(p => p.type === "neutral").length;

  let summary = `Your last 4 digits ${s} form the adjacent internal pairs ${pairs.join(" • ")}. `;
  if (goodCount) summary += `${goodCount} benefic combination${goodCount > 1 ? "s" : ""} are present. `;
  if (badCount) summary += `${badCount} malefic/challenging combination${badCount > 1 ? "s" : ""} are also present, so the number should not be judged on the positive pairs alone. `;
  if (!goodCount && !badCount) summary += `All three pairs read as neutral. `;
  summary += `As per the finalizing principle, internal pairs must be read together with the mobile total, DOB-based compatibility and the multiple-number rules.`;

  return {
    digits: s,
    pairs,
    pairReadings,
    digitReadings: [...s].map(d => ({ digit: Number(d), ...ROOT[Number(d)] })),
    checks,
    repeated,
    goodCount,
    badCount,
    neutralCount,
    summary,
  };
}
