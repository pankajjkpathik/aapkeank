import { useAuth } from "./AuthProvider";
import { Link, Navigate } from "react-router-dom";
import { Lock, CreditCard, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const ReportAccessGuard = ({ children }: { children: React.ReactNode }) => {
  const { user, subscription, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
          <p className="font-cinzel text-primary tracking-widest text-sm">Validating Access...</p>
        </div>
      </div>
    );
  }

  // Admins always have access
  if (isAdmin) return <>{children}</>;

  // If not logged in, redirect to login with return path
  if (!user) {
    return <Navigate to="/login" />;
  }

  // If logged in but no active subscription, show paywall
  if (!subscription || subscription.status !== 'active') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-mystic/5 rounded-full blur-[100px]" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full glass-gold rounded-3xl p-8 text-center relative z-10"
        >
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-10 h-10 text-primary" />
          </div>
          
          <h2 className="font-cinzel text-3xl font-bold text-gradient-gold mb-4 uppercase tracking-widest">
            Cosmic Access Restricted
          </h2>
          
          <p className="text-muted-foreground font-cormorant text-xl mb-8">
            This premium numerology module is reserved for our members. 
            Choose a plan to unlock your full cosmic blueprint and detailed remedies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/pricing" className="flex-1">
              <Button className="w-full gap-2 py-6 bg-gradient-to-r from-primary to-gold-dim hover:brightness-110 text-primary-foreground font-cinzel tracking-wider shadow-lg">
                <CreditCard className="w-5 h-5" /> View Plans
              </Button>
            </Link>
            <Link to="/" className="flex-1">
              <Button variant="outline" className="w-full py-6 border-primary/30 text-primary hover:bg-primary/5 font-cinzel tracking-wider">
                Back to Home
              </Button>
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-primary/60 text-xs font-cinzel tracking-[0.2em] uppercase">
            <Sparkles className="w-4 h-4" /> Trusted by 10,000+ Seekers
          </div>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
};
