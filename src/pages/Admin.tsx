import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, LogOut, BarChart3, FileText, Users, ArrowLeft, Loader2, Trash2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import ankLogo from "@/assets/ank-darppan-logo.png";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const StatusBadge = ({ status, count }: { status: string; count: number }) => (
  <div className={cn(
    "flex items-center gap-2 px-3 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wider",
    status === 'active' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500" : "bg-amber-500/10 border-amber-500/20 text-amber-500"
  )}>
    <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", status === 'active' ? "bg-emerald-500" : "bg-amber-500")} />
    {status}: {count}
  </div>
);

interface ReportRecord {
  id: string;
  client_name: string;
  report_type: string;
  dob: string;
  created_at: string;
  data: any;
}

interface SubscriptionRecord {
  id: string;
  user_id: string;
  plan_type: string;
  status: string;
  profiles: { email: string; full_name: string | null };
}

const REPORT_TYPE_LABELS: Record<string, string> = {
  loshu_grid: "Lo Shu Grid",
  mobile: "Mobile Compatibility",
  marriage: "Marriage Compatibility",
  name: "Name Compatibility",
  lal_kitab: "Lal Kitab",
  crystal_gem: "Crystal & Gem",
};

export default function Admin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [reports, setReports] = useState<ReportRecord[]>([]);
  const [subscriptions, setSubscriptions] = useState<SubscriptionRecord[]>([]);
  const [stats, setStats] = useState({ total: 0, byType: {} as Record<string, number> });

  useEffect(() => {
    async function checkAuth() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) { navigate("/login"); return; }

      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id);
      const isAdmin = roles?.some((r: any) => r.role === "admin");
      if (!isAdmin) { navigate("/login"); return; }

      setUser(session.user);
      await Promise.all([loadReports(), loadSubscriptions()]);
      setLoading(false);
    }
    checkAuth();
  }, [navigate]);

  async function loadReports() {
    const { data } = await supabase.from("generated_reports").select("*").order("created_at", { ascending: false }).limit(100);
    const reps = (data || []) as ReportRecord[];
    setReports(reps);
    const byType: Record<string, number> = {};
    reps.forEach(r => { byType[r.report_type] = (byType[r.report_type] || 0) + 1; });
    setStats({ total: reps.length, byType });
  }

  async function loadSubscriptions() {
    const { data } = await supabase.from("subscriptions").select("*, profiles:user_id(email, full_name)");
    setSubscriptions((data || []) as any);
  }

  async function updateSubscriptionStatus(id: string, status: string) {
    await supabase.from("subscriptions").update({ status }).eq("id", id);
    await loadSubscriptions();
  }

  async function deleteReport(id: string) {
    await supabase.from("generated_reports").delete().eq("id", id);
    setReports(prev => prev.filter(r => r.id !== id));
    setStats(prev => ({ ...prev, total: prev.total - 1 }));
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/");
  }

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-background relative">
      <header className="border-b border-border/30 glass sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary text-xs"><ArrowLeft className="w-3.5 h-3.5" /> Home</Link>
            <span className="text-border">|</span>
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-cinzel font-bold text-primary tracking-wider text-sm">Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground text-xs">{user?.email}</span>
            <Button size="sm" variant="ghost" onClick={handleLogout} className="gap-1.5 text-muted-foreground hover:text-primary text-xs">
              <LogOut className="w-3.5 h-3.5" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        <Tabs defaultValue="reports" className="w-full">
            <TabsList className="mb-8 w-full justify-start glass-gold">
              <TabsTrigger value="reports" className="px-6">Reports</TabsTrigger>
              <TabsTrigger value="subscriptions" className="px-6">Subscription Requests</TabsTrigger>
            </TabsList>

          <TabsContent value="reports">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="glass-gold rounded-xl p-5 text-center">
                <BarChart3 className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                <p className="text-muted-foreground text-xs">Total Reports</p>
              </div>
              <div className="glass-gold rounded-xl p-5 text-center">
                <FileText className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{Object.keys(stats.byType).length}</p>
                <p className="text-muted-foreground text-xs">Report Types</p>
              </div>
            </div>
            <div className="glass-gold rounded-xl p-6">
              <h3 className="font-cinzel font-bold text-foreground mb-4">Recent Reports</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/30">
                      <th className="text-left py-2 px-3 text-muted-foreground text-xs uppercase tracking-wider">Client</th>
                      <th className="text-left py-2 px-3 text-muted-foreground text-xs uppercase tracking-wider">Type</th>
                      <th className="text-right py-2 px-3 text-muted-foreground text-xs uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.map(r => (
                      <tr key={r.id} className="border-b border-border/20">
                        <td className="py-2.5 px-3 text-foreground">{r.client_name}</td>
                        <td className="py-2.5 px-3"><span className="text-primary text-xs font-medium">{REPORT_TYPE_LABELS[r.report_type] || r.report_type}</span></td>
                        <td className="py-2.5 px-3 text-right">
                          <Button size="sm" variant="ghost" onClick={() => deleteReport(r.id)} className="text-destructive h-7 w-7 p-0"><Trash2 className="w-3.5 h-3.5" /></Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="subscriptions">
            <div className="glass-gold rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-cinzel font-bold text-foreground">Incoming Subscription Requests</h3>
                <div className="flex gap-2">
                  <StatusBadge status="pending" count={subscriptions.filter(s => s.status === 'pending').length} />
                  <StatusBadge status="active" count={subscriptions.filter(s => s.status === 'active').length} />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/30">
                      <th className="text-left py-3 px-4 text-muted-foreground text-xs uppercase tracking-wider">User</th>
                      <th className="text-left py-3 px-4 text-muted-foreground text-xs uppercase tracking-wider">Plan Details</th>
                      <th className="text-left py-3 px-4 text-muted-foreground text-xs uppercase tracking-wider">Status</th>
                      <th className="text-right py-3 px-4 text-muted-foreground text-xs uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscriptions.map(s => (
                      <tr key={s.id} className="border-b border-border/10 hover:bg-primary/5 transition-colors group">
                        <td className="py-4 px-4">
                          <div className="flex flex-col">
                            <span className="text-foreground font-medium">{s.profiles?.full_name || 'No Name'}</span>
                            <span className="text-xs text-muted-foreground">{s.profiles?.email}</span>
                            <span className="text-[10px] text-muted-foreground opacity-50">ID: {s.user_id.slice(0, 8)}...</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-3.5 h-3.5 text-primary/50" />
                            <span className="capitalize font-cinzel text-xs tracking-wider text-primary">{s.plan_type} Plan</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={cn(
                            "text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-tighter shadow-sm",
                            s.status === 'active' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 
                            s.status === 'pending' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                            'bg-muted text-muted-foreground'
                          )}>
                            {s.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {s.status === 'pending' && (
                              <Button 
                                size="sm" 
                                onClick={() => updateSubscriptionStatus(s.id, 'active')}
                                className="h-8 px-4 text-[10px] uppercase tracking-widest bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20"
                              >
                                Approve
                              </Button>
                            )}
                            {s.status === 'active' && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => updateSubscriptionStatus(s.id, 'pending')}
                                className="h-8 px-3 text-[10px] uppercase tracking-widest border-amber-500/30 text-amber-500 hover:bg-amber-500/10"
                              >
                                Suspend
                              </Button>
                            )}
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              onClick={() => {
                                if (confirm("Delete this subscription record?")) {
                                  supabase.from("subscriptions").delete().eq("id", s.id).then(() => loadSubscriptions());
                                }
                              }}
                              className="h-8 w-8 p-0 text-destructive/50 hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {subscriptions.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-12 text-center text-muted-foreground font-cormorant text-lg italic">
                          No subscription requests found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
