import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Smartphone, Heart, Type, BookOpen, Gem, Grid3X3, Shield, LogOut, CreditCard, User, Zap, Star, Layout, PenTool } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroAsset from "@/assets/hero-vedic-v2.png.asset.json";
import logoPremium from "@/assets/logo-branding.png.asset.json";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";

const SERVICES = [
  {
    title: "Lo Shu Grid",
    subtitle: "Vedic Numerology Report",
    description: "Complete personality analysis with Lo Shu Grid, planes of expression, missing numbers, and life path guidance.",
    icon: Grid3X3,
    path: "/loshu-grid",
    gradient: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/20",
    delay: 0.1,
  },
  {
    title: "Mobile Compatibility",
    subtitle: "Number Vibration Analysis",
    description: "Discover if your mobile number harmonizes with your birth energy. Get lucky number suggestions.",
    icon: Smartphone,
    path: "/mobile-compatibility",
    gradient: "from-blue-500 to-cyan-500",
    glow: "shadow-blue-500/20",
    delay: 0.2,
  },
  {
    title: "Marriage Compatibility",
    subtitle: "Partner Harmony Score",
    description: "Analyze cosmic compatibility between two souls using Moolank, Bhagyank, elements, and Kua groups.",
    icon: Heart,
    path: "/marriage-compatibility",
    gradient: "from-rose-500 to-pink-600",
    glow: "shadow-rose-500/20",
    delay: 0.3,
  },
  {
    title: "Name Compatibility",
    subtitle: "Chaldean Name Analysis",
    description: "Unlock the hidden power of your name. Get correction suggestions aligned with your destiny.",
    icon: Type,
    path: "/name-compatibility",
    gradient: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/20",
    delay: 0.4,
  },
  {
    title: "Lal Kitab",
    subtitle: "Predictions & Remedies",
    description: "Powerful planetary remedies from the ancient Red Book. Unlock upayas for prosperity and peace.",
    icon: BookOpen,
    path: "/lal-kitab",
    gradient: "from-red-500 to-orange-500",
    glow: "shadow-red-500/20",
    delay: 0.5,
  },
  {
    title: "Crystal & Gem Guide",
    subtitle: "Rudraksha • Crystals • Gems",
    description: "Personalized healing stone recommendations aligned with your cosmic vibrations and chakras.",
    icon: Gem,
    path: "/crystal-gem",
    gradient: "from-emerald-500 to-teal-500",
    glow: "shadow-emerald-500/20",
    delay: 0.6,
  },
  {
    title: "Last 4 Digits Analyzer",
    subtitle: "Quick Mobile Pair Reading",
    description: "Instantly read the three internal pairs, planetary digits and repetition patterns of any last-4 digits.",
    icon: Smartphone,
    path: "/last4-analyzer",
    gradient: "from-cyan-500 to-blue-500",
    glow: "shadow-cyan-500/20",
    delay: 0.7,
  },
];

export default function Home() {
  const { user, isAdmin } = useAuth();

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  return (
    <div className="min-h-screen bg-background relative">
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-float opacity-50" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[100px] animate-float opacity-50" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/[0.05] rounded-full blur-[150px]" />
        
        {/* Sacred Geometry Pattern Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ 
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23B8860B' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
               backgroundSize: '120px 120px'
             }} 
        />
      </div>

      {/* NAV */}
      <header className="border-b border-border/30 glass sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoPremium.url} alt="Ank Darppan" className="w-12 h-12 object-contain" />
            <div>
              <span className="font-cinzel font-bold text-primary tracking-wider text-sm block leading-tight">Ank Darppan</span>
              <span className="text-muted-foreground text-[10px] tracking-[0.3em] font-cinzel">AAPKE ANK</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/pricing">
              <Button size="sm" variant="ghost" className="gap-1.5 text-primary hover:text-primary hover:bg-primary/10 text-xs">
                <CreditCard className="w-3.5 h-3.5" /> Pricing
              </Button>
            </Link>
            {user ? (
              <>
                <Link to="/account">
                  <Button size="sm" variant="ghost" className="gap-1.5 text-muted-foreground hover:text-primary text-xs">
                    <User className="w-3.5 h-3.5" /> Account
                  </Button>
                </Link>
                {isAdmin && (
                  <Link to="/admin">
                    <Button size="sm" variant="ghost" className="gap-1.5 text-muted-foreground hover:text-primary text-xs">
                      <Shield className="w-3.5 h-3.5" /> Admin
                    </Button>
                  </Link>
                )}
                <Button size="sm" variant="ghost" onClick={handleLogout} className="gap-1.5 text-muted-foreground hover:text-primary text-xs">
                  <LogOut className="w-3.5 h-3.5" /> Logout
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button size="sm" variant="outline" className="gap-1.5 border-primary/30 text-primary hover:bg-primary/10 text-xs font-cinzel">
                  <User className="w-3.5 h-3.5" /> Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 relative z-10">
        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative rounded-[2.5rem] overflow-hidden mb-12 shadow-xl border border-primary/10"
        >
          {/* Main Background Image */}
          <div className="relative h-[450px] sm:h-[600px]">
            <img 
              src={heroAsset.url} 
              alt="Ank Darppan Vedic Numerology" 
              className="w-full h-full object-cover object-center"
            />
            {/* Subtle bottom fade to blend with the white page background */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/40 to-transparent" />
            
            
            {/* Animated particles/stars overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-primary/40 rounded-full"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    opacity: [0.2, 1, 0.2],
                    scale: [1, 1.5, 1],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 4,
                    repeat: Infinity,
                    delay: Math.random() * 5,
                  }}
                />
              ))}
            </div>

            {/* CTA Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 sm:pb-20 px-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-lg"
              >
                <Link to="/loshu-grid" className="w-full sm:w-1/2">
                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white font-cinzel tracking-widest text-xs h-12 shadow-lg shadow-primary/20 rounded-full">
                    GET FREE REPORT
                  </Button>
                </Link>
                <Link to="/pricing" className="w-full sm:w-1/2">
                  <Button size="lg" variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary/5 font-cinzel tracking-widest text-xs h-12 bg-white/40 backdrop-blur-sm rounded-full">
                    VIEW PREMIUM PLANS
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* KEY BENEFITS SECTION */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Precise Vedic Algorithms",
              desc: "Calculations based on authentic ancient scriptures and Lo Shu logic.",
              icon: Zap,
              color: "text-amber-600"
            },
            {
              title: "Premium PDF Reports",
              desc: "Beautifully designed 30+ page reports ready for print or sharing.",
              icon: Layout,
              color: "text-blue-600"
            },
            {
              title: "Remedial Solutions",
              desc: "Personalized gemstone, Rudraksha, and Lal Kitab remedies.",
              icon: Star,
              color: "text-rose-600"
            },
            {
              title: "Name & Signature Correction",
              desc: "Optimize your personal vibration for success and harmony.",
              icon: PenTool,
              color: "text-emerald-600"
            }
          ].map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx, duration: 0.8 }}
              className="text-center p-4"
            >
              <div className={`w-12 h-12 ${benefit.color} mx-auto mb-4 bg-white shadow-sm rounded-full flex items-center justify-center border border-primary/10`}>
                <benefit.icon className="w-6 h-6" />
              </div>
              <h4 className="font-cinzel font-bold text-foreground text-sm mb-2 uppercase tracking-wider">{benefit.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed font-cormorant">{benefit.desc}</p>
            </motion.div>
          ))}
        </section>

        {/* SERVICES HEADING */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-primary/60 font-cinzel text-xs tracking-[0.4em] mb-2">OUR SERVICES</p>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-foreground">Choose Your Reading</h2>
          <p className="text-muted-foreground font-cormorant text-lg mt-2">Each report is a gateway to self-discovery</p>
        </motion.div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SERVICES.map((svc) => (
            <motion.div
              key={svc.path}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: svc.delay, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <Link to={svc.path} className="block h-full">
                <div className={`h-full rounded-2xl border border-primary/20 bg-white/80 backdrop-blur-lg p-6 
                  hover:border-primary/50 transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(184,134,11,0.2)] ${svc.glow} group cursor-pointer overflow-hidden relative shadow-sm`}>
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${svc.gradient} flex items-center justify-center mb-4 
                    group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <svc.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-cinzel font-bold text-foreground text-lg mb-1">{svc.title}</h3>
                  <p className="text-primary/70 font-cinzel text-[10px] tracking-[0.2em] uppercase mb-3">{svc.subtitle}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{svc.description}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-primary text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <Sparkles className="w-3.5 h-3.5" /> Generate Report →
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* FOOTER */}
        <div className="border-t border-border/30 pt-8 pb-6 text-center">
          <img src={logoPremium.url} alt="Ank Darppan" className="w-16 h-16 mx-auto object-contain mb-3" />
          <p className="font-cinzel text-primary text-sm font-bold tracking-wider">Ank Darppan</p>
          <p className="text-muted-foreground text-xs mt-1 font-cormorant text-base">Aapke Ank • Your Numbers, Your Destiny</p>
          <p className="text-muted-foreground/50 text-[10px] mt-4">© {new Date().getFullYear()} Ank Darppan. All rights reserved.</p>
        </div>
      </main>
    </div>
  );
}
