import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, Star, Zap, Infinity, ArrowLeft, X, User, Mail, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Link, useNavigate } from "react-router-dom";
import ankLogo from "@/assets/ank-darppan-logo.png";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const PLANS = [
  {
    name: "Monthly",
    price: "₹999",
    period: "month",
    description: "Perfect for a single intensive reading session.",
    features: [
      "Unlimited Lo Shu Grid Reports",
      "Full Mobile Compatibility Analysis",
      "Standard PDF Exports",
      "Basic Name Correction Suggestions",
      "Lal Kitab Basic Remedies",
    ],
    gradient: "from-blue-500/10 to-cyan-500/10",
    border: "border-blue-500/20",
    buttonVariant: "outline" as const,
  },
  {
    name: "Yearly",
    price: "₹7,999",
    period: "year",
    description: "Our most popular plan for continuous guidance.",
    features: [
      "Everything in Monthly",
      "20% Discount included",
      "Premium Flagship Marriage Reports",
      "Priority PDF Generation",
      "Advance Lal Kitab Remedies",
      "Crystal & Gemstone Mastery Guide",
    ],
    gradient: "from-primary/20 to-gold-dim/20",
    border: "border-primary/50",
    popular: true,
    buttonVariant: "default" as const,
  },
  {
    name: "Lifetime",
    price: "₹19,999",
    period: "one-time",
    description: "The ultimate cosmic blueprint for life.",
    features: [
      "Everything in Yearly",
      "Unlimited Access Forever",
      "Early Access to New Reports",
      "Direct Admin Support",
      "Commercial Report Usage License",
      "Exclusive Vedic Masterclasses",
    ],
    gradient: "from-violet-500/10 to-purple-600/10",
    border: "border-violet-500/20",
    buttonVariant: "outline" as const,
  },
];

const COMPARISON_FEATURES = [
  { name: "Unlimited Lo Shu Grid Reports", monthly: true, yearly: true, lifetime: true },
  { name: "Full Mobile Compatibility Analysis", monthly: true, yearly: true, lifetime: true },
  { name: "Standard PDF Exports", monthly: true, yearly: true, lifetime: true },
  { name: "Basic Name Correction Suggestions", monthly: true, yearly: true, lifetime: true },
  { name: "Lal Kitab Basic Remedies", monthly: true, yearly: true, lifetime: true },
  { name: "Premium Flagship Marriage Reports", monthly: false, yearly: true, lifetime: true },
  { name: "Priority PDF Generation", monthly: false, yearly: true, lifetime: true },
  { name: "Advance Lal Kitab Remedies", monthly: false, yearly: true, lifetime: true },
  { name: "Crystal & Gemstone Mastery Guide", monthly: false, yearly: true, lifetime: true },
  { name: "Unlimited Access Forever", monthly: false, yearly: false, lifetime: true },
  { name: "Early Access to New Reports", monthly: false, yearly: false, lifetime: true },
  { name: "Direct Admin Support", monthly: false, yearly: false, lifetime: true },
  { name: "Commercial Report Usage License", monthly: false, yearly: false, lifetime: true },
  { name: "Exclusive Vedic Masterclasses", monthly: false, yearly: false, lifetime: true },
];

export default function Pricing() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<typeof PLANS[0] | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: user?.email || "",
    paymentPreference: "upi"
  });

  const handleSelectPlan = (plan: typeof PLANS[0]) => {
    if (!user) {
      navigate("/login?redirect=pricing");
      return;
    }
    setSelectedPlan(plan);
    setFormData(prev => ({ ...prev, email: user.email || "" }));
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedPlan) return;

    setIsSubmitting(true);
    try {
      // Update profile name if provided and not already set
      if (formData.name) {
        await supabase
          .from("profiles")
          .update({ full_name: formData.name } as any)
          .eq("id", user.id);
      }

      // Create a pending subscription request
      const { error } = await supabase.from("subscriptions" as any).upsert({
        user_id: user.id,
        plan_type: selectedPlan.name.toLowerCase(),
        status: 'pending',
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });

      if (error) throw error;

      toast({
        title: "Request Received",
        description: `Your ${selectedPlan.name} plan request has been submitted.`,
      });

      // Redirect to WhatsApp for manual activation with all details
      const message = `Namaste! I've requested the ${selectedPlan.name} plan for Ank Darppan.\n\nDetails:\nName: ${formData.name}\nEmail: ${formData.email}\nPayment Preference: ${formData.paymentPreference.toUpperCase()}`;
      window.open(`https://wa.me/919999999999?text=${encodeURIComponent(message)}`, '_blank');
      
      setSelectedPlan(null);
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: err.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (

    <div className="min-h-screen bg-background relative selection:bg-primary/20">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-mystic/5 rounded-full blur-[100px]" />
      </div>

      <header className="border-b border-border/30 glass sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <ArrowLeft className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            <div className="flex items-center gap-3">
              <img src={ankLogo} alt="Ank Darppan" className="w-8 h-8 rounded-full border border-primary/30 bg-white" />
              <span className="font-cinzel font-bold text-primary tracking-wider text-sm">Ank Darppan</span>
            </div>
          </Link>
          <Link to="/login?redirect=pricing">
            <Button size="sm" variant="ghost" className="font-cinzel text-xs tracking-widest uppercase">Login</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-16 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-cinzel text-xs tracking-[0.5em] mb-4">MEMBERSHIP PLANS</p>
            <h1 className="font-cinzel text-4xl sm:text-6xl font-bold text-gradient-gold mb-6">
              Invest in Your Destiny
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto font-cormorant text-xl">
              Choose the membership that aligns with your spiritual journey. 
              Get unrestricted access to all premium numerology reports and remedies.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Card className={cn(
                "relative h-full flex flex-col p-8 bg-card/50 backdrop-blur-md border-2 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group",
                plan.border,
                plan.popular && "scale-105 z-10 bg-gradient-to-b from-card to-primary/5 shadow-xl shadow-primary/10"
              )}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-gold-dim text-primary-foreground text-[10px] font-bold py-1 px-4 rounded-full tracking-[0.2em] uppercase shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="font-cinzel text-xl font-bold mb-2 tracking-widest">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm font-cormorant italic h-10">{plan.description}</p>
                </div>

                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-4xl font-bold font-cinzel">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">/ {plan.period}</span>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-sm">
                      <div className="mt-1 w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-primary" />
                      </div>
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="w-full">
                  <Button 
                    variant={plan.buttonVariant}
                    className={cn(
                      "w-full py-6 font-cinzel tracking-widest uppercase transition-all duration-300",
                      plan.popular ? "bg-gradient-to-r from-primary to-gold-dim hover:brightness-110" : "hover:bg-primary/10"
                    )}
                    onClick={() => handleSelectPlan(plan)}
                  >
                    Select Plan
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}

        </div>

        {/* Plan Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <h2 className="font-cinzel text-3xl font-bold text-primary mb-4">Compare Features</h2>
            <p className="text-muted-foreground font-cormorant text-lg italic">
              A detailed breakdown of our membership benefits
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border/30 glass">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-muted/30">
                  <th className="p-6 font-cinzel text-xs tracking-[0.2em] text-muted-foreground uppercase border-b border-border/30">Feature</th>
                  <th className="p-6 font-cinzel text-xs tracking-[0.2em] text-muted-foreground uppercase border-b border-border/30 text-center">Monthly</th>
                  <th className="p-6 font-cinzel text-xs tracking-[0.2em] text-primary uppercase border-b border-border/30 text-center bg-primary/5 font-bold">Yearly</th>
                  <th className="p-6 font-cinzel text-xs tracking-[0.2em] text-muted-foreground uppercase border-b border-border/30 text-center">Lifetime</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_FEATURES.map((feature, idx) => (
                  <tr key={feature.name} className={cn("transition-colors hover:bg-muted/20", idx % 2 === 0 ? "bg-transparent" : "bg-muted/10")}>
                    <td className="p-5 font-cormorant text-base border-b border-border/10">
                      {feature.name}
                    </td>
                    <td className="p-5 border-b border-border/10 text-center">
                      {feature.monthly ? (
                        <Check className="w-5 h-5 text-green-500 mx-auto" />
                      ) : (
                        <span className="text-muted-foreground/30">—</span>
                      )}
                    </td>
                    <td className="p-5 border-b border-border/10 text-center bg-primary/5">
                      {feature.yearly ? (
                        <Check className="w-5 h-5 text-primary mx-auto" />
                      ) : (
                        <span className="text-muted-foreground/30">—</span>
                      )}
                    </td>
                    <td className="p-5 border-b border-border/10 text-center">
                      {feature.lifetime ? (
                        <Check className="w-5 h-5 text-primary mx-auto" />
                      ) : (
                        <span className="text-muted-foreground/30">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Zap, title: "Instant Access", desc: "Generate reports immediately after subscription" },
            { icon: Star, title: "Premium Quality", desc: "High-resolution A4 PDF exports for all modules" },
            { icon: Infinity, title: "Unlimited Usage", desc: "No daily limits on report generation" },
            { icon: Sparkles, title: "Future Updates", desc: "Access to all new numerology calculators" },
          ].map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border border-border/40 bg-muted/20 text-center"
            >
              <benefit.icon className="w-8 h-8 text-primary mx-auto mb-4" />
              <h4 className="font-cinzel text-sm font-bold mb-2 tracking-wider">{benefit.title}</h4>
              <p className="text-muted-foreground text-xs leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Checkout Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPlan(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg overflow-hidden"
            >
              <Card className="border-2 border-primary/30 shadow-2xl bg-card">
                <div className="p-6 border-b border-border/30 flex items-center justify-between bg-muted/30">
                  <div>
                    <h2 className="font-cinzel text-xl font-bold tracking-wider">Complete Request</h2>
                    <p className="text-sm text-muted-foreground font-cormorant italic">Plan: {selectedPlan.name} ({selectedPlan.price})</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedPlan(null)}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                <form onSubmit={handleSubmitRequest} className="p-8 space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-cinzel text-xs tracking-widest uppercase">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="name"
                          placeholder="Enter your name"
                          className="pl-10"
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-cinzel text-xs tracking-widest uppercase">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          disabled
                          className="pl-10 bg-muted/20"
                          value={formData.email}
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="font-cinzel text-xs tracking-widest uppercase">Payment Preference</Label>
                      <RadioGroup 
                        value={formData.paymentPreference} 
                        onValueChange={(val) => setFormData(prev => ({ ...prev, paymentPreference: val }))}
                        className="grid grid-cols-2 gap-4"
                      >
                        <div>
                          <RadioGroupItem value="upi" id="upi" className="peer sr-only" />
                          <Label
                            htmlFor="upi"
                            className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                          >
                            <CreditCard className="mb-2 h-6 w-6" />
                            <span className="font-cinzel text-[10px] tracking-widest uppercase">UPI / GPay</span>
                          </Label>
                        </div>
                        <div>
                          <RadioGroupItem value="card" id="card" className="peer sr-only" />
                          <Label
                            htmlFor="card"
                            className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                          >
                            <CreditCard className="mb-2 h-6 w-6" />
                            <span className="font-cinzel text-[10px] tracking-widest uppercase">Cards / Bank</span>
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      className="w-full py-6 font-cinzel tracking-[0.2em] uppercase text-sm"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Submitting..." : "Submit & Pay on WhatsApp"}
                    </Button>
                    <p className="text-[10px] text-center text-muted-foreground mt-4 font-cormorant">
                      By submitting, you agree to our terms. Payment is verified manually via WhatsApp.
                    </p>
                  </div>
                </form>
              </Card>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="border-t border-border/30 pt-12 pb-8 text-center bg-card/30">
        <img src={ankLogo} alt="Ank Darppan" className="w-12 h-12 mx-auto rounded-full border border-primary/20 mb-4" />
        <p className="font-cinzel text-primary text-sm font-bold tracking-wider">Ank Darppan</p>
        <p className="text-muted-foreground text-sm mt-2 font-cormorant">Your Journey into Vedic Numerology starts here.</p>
        <div className="mt-8 flex justify-center gap-6 text-xs text-muted-foreground font-cinzel tracking-widest uppercase">
          <Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          <Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link to="#" className="hover:text-primary transition-colors">Contact Support</Link>
        </div>
      </footer>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}