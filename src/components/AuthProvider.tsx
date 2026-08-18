import { useEffect, useState, createContext, useContext } from "react";
import { supabase } from "@/integrations/supabase/client";
import { type User } from "@supabase/supabase-js";

type Subscription = {
  plan_type: 'monthly' | 'yearly' | 'lifetime';
  status: string;
  current_period_end: string | null;
};

type AuthContextType = {
  user: User | null;
  subscription: Subscription | null;
  loading: boolean;
  isAdmin: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  subscription: null,
  loading: true,
  isAdmin: false,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchSubscriptionAndRole(session.user.id);
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription: authListener } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        if (currentUser) {
          fetchSubscriptionAndRole(currentUser.id);
        } else {
          setSubscription(null);
          setIsAdmin(false);
          setLoading(false);
        }
      }
    );

    return () => {
      authListener.unsubscribe();
    };
  }, []);

  async function fetchSubscriptionAndRole(userId: string) {
    try {
      // Cast to any to bypass temporary type issues before auto-generation
      const [subResult, roleResult] = await Promise.all([
        (supabase.from("subscriptions" as any).select("*").eq("user_id", userId) as any).maybeSingle(),
        supabase.from("user_roles").select("role").eq("user_id", userId)
      ]);

      if (subResult.data) {
        setSubscription(subResult.data as Subscription);
      } else {
        setSubscription(null);
      }

      setIsAdmin(roleResult.data?.some((r: any) => r.role === "admin") ?? false);
    } catch (err) {
      console.error("Error fetching auth data:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthContext.Provider value={{ user, subscription, loading, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
