import { useState, useRef, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { analyzeMobileNumber, NUMBER_ATTRIBUTES, BENEFICIAL_TOTALS, NEUTRAL_TOTALS, MALEFIC_TOTALS, PLANET_ROLE, type MobileAnalysis } from "@/lib/mobileNumerology";
import { NUM_DATA } from "@/lib/numerology";
import {
  ReportPage, SectionTitle, Card, StatusTag, DigitCircle, Pill, GoldButton,
  Banner, List, Row, ScoreRing, StatChip, Logo,
} from "@/components/mobile-report/ReportKit";
import {
  REMEDY_CONFIG, REMEDY_NOTE, BRAND_LINKS, CROSS_SELL, LUCKY_NUMBER_OFFER,
  TESTIMONIALS, REFERRAL_TEXT,
} from "@/lib/mobileRemedies";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Sparkles, Download, Smartphone, ArrowLeft, Loader2, AlertTriangle, CheckCircle, XCircle, Type, Heart, BookOpen, Gem, CalendarIcon } from "lucide-react";
import heroBg from "@/assets/hero-vedic-v2.png.asset.json";
import ankLogo from "@/assets/ank-darppan-logo.png";
import premiumLogo from "@/assets/ank-darppan-logo-premium.png.asset.json";
import hanumanIdol from "@/assets/hanuman-ji-idol.png.asset.json";
import hanumanFull from "@/assets/hanuman-ji-full.png.asset.json";
import { exportReportPDF } from "@/lib/pdfExport";
import { saveReport } from "@/lib/saveReport";
import { Link } from "react-router-dom";

export default function MobileCompatibility() {
  const [name, setName] = useState("");
  const [date, setDate] = useState<Date>();
  const [dateInput, setDateInput] = useState("");
  const [mobile, setMobile] = useState("");
  const [report, setReport] = useState<MobileAnalysis | null>(null);
  const [err, setErr] = useState("");
  const [exporting, setExporting] = useState(false);
  const [exportPct, setExportPct] = useState(0);
  const reportRef = useRef<HTMLDivElement>(null);

  async function handleExportPDF() {
    if (!report || !reportRef.current) return;

    const { data: { session } } = await supabase.auth.getSession();
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('status')
      .eq('user_id', session?.user?.id)
      .single();

    if (!session || subscription?.status !== 'active') {
      setErr("Please subscribe to download the premium PDF report.");
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setExporting(true);
    setExportPct(0);
    try {
      const formattedDob = report.dob.split("-").reverse().join("/");
      await exportReportPDF(reportRef.current, name || "Client", formattedDob, (pct) => setExportPct(pct));
    } catch (e) {
      console.error("PDF export failed:", e);
    } finally {
      setExporting(false);
    }
  }

  function generate() {
    if (!date) { setErr("Please select date of birth."); return; }
    if (!mobile || mobile.replace(/\D/g, "").length < 10) { setErr("Please enter a valid 10-digit mobile number."); return; }
    try {
      const dobString = format(date, "yyyy-MM-dd");
      const result = analyzeMobileNumber(mobile, dobString);
      setErr("");
      setReport(result);
      saveReport(name || "Client", "mobile", dobString, result);
      setTimeout(() => document.getElementById("mobile-rpt")?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch { setErr("Failed to analyze. Please check inputs."); }
  }

  const scoreColor = (s: number) => s >= 70 ? "text-emerald-400" : s >= 40 ? "text-amber-400" : "text-red-400";
  const scoreLabel = (s: number) => s >= 70 ? "Excellent" : s >= 50 ? "Good" : s >= 30 ? "Average" : "Poor";

  return (
    <div className="min-h-screen bg-background relative">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-mystic/5 rounded-full blur-[100px]" />
      </div>

      {/* NAV */}
      <header className="print:hidden border-b border-border/30 glass sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors text-xs">
              <ArrowLeft className="w-3.5 h-3.5" /> Lo Shu Grid
            </Link>
            <span className="text-border">|</span>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center animate-pulse-glow">
              <Smartphone className="w-4 h-4 text-primary" />
            </div>
            <span className="font-cinzel font-bold text-primary tracking-wider text-sm">Mobile Compatibility</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/marriage-compatibility"><Button size="sm" variant="ghost" className="gap-1 text-muted-foreground hover:text-primary text-xs"><Heart className="w-3.5 h-3.5" /> Marriage</Button></Link>
            <Link to="/name-compatibility"><Button size="sm" variant="ghost" className="gap-1 text-muted-foreground hover:text-primary text-xs"><Type className="w-3.5 h-3.5" /> Name</Button></Link>
            <Link to="/lal-kitab"><Button size="sm" variant="ghost" className="gap-1 text-muted-foreground hover:text-primary text-xs"><BookOpen className="w-3.5 h-3.5" /> Lal Kitab</Button></Link>
            <Link to="/crystal-gem"><Button size="sm" variant="ghost" className="gap-1 text-muted-foreground hover:text-primary text-xs"><Gem className="w-3.5 h-3.5" /> Crystals</Button></Link>
            {report && (
            <Button size="sm" variant="outline" onClick={handleExportPDF} disabled={exporting}
              className="gap-1.5 border-primary/30 text-primary hover:bg-primary/10">
              {exporting ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> {exportPct}%</> : <><Download className="w-3.5 h-3.5" /> PDF</>}
            </Button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 relative z-10">
        {/* HERO */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden mb-8 print:hidden">
          <img src={heroBg.url} alt="Mobile Numerology" className="w-full h-48 sm:h-64 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-black/70 backdrop-blur-md p-4 sm:p-6 rounded-xl border border-primary/30 shadow-2xl w-full max-w-[90%] sm:max-w-md">
              <p className="text-amber-200 font-cinzel text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] mb-1.5 sm:mb-2 font-black uppercase">VEDIC NUMEROLOGY</p>
              <h1 className="font-cinzel text-xl sm:text-2xl md:text-4xl font-bold text-gradient-gold mb-1.5 sm:mb-2 leading-tight">Mobile Number Compatibility</h1>
              <p className="text-white/90 text-xs sm:text-sm md:text-lg font-cormorant font-medium leading-snug sm:leading-relaxed">
                Discover if your mobile number aligns with your cosmic energy
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* INPUT FORM */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}
          className="glass-gold rounded-2xl p-6 mb-8 print:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div>
              <Label className="text-xs font-medium mb-1.5 block text-muted-foreground uppercase tracking-wider">Full Name</Label>
              <Input value={name} onChange={e => setName(e.target.value)} placeholder="Your name"
                className="bg-muted/30 border-border/50 focus:border-primary/50 focus:ring-primary/20" />
            </div>
            <div className="flex flex-col">
              <Label className="text-xs font-medium mb-1.5 block text-muted-foreground uppercase tracking-wider">Date of Birth *</Label>
              <div className="flex gap-2">
                <Input
                  value={dateInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDateInput(val);
                    if (val.length === 10) {
                      const [d, m, y] = val.split("/").map(Number);
                      const newDate = new Date(y, m - 1, d);
                      if (!isNaN(newDate.getTime())) setDate(newDate);
                    }
                  }}
                  placeholder="DD/MM/YYYY"
                  className="bg-muted/30 border-border/50 focus:border-primary/50 focus:ring-primary/20 w-32 shrink-0"
                />
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal bg-muted/30 border-border/50 focus:border-primary/50",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "dd/MM/yyyy") : <span>Select Date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                    onSelect={(d) => {
                      setDate(d);
                      if (d) setDateInput(format(d, "dd/MM/yyyy"));
                    }}
                      initialFocus
                      disabled={(date) => date > new Date()}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div>
              <Label className="text-xs font-medium mb-1.5 block text-muted-foreground uppercase tracking-wider">Mobile Number *</Label>
              <Input value={mobile} onChange={e => setMobile(e.target.value)} placeholder="10-digit mobile number" maxLength={15}
                className="bg-muted/30 border-border/50 focus:border-primary/50 focus:ring-primary/20" />
            </div>
          </div>
          {err && <p className="text-sm text-destructive mb-3">{err}</p>}
          <Button className="w-full gap-2 text-base py-5 bg-gradient-to-r from-primary to-gold-dim hover:brightness-110 text-primary-foreground font-cinzel tracking-wider"
            onClick={generate}>
            <Sparkles className="w-4 h-4" /> Analyze Mobile Compatibility
          </Button>
        </motion.div>

        {/* PREVIEW BUTTONS */}
        {report && (
          <div className="flex flex-col sm:flex-row gap-3 mb-8 print:hidden">
            <Button 
              className="flex-1 gap-2 text-base py-6 bg-white border-2 border-primary/20 hover:bg-primary/5 text-primary font-cinzel tracking-wider shadow-sm"
              variant="outline"
              onClick={handleExportPDF}
              disabled={exporting}
            >
              {exporting ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Preparing Preview {exportPct}%</>
              ) : (
                <><BookOpen className="w-5 h-5" /> Preview Full A4 Report</>
              )}
            </Button>
            <Button 
              className="flex-1 gap-2 text-base py-6 bg-gradient-to-r from-primary to-gold-dim hover:brightness-110 text-primary-foreground font-cinzel tracking-wider shadow-lg"
              onClick={() => window.open('https://ankdarppan.com/shop', '_blank')}
            >
              <Sparkles className="w-5 h-5" /> Order Premium Hardcopy
            </Button>
          </div>
        )}

        {/* REPORT */}
        {report && (() => {
          const dobFmt = report.dob.split("-").reverse().join("/");
          const clientName = name || "Client";
          const tone = (t: string): "benefic" | "neutral" | "malefic" =>
            t === "beneficial" || t === "good" ? "benefic" : t === "malefic" || t === "bad" ? "malefic" : "neutral";
          const rel = (n: number, friendly: number[], enemy: number[]) =>
            friendly.includes(n) ? "FRIENDLY" : enemy.includes(n) ? "ENEMY" : "NEUTRAL";
          const relTone = (n: number, friendly: number[], enemy: number[]): "benefic" | "neutral" | "malefic" =>
            friendly.includes(n) ? "benefic" : enemy.includes(n) ? "malefic" : "neutral";

          const remedyNumbers = Array.from(
            new Set([
              ...report.missingNumbers,
              ...report.mobileDigits.filter((d) => MALEFIC_TOTALS.includes(d)),
            ])
          ).sort((a, b) => a - b);

          const idealTotals = report.idealTotals || [1, 3, 5, 6];

          type Page = { title: string; subtitle?: string; content: ReactNode };
          const pages: Page[] = [];
          const add = (title: string, content: ReactNode, subtitle?: string) => {
            pages.push({ title, content, subtitle });
          };

          /* 1 — Overall score */
          add(
            "Overall Compatibility Score",
            <div className="flex flex-col items-center text-center gap-4">
              <ScoreRing score={report.overallScore} size={200} label={scoreLabel(report.overallScore)} idSuffix="-page" />
              <Banner tone={report.overallScore >= 70 ? "benefic" : report.overallScore >= 40 ? "gold" : "malefic"}>
                {scoreLabel(report.overallScore)} Compatibility
              </Banner>
              <p className="mreport-intro" style={{ maxWidth: 460, marginBottom: 0 }}>
                This score evaluates how well your mobile number {report.mobileNumber} aligns with your Moolank ({report.moolank})
                and Bhagyank ({report.bhagyank}).
              </p>
            </div>,
            "How your number resonates with your birth energies"
          );

          /* 2 — Basic analysis */
          add(
            "Basic Number Analysis",
            <div className="mreport-stack">
              <Card>
                <Row label="Mobile Number" val={report.mobileNumber} />
                <Row label="Mobile Total" val={`${report.mobileTotal} → ${report.mobileTotalSingle}`} />
                <Row label="Moolank (Birth Number)" val={`${report.moolank} — ${NUM_DATA[report.moolank]?.planet}`} />
                <Row label="Bhagyank (Destiny Number)" val={`${report.bhagyank} — ${NUM_DATA[report.bhagyank]?.planet}`} />
                <Row label="Total Category" val={report.totalCompatibility.toUpperCase()} />
              </Card>
              <Card tone="gold">
                <div className="flex items-center gap-3 mb-3">
                  <DigitCircle d={report.mobileTotalSingle} size={38} />
                  <h3 className="mreport-cardtitle">Number {report.mobileTotalSingle} Attributes</h3>
                  <StatusTag tone={tone(report.totalCompatibility)} label={report.totalCompatibility} />
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {report.totalAttributes.keywords.map((k) => (
                    <Pill key={k}>{k}</Pill>
                  ))}
                </div>
                <List items={report.totalAttributes.areas} />
              </Card>
            </div>
          );

          /* 3 — Friendship */
          add(
            "Number Friendship Analysis",
            <div className="mreport-grid2">
              {[
                {
                  head: `Moolank ${report.moolank} (${NUM_DATA[report.moolank]?.planet})`,
                  f: report.friendshipAnalysis.moolankFriendly,
                  e: report.friendshipAnalysis.moolankEnemy,
                  n: report.friendshipAnalysis.moolankNeutral,
                  base: "Moolank",
                },
                {
                  head: `Bhagyank ${report.bhagyank} (${NUM_DATA[report.bhagyank]?.planet})`,
                  f: report.friendshipAnalysis.bhagyankFriendly,
                  e: report.friendshipAnalysis.bhagyankEnemy,
                  n: report.friendshipAnalysis.bhagyankNeutral,
                  base: "Bhagyank",
                },
              ].map((b) => (
                <Card key={b.base} tone={relTone(report.mobileTotalSingle, b.f, b.e)}>
                  <p className="mreport-cardlabel" style={{ marginBottom: 12 }}>{b.head}</p>
                  {[
                    { l: "Friendly", nums: b.f, t: "benefic" as const },
                    { l: "Enemy", nums: b.e, t: "malefic" as const },
                    { l: "Neutral", nums: b.n, t: "neutral" as const },
                  ].map((g) => (
                    <div key={g.l} className="flex items-center gap-2 mb-2 flex-wrap">
                      <StatusTag tone={g.t} label={g.l} />
                      <div className="flex gap-1.5 flex-wrap">
                        {g.nums.length ? (
                          g.nums.map((n) => <DigitCircle key={n} d={n} size={26} />)
                        ) : (
                          <span style={{ fontSize: 12, color: "#8b8265" }}>None</span>
                        )}
                      </div>
                    </div>
                  ))}
                  <div style={{ borderTop: "1px solid var(--line)", marginTop: 12, paddingTop: 10, fontSize: 12.5 }}>
                    Mobile total {report.mobileTotalSingle} is{" "}
                    <StatusTag tone={relTone(report.mobileTotalSingle, b.f, b.e)} label={rel(report.mobileTotalSingle, b.f, b.e)} />{" "}
                    to {b.base}.
                  </div>
                </Card>
              ))}
            </div>
          );

          /* 4 — Total category */
          add(
            "Mobile Total Category",
            <div className="mreport-stack">
              <div className="mreport-grid3">
                {[
                  { title: "Beneficial", nums: BENEFICIAL_TOTALS, t: "benefic" as const },
                  { title: "Neutral", nums: NEUTRAL_TOTALS, t: "neutral" as const },
                  { title: "Malefic", nums: MALEFIC_TOTALS, t: "malefic" as const },
                ].map((x) => (
                  <Card key={x.title} tone={x.t}>
                    <StatusTag tone={x.t} label={x.title} />
                    <div className="flex gap-2 flex-wrap mt-3">
                      {x.nums.map((n) => (
                        <span
                          key={n}
                          style={
                            n === report.mobileTotalSingle
                              ? { borderRadius: 999, boxShadow: "0 0 0 3px rgba(184,134,11,0.35)", display: "inline-flex" }
                              : { display: "inline-flex" }
                          }
                        >
                          <DigitCircle d={n} size={32} />
                        </span>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
              <Banner tone={report.totalCompatibility === "beneficial" ? "benefic" : report.totalCompatibility === "malefic" ? "malefic" : "gold"}>
                Your mobile total {report.mobileTotalSingle} falls under the {report.totalCompatibility.toUpperCase()} category.
              </Banner>
            </div>
          );

          /* 5 — Digit pair combinations */
          if (report.pairReadings.length > 0) {
            add(
              "Digit Pair Combinations",
              <div className="mreport-stack">
                {report.pairReadings.map((pr) => {
                  const combo = pr.pair;
                  const isMalefic = ["14", "41", "16", "61", "18", "81", "26", "62", "34", "43", "45", "54", "48", "84", "68", "86"].includes(combo);
                  const isBenefic = ["13", "31", "15", "51", "17", "71", "19", "91", "25", "52", "37", "73", "47", "74", "57", "75"].includes(combo);
                  const toneVal = isMalefic ? "malefic" : isBenefic ? "benefic" : "neutral";

                  return (
                    <Card key={pr.pair} tone={toneVal}>
                      <div className="flex items-center gap-3 mb-3 flex-wrap">
                        <div className="flex gap-1.5">
                          {pr.pair.split("").map((d, i) => (
                            <DigitCircle key={i} d={d} size={32} />
                          ))}
                        </div>
                        <h3 className="mreport-cardtitle">Combination {pr.pair}</h3>
                        <StatusTag tone={toneVal} label={toneVal} />
                      </div>
                      <List items={pr.readings} />
                    </Card>
                  );
                })}
              </div>,
              "Analysis of consecutive digit pairs found in your mobile number"
            );
          }

          /* 6 — Repetitions */
          if (report.repetitions.length > 0) {
            add(
              "Digit Repetition Analysis",
              <div className="mreport-stack">
                {report.repetitions.map((r) => (
                  <Card key={r.digit}>
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <DigitCircle d={r.digit} size={38} />
                      <div>
                        <h3 className="mreport-cardtitle">Number {r.digit} × {r.count}</h3>
                        <p className="mreport-sub">{NUM_DATA[r.digit]?.planet}</p>
                      </div>
                    </div>
                    <List items={r.effects} />
                  </Card>
                ))}
              </div>,
              "Numbers appearing multiple times carry amplified energy"
            );
          }

          /* 7 — Missing number coverage */
          add(
            "Missing Number Coverage",
            report.missingNumbers.length === 0 ? (
              <Card tone="benefic">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6" style={{ color: "var(--benefic)" }} />
                  <h3 className="mreport-cardtitle">No missing numbers in your DOB grid.</h3>
                </div>
              </Card>
            ) : (
              <div className="mreport-grid3">
                {report.missingNumbers.map((n) => {
                  const covered = report.mobileDigits.includes(n);
                  return (
                    <Card key={n} tone={covered ? "benefic" : "malefic"}>
                      <div className="flex items-center gap-3">
                        <DigitCircle d={n} size={36} />
                        <div>
                          <h3 className="mreport-cardtitle" style={{ fontSize: 14 }}>{NUM_DATA[n]?.planet}</h3>
                          <div className="flex items-center gap-1.5 mt-1">
                            {covered ? (
                              <CheckCircle className="w-4 h-4" style={{ color: "var(--benefic)" }} />
                            ) : (
                              <XCircle className="w-4 h-4" style={{ color: "var(--malefic)" }} />
                            )}
                            <StatusTag tone={covered ? "benefic" : "malefic"} label={covered ? "Covered" : "Not covered"} />
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            ),
            "Numbers absent from your DOB grid and whether your mobile covers them"
          );

          /* 8 — Warnings */
          if (report.warnings.length > 0) {
            add(
              "Warnings & Cautions",
              <div className="mreport-stack">
                {report.warnings.map((w, i) => (
                  <Card key={i} tone="malefic">
                    <div className="flex gap-3">
                      <AlertTriangle className="w-5 h-5 shrink-0" style={{ color: "var(--malefic)" }} />
                      <p style={{ margin: 0, fontSize: 13, color: "#4f4a36" }}>{w}</p>
                    </div>
                  </Card>
                ))}
              </div>
            );
          }

          /* 9 — Personalised remedies */
          if (remedyNumbers.length > 0) {
            add(
              "Your Personalised Remedies",
              <div className="mreport-stack">
                {remedyNumbers.map((n) => {
                  const rem = REMEDY_CONFIG[n];
                  if (!rem) return null;
                  const isMissing = report.missingNumbers.includes(n);
                  const isMalefic = report.mobileDigits.includes(n) && MALEFIC_TOTALS.includes(n);
                  const reason = isMissing && isMalefic
                    ? "Missing in your DOB grid and present as a malefic digit in your mobile number."
                    : isMissing
                    ? "Missing in your DOB grid — this energy needs strengthening."
                    : "Present as a malefic digit in your mobile number — this energy needs balancing.";
                  return (
                    <Card key={n} tone="gold">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <DigitCircle d={n} size={38} />
                        <h3 className="mreport-cardtitle">{n} — {rem.planet}</h3>
                        <StatusTag tone={isMissing ? "malefic" : "neutral"} label={isMissing ? "Missing" : "Malefic"} />
                      </div>
                      <p style={{ margin: "0 0 12px", fontSize: 12.5, color: "#77704f" }}>{reason}</p>
                      <div className="mreport-grid2">
                        <Row label="Rudraksha" val={rem.rudraksha} />
                        <Row label="Gemstone" val={rem.gem} />
                        <Row label="Mantra" val={rem.mantra} />
                        <Row label="Lucky Colour" val={rem.colour} />
                      </div>
                      <div className="mt-4">
                        <GoldButton href={rem.productUrl}>Get this Rudraksha →</GoldButton>
                      </div>
                    </Card>
                  );
                })}
                <Banner tone="gold">{REMEDY_NOTE}</Banner>
              </div>,
              "Balancing the energies that are missing or malefic for you"
            );
          }

          /* 10 — How to Fix / Improve Your Number */
          const missingPlanets = report.missingNumbers.map(n => `${n} (${NUM_DATA[n]?.planet})`).join(", ");
          const maleficRepetitions = report.repetitions.filter(r => [4, 7, 8].includes(r.digit)).map(r => r.digit);
          
          add(
            "How to Fix / Improve Your Number",
            <div className="mreport-stack">
              {report.isNumberSuitable ? (
                <Banner tone="benefic">
                  Your number is well-aligned — maintain it
                </Banner>
              ) : (
                <div className="mreport-stack">
                  <Card tone="malefic">
                    <h3 className="mreport-cardtitle mb-3">Actionable Steps to Align Your Mobile Energy</h3>
                    <List items={[
                      `Aim for a beneficial total: Your current total is ${report.mobileTotalSingle}. The most supportive totals for your DOB are ${idealTotals.join(", ")}. Choose or adjust a number that reduces to one of these.`,
                      report.missingNumbers.length > 0 
                        ? `Cover your missing planets: Your birth chart is missing ${missingPlanets}. Prefer a mobile number that includes these digits to balance your grid.`
                        : "Your DOB grid is complete, but ensure your mobile total remains harmonious.",
                      `Avoid malefic patterns: Reduce repetition of digits like 4, 7, and 8. ${maleficRepetitions.length > 0 ? `(You currently have ${maleficRepetitions.join(", ")})` : ""} Avoid malefic internal pairs and extra zeros, especially in the center or at the end.`
                    ]} />
                  </Card>
                  
                  <Card tone="gold">
                    <div className="flex flex-col items-center text-center gap-3">
                      <h3 className="mreport-cardtitle">Want it done for you?</h3>
                      <p style={{ fontSize: 13, color: "#4f4a36" }}>
                        Get a hand-picked Lucky Mobile Number aligned to your DOB — professional Mobile Number Suggestion service.
                      </p>
                      <GoldButton href={BRAND_LINKS.booking}>Get Lucky Number Suggestion →</GoldButton>
                    </div>
                  </Card>
                </div>
              )}
              
              <p style={{ fontSize: 12, color: "#8b8265", textAlign: "center", marginTop: 10 }}>
                To strengthen the weak/missing planet itself, a complementary remedy (Rudraksha / gemstone / mantra) can support you — reply on WhatsApp for a personalised recommendation.
              </p>
            </div>,
            "Practical steps to harmonize your mobile number's numerological vibration"
          );

          /* 11 — Recommendations (Original - kept for values) */
          add(
            "Numerology Recommendations",
            <div className="mreport-stack">
              {report.recommendations.map((r, i) => (
                <Card key={i} tone="benefic">
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 shrink-0" style={{ color: "var(--benefic)" }} />
                    <p style={{ margin: 0, fontSize: 13, color: "#4f4a36" }}>{r}</p>
                  </div>
                </Card>
              ))}
              <Card tone="gold">
                <p className="mreport-cardlabel" style={{ marginBottom: 12 }}>Ideal Mobile Totals For You</p>
                <div className="flex gap-4 flex-wrap">
                  {idealTotals.map((t) => (
                    <div key={t} className="text-center">
                      <DigitCircle d={t} size={44} />
                      <div style={{ fontSize: 11, color: "#77704f", marginTop: 6 }}>{NUMBER_ATTRIBUTES[t]?.keywords[0]}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          );

          /* 11 — Attributes guide */
          add(
            "Number Attributes Guide",
            <div className="mreport-stack">
              {[1, 3, 5, 6, 9].map((n) => {
                const attr = NUMBER_ATTRIBUTES[n];
                return (
                  <Card key={n}>
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <DigitCircle d={n} size={34} />
                      <h3 className="mreport-cardtitle">{NUM_DATA[n]?.planet} — {NUM_DATA[n]?.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {attr?.keywords.map((k) => (
                        <Pill key={k}>{k}</Pill>
                      ))}
                    </div>
                    <List items={attr?.areas || []} />
                  </Card>
                );
              })}
            </div>,
            "Choose your mobile total based on what you want to attract in life"
          );

          /* 12 — Lucky / neutral / unlucky */
          add(
            "Lucky, Unlucky & Neutral Numbers",
            <div className="mreport-stack">
              <div className="mreport-grid3">
                {[
                  { t: "Lucky Numbers", nums: report.luckyNumbers, k: "benefic" as const },
                  { t: "Neutral Numbers", nums: report.neutralNumbers, k: "neutral" as const },
                  { t: "Unlucky Numbers", nums: report.unluckyNumbers, k: "malefic" as const },
                ].map((x) => (
                  <Card key={x.t} tone={x.k}>
                    <StatusTag tone={x.k} label={x.t} />
                    <div className="flex gap-2 flex-wrap mt-3">
                      {x.nums.length ? (
                        x.nums.map((n) => <DigitCircle key={n} d={n} size={32} />)
                      ) : (
                        <span style={{ fontSize: 12, color: "#8b8265" }}>None</span>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
              <Card>
                <Row label="Moolank Planet & Role" val={`${report.moolank} — ${PLANET_ROLE[report.moolank]?.planet} (${PLANET_ROLE[report.moolank]?.role})`} />
                <Row label="Bhagyank Planet & Role" val={`${report.bhagyank} — ${PLANET_ROLE[report.bhagyank]?.planet} (${PLANET_ROLE[report.bhagyank]?.role})`} />
              </Card>
            </div>,
            `Numbers common to your Moolank ${report.moolank} and Bhagyank ${report.bhagyank}`
          );

          /* 13 — Internal combinations */
          if (report.bookPairReadings.length > 0) {
            add(
              "Internal Combinations",
              <div className="mreport-stack">
                {report.bookPairReadings.map((p) => (
                  <Card key={p.pair} tone={tone(p.type)}>
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <div className="flex gap-1.5">
                        {p.pair.split("").map((d, i) => (
                          <DigitCircle key={i} d={d} size={32} />
                        ))}
                      </div>
                      <h3 className="mreport-cardtitle">{p.title}</h3>
                      <StatusTag tone={tone(p.type)} label={p.label} />
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: "#4f4a36" }}>{p.text}</p>
                  </Card>
                ))}
              </div>,
              `Zeros excluded before pairing — pairs: ${report.digitPairs.join(" • ")}`
            );
          }

          /* 14 — Last 4 */
          if (report.last4) {
            const l4 = report.last4;
            add(
              "Last 4 Digits — Deep Analysis",
              <div className="mreport-stack">
                <div className="flex justify-center gap-3">
                  {l4.digits.split("").map((d, i) => (
                    <DigitCircle key={i} d={d} size={46} />
                  ))}
                </div>
                {l4.checks.map((c, i) => (
                  <Card key={i} tone={tone(c.status === "ok" ? "good" : c.status === "bad" ? "bad" : "neutral")}>
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      {c.status === "ok" ? (
                        <CheckCircle className="w-4 h-4" style={{ color: "var(--benefic)" }} />
                      ) : c.status === "bad" ? (
                        <XCircle className="w-4 h-4" style={{ color: "var(--malefic)" }} />
                      ) : (
                        <AlertTriangle className="w-4 h-4" style={{ color: "var(--neutral)" }} />
                      )}
                      <h3 className="mreport-cardtitle" style={{ fontSize: 14 }}>{c.title}</h3>
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: "#4f4a36" }}>{c.detail}</p>
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: "#8b8265", fontStyle: "italic" }}>{c.note}</p>
                  </Card>
                ))}
                <Banner tone="gold">{l4.summary}</Banner>
                <div className="print:hidden">
                  <Link to="/last4-analyzer" className="mreport-btn mreport-btn--ghost">
                    Open the standalone Last 4 Digits Analyzer →
                  </Link>
                </div>
              </div>
            );
          }

          /* 15 — Points to remember */
          add(
            "Points to Remember — Rule Check",
            <div className="mreport-stack">
              {report.pointsToRemember.map((p, i) => (
                <Card key={i} tone={p.status === "pass" ? "benefic" : p.status === "fail" ? "malefic" : "neutral"}>
                  <div className="flex gap-3">
                    {p.status === "pass" ? (
                      <CheckCircle className="w-5 h-5 shrink-0" style={{ color: "var(--benefic)" }} />
                    ) : p.status === "fail" ? (
                      <XCircle className="w-5 h-5 shrink-0" style={{ color: "var(--malefic)" }} />
                    ) : (
                      <AlertTriangle className="w-5 h-5 shrink-0" style={{ color: "var(--neutral)" }} />
                    )}
                    <div>
                      <h3 className="mreport-cardtitle" style={{ fontSize: 14 }}>{p.rule}</h3>
                      <p style={{ margin: "2px 0 0", fontSize: 13, color: "#4f4a36" }}>{p.detail}</p>
                    </div>
                  </div>
                </Card>
              ))}
              <Banner tone={report.isNumberSuitable ? "benefic" : "malefic"}>
                {report.isNumberSuitable
                  ? "This mobile number is suitable for you."
                  : "This mobile number is not fully suitable — see the suggested numbers below."}
              </Banner>
            </div>
          );

          /* 16 — Suggested numbers */
          if (report.suggestions.length > 0) {
            add(
              "Suggested Numbers (Last Six Digits)",
              <div className="mreport-stack">
                {report.suggestions.map((s, i) => (
                  <Card key={s.full} tone="gold">
                    <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                      <div>
                        <p className="mreport-cardlabel">Suggestion {i + 1}</p>
                        <p className="mreport-serif" style={{ fontSize: 24, fontWeight: 700, margin: "4px 0 0", letterSpacing: "0.06em" }}>
                          <span style={{ color: "#8b8265" }}>{s.prefix}</span>
                          <span style={{ color: "var(--gold-deep)" }}>{s.lastSix}</span>
                        </p>
                      </div>
                      <div style={{ textAlign: "right", fontSize: 12, color: "#77704f" }}>
                        <div>Total {s.total} → <strong style={{ color: "var(--gold-deep)" }}>{s.totalSingle}</strong></div>
                        <div style={{ color: "var(--benefic)" }}>{s.goodPairs} benefic • {s.neutralPairs} neutral pairs</div>
                      </div>
                    </div>
                    <List items={s.why} />
                    <div className="flex gap-2 flex-wrap mt-3">
                      {s.pairs.map((p, j) => (
                        <StatusTag key={j} tone={p.type === "good" ? "benefic" : "neutral"} label={p.pair} />
                      ))}
                    </div>
                  </Card>
                ))}
              </div>,
              "Your operator prefix stays intact — only the last six digits are re-designed"
            );
          }

          /* 17 — What's next */
          add(
            "What's Next for You",
            <div className="mreport-stack">
              <div className="mreport-grid2">
                {CROSS_SELL.map((c) => (
                  <Card key={c.title} tone="gold">
                    <h3 className="mreport-cardtitle">{c.title}</h3>
                    <p style={{ margin: "8px 0 12px", fontSize: 13, color: "#4f4a36" }}>{c.desc}</p>
                    <p className="mreport-serif" style={{ fontSize: 26, fontWeight: 700, color: "var(--gold-deep)", margin: "0 0 12px" }}>
                      {c.price}{" "}
                      {c.was && <span style={{ fontSize: 14, color: "#a09a85", textDecoration: "line-through" }}>{c.was}</span>}
                    </p>
                    <GoldButton href={c.url}>{c.cta} →</GoldButton>
                  </Card>
                ))}
              </div>
              <Card>
                <p className="mreport-cardlabel" style={{ marginBottom: 10 }}>Stay Connected</p>
                <p style={{ margin: "0 0 6px", fontSize: 13, color: "#4f4a36" }}>
                  Follow {BRAND_LINKS.instagramHandle} for daily numerology.
                </p>
                <p style={{ margin: "0 0 14px", fontSize: 13, color: "#4f4a36" }}>
                  Questions about this report? WhatsApp us: {BRAND_LINKS.whatsappDisplay}
                </p>
                <div className="flex gap-3 flex-wrap">
                  <GoldButton href={BRAND_LINKS.instagram}>Instagram</GoldButton>
                  <GoldButton href={BRAND_LINKS.whatsapp}>WhatsApp</GoldButton>
                </div>
              </Card>
            </div>,
            "Go deeper with Ank Darppan"
          );

          /* 18 — Referral + testimonials */
          add(
            "Referral & What Our Clients Say",
            <div className="mreport-stack">
              <Banner tone="gold">{REFERRAL_TEXT}</Banner>
              <div className="mreport-stack">
                {TESTIMONIALS.map((t) => (
                  <Card key={t.author}>
                    <p className="mreport-serif" style={{ margin: 0, fontSize: 15, fontStyle: "italic", color: "var(--ink)" }}>
                      “{t.quote}”
                    </p>
                    <p style={{ margin: "8px 0 0", fontSize: 12, color: "#8b8265", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      {t.author} · {t.city}
                    </p>
                  </Card>
                ))}
              </div>
              <Card tone="gold" className="text-center">
                <p style={{ margin: 0, fontSize: 22, letterSpacing: "0.2em", color: "var(--gold)" }}>★★★★★</p>
                <p className="mreport-serif" style={{ margin: "8px 0 14px", fontSize: 16, fontWeight: 700, color: "var(--gold-deep)" }}>
                  1000+ Reports Delivered · 5+ Years
                </p>
                <GoldButton href={BRAND_LINKS.whatsapp}>Talk to us on WhatsApp →</GoldButton>
              </Card>
            </div>
          );

          return (
            <div id="mobile-rpt" ref={reportRef} className="mreport">
              {/* COVER — page 1 */}
              <ReportPage variant="cover" pageNumber={1} clientName={clientName} dob={dobFmt}>
                <Logo className="mreport-coverlogo" />
                <div className="mreport-arch">
                  <img src={hanumanFull.url} alt="Hanuman Ji" />
                </div>
                <p className="mreport-eyebrow">Mobile Number Compatibility Report</p>
                <h1 className="mreport-covername">{clientName}</h1>
                <div className="flex justify-center gap-3 flex-wrap">
                  <Pill>DOB {dobFmt}</Pill>
                  <Pill>{report.mobileNumber}</Pill>
                </div>
                <div className="flex justify-center mt-6">
                  <ScoreRing score={report.overallScore} size={172} label="Score" idSuffix="-cover" />
                </div>
                <div className="mreport-coverstats">
                  <StatChip label="Moolank" value={report.moolank} />
                  <StatChip label="Bhagyank" value={report.bhagyank} />
                  <StatChip label="Mobile Total" value={report.mobileTotalSingle} />
                </div>
                <p className="mreport-tag-line">A personalised numerological analysis of your mobile number.</p>
              </ReportPage>

              {pages.map((p, i) => {
                if (!p.content) return null;
                // If content is an empty array or something that renders nothing, we should handle it.
                // React children can be tricky to detect if they will result in 0 height.
                return (
                  <ReportPage key={p.title} pageNumber={i + 2} clientName={clientName} dob={dobFmt}>
                    <SectionTitle no={i + 1} title={p.title} subtitle={p.subtitle} />
                    <div className="mreport-hairline" />
                    {p.content}
                  </ReportPage>
                );
              })}
            </div>
          );
        })()}
      </main>
    </div>
  );
}