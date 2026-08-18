import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, CreditCard, Shield, Sparkles, LogOut, CheckCircle2, Clock, Zap, AlertTriangle, Calendar, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import ankLogo from "@/assets/ank-darppan-logo.png";
import { format } from "date-fns";

export default function Account() {
  const { user, subscription, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="text-center glass-gold p-8 rounded-3xl max-w-md w-full">
          <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="font-cinzel text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground mb-6 font-cormorant text-lg">Please login to manage your subscription.</p>
          <Link to="/login" className="w-full">
            <Button className="w-full font-cinzel tracking-widest uppercase">Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const handleSupportClick = () => {
    window.open(`https://wa.me/919999999999?text=I need help with my ${subscription?.plan_type || ''} subscription on Ank Darppan`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/20">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-mystic/5 rounded-full blur-[100px]" />
      </div>

      <header className="border-b border-border/30 glass sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <ArrowLeft className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            <div className="flex items-center gap-3">
              <img src={ankLogo} alt="Ank Darppan" className="w-8 h-8 rounded-full border border-primary/30 bg-white" />
              <span className="font-cinzel font-bold text-primary tracking-wider text-sm">Ank Darppan</span>
            </div>
          </Link>
          <Button size="sm" variant="ghost" onClick={handleLogout} className="font-cinzel text-xs tracking-widest uppercase gap-2">
            <LogOut className="w-3.5 h-3.5" /> Logout
          </Button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12 relative z-10">
        <div className="mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-cinzel text-xs tracking-[0.5em] mb-4 uppercase">My Account</p>
            <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-gradient-gold mb-2">
              Subscription Management
            </h1>
            <p className="text-muted-foreground font-cormorant text-xl">
              View your status and manage your cosmic access.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* User Info */}
          <Card className="md:col-span-1 p-6 glass-gold border-primary/20">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4 border border-primary/20 shadow-inner">
                <User className="w-10 h-10 text-primary" />
              </div>
              <h2 className="font-cinzel font-bold text-lg mb-1 break-all">{user.email}</h2>
              <div className="flex items-center gap-2 text-xs font-cinzel tracking-wider text-primary/60 uppercase">
                {isAdmin ? (
                  <span className="bg-primary/20 px-2 py-0.5 rounded border border-primary/30">Admin</span>
                ) : (
                  <span className="bg-muted px-2 py-0.5 rounded border border-border/50 text-muted-foreground">Member</span>
                )}
              </div>
            </div>
            
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="w-4 h-4 text-primary/60" />
                <span className="text-muted-foreground">Joined {format(new Date(user.created_at), 'MMM dd, yyyy')}</span>
              </div>
            </div>
          </Card>

          {/* Subscription Status */}
          <Card className="md:col-span-2 p-8 glass-gold border-primary/30 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Sparkles className="w-24 h-24 text-primary" />
            </div>

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h3 className="font-cinzel text-xs tracking-[0.3em] text-primary/60 uppercase mb-2">Current Plan</h3>
                  <div className="flex items-center gap-3">
                    <h2 className="font-cinzel text-3xl font-bold capitalize">
                      {subscription?.plan_type || "No Active Plan"}
                    </h2>
                    {subscription?.status === 'active' ? (
                      <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/20 uppercase tracking-widest">
                        Active
                      </span>
                    ) : (
                      <span className="bg-amber-500/10 text-amber-500 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-500/20 uppercase tracking-widest">
                        Pending Approval
                      </span>
                    )}
                  </div>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
              </div>

              {subscription ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-muted/20 border border-border/30">
                      <p className="text-[10px] font-cinzel tracking-widest text-muted-foreground uppercase mb-1">Status</p>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <p className="text-sm font-bold capitalize">{subscription.status}</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-muted/20 border border-border/30">
                      <p className="text-[10px] font-cinzel tracking-widest text-muted-foreground uppercase mb-1">Renewal/Expiry</p>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary/60" />
                        <p className="text-sm font-bold">
                          {subscription.current_period_end ? format(new Date(subscription.current_period_end), 'MMM dd, yyyy') : "Lifetime"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      variant="outline" 
                      className="flex-1 font-cinzel tracking-widest uppercase border-primary/30 text-primary hover:bg-primary/5"
                      onClick={() => window.location.href = "/pricing"}
                    >
                      Change Plan
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="flex-1 font-cinzel tracking-widest uppercase text-muted-foreground hover:text-destructive hover:bg-destructive/5"
                      onClick={handleSupportClick}
                    >
                      Cancel Subscription
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <AlertTriangle className="w-12 h-12 text-amber-500/40 mx-auto mb-4" />
                  <p className="text-muted-foreground font-cormorant text-lg mb-6">
                    You don't have an active subscription. Unlock premium features today.
                  </p>
                  <Link to="/pricing">
                    <Button className="w-full sm:w-auto px-10 bg-gradient-to-r from-primary to-gold-dim hover:brightness-110 font-cinzel tracking-widest uppercase">
                      Upgrade Now
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Support Footer */}
        <div className="mt-12 p-6 rounded-2xl border border-border/40 bg-muted/10 text-center">
          <h4 className="font-cinzel text-sm font-bold mb-2 tracking-wider">Need Assistance?</h4>
          <p className="text-muted-foreground text-sm font-cormorant mb-4">
            Our team is here to help with your subscription or any technical issues.
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            className="font-cinzel text-xs tracking-widest uppercase gap-2"
            onClick={handleSupportClick}
          >
            <Phone className="w-3.5 h-3.5" /> Contact Support
          </Button>
        </div>
      </main>

      <footer className="mt-20 border-t border-border/30 py-8 text-center bg-card/30">
        <img src={ankLogo} alt="Ank Darppan" className="w-10 h-10 mx-auto rounded-full border border-primary/20 mb-3" />
        <p className="font-cinzel text-primary text-xs font-bold tracking-widest uppercase">Ank Darppan</p>
      </footer>
    </div>
  );
}
