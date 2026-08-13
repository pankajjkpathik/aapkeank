import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Smartphone, CheckCircle, Sparkles, Star, Quote, ArrowRight, ShieldCheck, Gift, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import ankLogo from "@/assets/ank-darppan-logo.png";

const TESTIMONIALS = [
  {
    name: "Rajesh Kumar",
    text: "I was skeptical, but the mobile compatibility report was eye-opening. Changed my number and noticed a positive shift in my business calls.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    text: "The report is so detailed! It covers everything from planet friendship to lucky totals. Worth every penny.",
    rating: 5
  },
  {
    name: "Amit Patel",
    text: "Ank Darppan's analysis is the most accurate I've found. The suggestions for the last six digits were very helpful.",
    rating: 5
  }
];

const INCLUDED_FEATURES = [
  "Moolank & Bhagyank Compatibility",
  "Internal Digit Pair Analysis",
  "Lucky & Unlucky Number Guide",
  "Mobile Total Planetary Analysis",
  "Rule Checklist (Points to Remember)",
  "Last 4 Digits Deep Dive",
  "Personalized Last 6 Digits Suggestions",
  "Vedic Numerology Remedies"
];

export default function MobileLandingPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-primary selection:text-primary-foreground">
      {/* HEADER - Minimal */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-primary/10 py-4">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={ankLogo} alt="Ank Darppan" className="w-10 h-10 rounded-full border border-primary/30" />
            <div>
              <span className="font-cinzel font-bold text-primary tracking-wider text-sm block leading-tight">Ank Darppan</span>
              <span className="text-muted-foreground text-[10px] tracking-[0.3em] font-cinzel">AAPKE ANK</span>
            </div>
          </Link>
          <Link to="/mobile-compatibility">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-cinzel text-xs tracking-widest px-6">
              GET MY REPORT
            </Button>
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src={heroBg} alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A] via-transparent to-[#0F172A]" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-cinzel tracking-widest mb-6">
              <Sparkles className="w-3.5 h-3.5" /> VEDIC MOBILE NUMEROLOGY
            </div>
            <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-gradient-gold mb-6 leading-tight">
              Is Your Mobile Number <br /> Blocking Your Success?
            </h1>
            <p className="text-lg md:text-xl text-slate-400 font-cormorant mb-10 max-w-2xl mx-auto">
              Your mobile number vibrates with energy every second. Discover if it aligns with your cosmic blueprint or creates hidden obstacles in your career, relationships, and health.
            </p>
            <Link to="/mobile-compatibility">
              <Button size="lg" className="bg-gradient-to-r from-primary to-gold-dim hover:scale-105 transition-transform text-primary-foreground font-cinzel text-lg tracking-widest py-8 px-10 shadow-gold">
                GET MY MOBILE COMPATIBILITY REPORT <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WHAT THE REPORT TELLS YOU */}
      <section className="py-20 px-6 bg-[#0B1222]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-white mb-4">What This Report Tells You</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Cosmic Harmony",
                desc: "Learn how your mobile number total resonates with your Moolank (Birth Number) and Bhagyank (Destiny Number).",
                icon: Star
              },
              {
                title: "Internal Vibrations",
                desc: "Deep dive into every digit pair within your number to uncover hidden patterns that affect your daily life.",
                icon: Smartphone
              },
              {
                title: "Actionable Remedies",
                desc: "If your number is incompatible, get specific suggestions for a new 'Last 6 Digits' to fix the energy.",
                icon: ShieldCheck
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-primary/30 transition-colors"
              >
                <item.icon className="w-10 h-10 text-primary mb-6" />
                <h3 className="text-xl font-cinzel font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 font-cormorant text-lg">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PREVIEW SECTION */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-white mb-4">Inside the Masterpiece Report</h2>
            <p className="text-slate-400 font-cormorant text-lg">A comprehensive 15+ page analysis of your mobile vibration</p>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-2xl shadow-primary/5 group">
            <div className="aspect-video bg-slate-800 flex items-center justify-center">
              <div className="text-center p-12">
                <Smartphone className="w-20 h-20 text-primary/20 mx-auto mb-4 group-hover:scale-110 transition-transform duration-500" />
                <p className="text-primary/40 font-cinzel tracking-widest text-sm">PREMIUM VEDIC REPORT PREVIEW</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] to-transparent opacity-60" />
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
              <div>
                <p className="text-white font-cinzel font-bold text-xl">15+ Analysis Sections</p>
                <p className="text-primary/80 font-cormorant italic text-lg">Designed for clarity and cosmic insight</p>
              </div>
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-[#0F172A] bg-slate-700 overflow-hidden">
                    <div className="w-full h-full bg-primary/20" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="py-20 px-6 bg-[#0B1222]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-white mb-8">What's Included</h2>
            <div className="space-y-4">
              {INCLUDED_FEATURES.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span className="text-slate-300 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="p-8 rounded-3xl glass-gold border-primary/30 relative">
            <div className="absolute -top-4 -right-4 bg-accent text-white px-4 py-2 rounded-lg font-cinzel text-xs tracking-widest shadow-lg animate-bounce">
              SAWAN SPECIAL
            </div>
            <h3 className="text-2xl font-cinzel font-bold text-primary mb-6 text-center">Exclusive Offer</h3>
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="text-slate-400 line-through text-lg">Regular Price: ₹2,100</div>
              <div className="text-5xl font-bold text-white">₹501</div>
              <div className="px-6 py-4 rounded-xl bg-primary/10 border border-primary/20 w-full">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-cinzel tracking-wider text-slate-300">Follower Discount</span>
                  <span className="text-emerald-400 font-bold">15% OFF</span>
                </div>
                <div className="p-3 bg-black/40 rounded border border-dashed border-primary/40 text-primary font-mono text-xl tracking-[0.3em]">
                  FOLLOWER
                </div>
                <p className="text-[10px] text-slate-500 mt-2 italic text-center uppercase tracking-widest">
                  Use this coupon at checkout
                </p>
              </div>
              <Link to="/mobile-compatibility" className="w-full">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-cinzel py-6 text-lg tracking-widest mt-4">
                  REDEEM OFFER NOW
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-white mb-4">What Our Clients Say</h2>
            <p className="text-slate-400 font-cormorant text-lg">Trusted by thousands of people worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-900/30 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-primary/20 mb-4" />
                  <p className="text-slate-300 italic font-cormorant text-lg mb-6 leading-relaxed">"{t.text}"</p>
                </div>
                <div className="font-cinzel text-sm text-primary tracking-widest">{t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6 bg-gradient-to-b from-[#0F172A] to-black relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-white mb-6">Ready to align your number <br /> with your destiny?</h2>
          <p className="text-slate-400 font-cormorant text-xl mb-10">
            Stop guessing and start vibrating on the right frequency today.
          </p>
          <Link to="/mobile-compatibility">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-cinzel text-lg tracking-widest py-8 px-12 shadow-gold rounded-full">
              GET MY REPORT NOW
            </Button>
          </Link>
          <p className="mt-8 text-slate-500 text-xs font-cinzel tracking-[0.2em] flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4" /> SECURE PAYMENT • 100% CONFIDENTIAL
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-slate-800 text-center">
        <img src={ankLogo} alt="Ank Darppan" className="w-12 h-12 mx-auto rounded-full border border-primary/20 mb-4 opacity-60" />
        <p className="font-cinzel text-primary text-sm font-bold tracking-widest">Ank Darppan</p>
        <p className="text-slate-500 text-xs mt-2 font-cormorant">Aapke Ank • Your Numbers, Your Destiny</p>
        <div className="flex justify-center gap-6 mt-8 text-[10px] text-slate-600 font-cinzel tracking-widest">
          <Link to="/" className="hover:text-primary transition-colors">HOME</Link>
          <Link to="/mobile-compatibility" className="hover:text-primary transition-colors">MOBILE REPORT</Link>
          <button className="hover:text-primary transition-colors">TERMS</button>
          <button className="hover:text-primary transition-colors">PRIVACY</button>
        </div>
        <p className="text-slate-700 text-[10px] mt-8">© {new Date().getFullYear()} Ank Darppan. All rights reserved.</p>
      </footer>
    </div>
  );
}