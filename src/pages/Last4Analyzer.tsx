import { useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { analyzeLast4, type Last4Analysis } from "@/lib/last4Analyzer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, ArrowLeft, Smartphone, Hash } from "lucide-react";
import { Link } from "react-router-dom";

const typeStyles: Record<string, string> = {
  good: "border-emerald-800/40 bg-emerald-950/30",
  neutral: "border-amber-800/40 bg-amber-950/30",
  bad: "border-red-800/40 bg-red-950/30",
};
const typeText: Record<string, string> = {
  good: "text-emerald-400",
  neutral: "text-amber-400",
  bad: "text-red-400",
};
const statusText: Record<string, string> = {
  ok: "text-emerald-400",
  caution: "text-amber-400",
  bad: "text-red-400",
};

export default function Last4Analyzer() {
  const [digits, setDigits] = useState("");
  const [err, setErr] = useState("");
  const [result, setResult] = useState<Last4Analysis | null>(null);

  async function run() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      setErr("Please login to use the Advanced Mobile Analyzer.");
      return;
    }

    try {
      setResult(analyzeLast4(digits));
      setErr("");
    } catch (e) {
      setErr((e as Error).message);
      setResult(null);
    }
  }

  return (
    <div className="min-h-screen bg-background relative">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-mystic/5 rounded-full blur-[100px]" />
      </div>

      <header className="border-b border-border/30 glass sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors text-xs">
              <ArrowLeft className="w-3.5 h-3.5" /> Home
            </Link>
            <span className="text-border">|</span>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
              <Hash className="w-4 h-4 text-primary" />
            </div>
            <span className="font-cinzel font-bold text-primary tracking-wider text-sm">Last 4 Digits Analyzer</span>
          </div>
          <Link to="/mobile-compatibility">
            <Button size="sm" variant="ghost" className="gap-1 text-muted-foreground hover:text-primary text-xs">
              <Smartphone className="w-3.5 h-3.5" /> Full Mobile Report
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <p className="text-primary/80 font-cinzel text-xs tracking-[0.4em] mb-2">ANK DARPPAN</p>
          <h1 className="font-cinzel text-2xl sm:text-4xl font-bold text-gradient-gold mb-2">Advanced Mobile Numerology Analyzer</h1>
          <p className="text-muted-foreground font-cormorant text-lg max-w-xl mx-auto">
            Enter the last four digits of a mobile number to read its three internal pairs, planetary
            digits and repetition patterns — book classification first, Chaldean layer where the book is silent.
          </p>
        </motion.div>

        <div className="glass-gold rounded-2xl p-6 mb-8">
          <Label className="text-xs font-medium mb-1.5 block text-muted-foreground uppercase tracking-wider">Last 4 Digits *</Label>
          <div className="flex gap-3 flex-col sm:flex-row">
            <Input
              value={digits}
              inputMode="numeric"
              maxLength={4}
              placeholder="e.g. 6449"
              onChange={e => setDigits(e.target.value.replace(/\D/g, ""))}
              onKeyDown={e => e.key === "Enter" && run()}
              className="bg-muted/30 border-border/50 focus:border-primary/50 text-lg tracking-[0.5em] font-cinzel"
            />
            <Button onClick={run} className="gap-2 bg-gradient-to-r from-primary to-gold-dim text-primary-foreground font-cinzel tracking-wider px-8">
              <Sparkles className="w-4 h-4" /> Analyze
            </Button>
          </div>
          {err && <p className="text-sm text-destructive mt-3">{err}</p>}
        </div>

        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="glass rounded-2xl p-6 text-center">
              <div className="flex justify-center gap-3 mb-3">
                {result.digits.split("").map((d, i) => (
                  <div key={i} className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center font-cinzel font-bold text-xl text-primary">{d}</div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">Internal pairs: <span className="text-primary font-cinzel">{result.pairs.join("  •  ")}</span></p>
            </div>

            <section>
              <h2 className="font-cinzel text-sm tracking-widest text-primary mb-3 uppercase">Internal Pair Readings</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {result.pairReadings.map((p, i) => (
                  <div key={i} className={`rounded-xl border p-4 ${typeStyles[p.type]}`}>
                    <div className="font-cinzel text-2xl font-bold text-primary mb-1">{p.pair}</div>
                    <div className={`text-[10px] uppercase tracking-wider font-semibold mb-2 ${typeText[p.type]}`}>{p.label}</div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">{p.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{p.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-cinzel text-sm tracking-widest text-primary mb-3 uppercase">Pattern Checks</h2>
              <div className="space-y-2">
                {result.checks.map((c, i) => (
                  <div key={i} className="rounded-xl border border-border/30 bg-muted/20 p-4">
                    <div className={`text-xs font-bold uppercase tracking-wide mb-1 ${statusText[c.status]}`}>{c.title}</div>
                    <p className="text-sm text-muted-foreground">{c.detail}</p>
                    <p className="text-xs text-muted-foreground/70 mt-1 italic">{c.note}</p>
                  </div>
                ))}
                {result.repeated.map(r => (
                  <div key={r.digit} className="rounded-xl border border-amber-800/40 bg-amber-950/20 p-4">
                    <div className="text-xs font-bold uppercase tracking-wide mb-1 text-amber-400">Repeated {r.digit} — {r.count} occurrences</div>
                    <p className="text-xs text-muted-foreground">{r.note}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-cinzel text-sm tracking-widest text-primary mb-3 uppercase">Digit-by-Digit Planetary Reading</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {result.digitReadings.map((d, i) => (
                  <div key={i} className="rounded-xl border border-border/30 bg-muted/20 p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center font-cinzel font-bold text-primary">{d.digit}</div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{d.planet}</div>
                        <div className="text-xs text-muted-foreground">{d.core}</div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{d.book}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="glass-gold rounded-2xl p-6">
              <h2 className="font-cinzel text-sm tracking-widest text-primary mb-3 uppercase">Summary</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{result.summary}</p>
            </section>
          </motion.div>
        )}
      </main>
    </div>
  );
}
