import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { useQuery } from "@tanstack/react-query";
import { apiWithAuth, parseResponse } from "@/lib/api-client";

const DashboardSection = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['public-portfolio-analytics'],
    queryFn: async () => {
      try {
        const res = await apiWithAuth("/v1/analytics/portfolio");
        return await parseResponse(res);
      } catch {
        // If not authenticated, return empty data gracefully
        return { volume30Days: [], riskDistribution: [], healthMetrics: { approvalRate: 0, avgDecisionTimeMs: 0 }, totalDisbursalYtd: 0 };
      }
    }
  });

  const areaData = data?.volume30Days || [];
  const riskData = data?.riskDistribution || [];
  const stats = data?.healthMetrics || {};
  const totalVolume = data?.totalDisbursalYtd || 0;

  return (
    <section className="py-24 relative overflow-hidden bg-secondary/30">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.15]" />
      <div className="absolute top-0 right-[20%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-[20%] w-[400px] h-[400px] bg-green-500/5 rounded-full blur-[100px]" />
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block">Product</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
            A dashboard built for lending teams
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Monitor applications, risk scores, and approvals in real time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto rounded-3xl border-2 border-white/60 bg-white/70 glass-panel shadow-elevated overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
          {/* Top bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 bg-white/40 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg hero-gradient flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-[10px]">A</span>
              </div>
              <span className="font-display font-semibold text-sm text-foreground">Arera Dashboard</span>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1 rounded-md bg-secondary text-xs text-muted-foreground">Live Data</div>
            </div>
          </div>

          <div className="p-6 grid lg:grid-cols-5 gap-6 relative z-10">
            <div className="lg:col-span-3 space-y-6">
              <div className="rounded-xl border border-border/60 p-4">
                <h4 className="text-sm font-semibold text-foreground mb-4">Application Volume</h4>
                <div className="h-[200px] w-full">
                  {isLoading ? (
                    <div className="h-full w-full bg-secondary/10 animate-pulse rounded-lg" />
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={areaData}>
                        <defs>
                          <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(16, 90%, 55%)" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="hsl(16, 90%, 55%)" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                        <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220, 10%, 46%)" />
                        <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 10%, 46%)" />
                        <Tooltip />
                        <Area type="monotone" dataKey="applications" stroke="hsl(16, 90%, 55%)" fill="url(#colorApps)" strokeWidth={2} />
                        <Area type="monotone" dataKey="approved" stroke="hsl(142, 71%, 45%)" fill="transparent" strokeWidth={2} strokeDasharray="4 4" />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-border/60 p-4">
                <h4 className="text-sm font-semibold text-foreground mb-4">Risk Score Distribution</h4>
                <div className="h-[160px] w-full">
                  {isLoading ? (
                    <div className="h-full w-full bg-secondary/10 animate-pulse rounded-lg" />
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={riskData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                        <XAxis dataKey="range" tick={{ fontSize: 11 }} stroke="hsl(220, 10%, 46%)" />
                        <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 10%, 46%)" />
                        <Tooltip />
                        <Bar dataKey="count" fill="hsl(16, 90%, 55%)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              {[
                { label: "Active Applications", value: areaData.reduce((s:any,c:any)=>s+(c.applications||0), 0), change: "Live" },
                { label: "Approval Rate", value: `${(stats.approvalRate || 0).toFixed(1)}%`, change: "System Metric" },
                { label: "Avg. Decision Time", value: stats.avgDecisionTimeMs > 0 ? `${(stats.avgDecisionTimeMs / 1000).toFixed(1)}s` : 'N/A', change: "Latency" },
                { label: "Disbursal Volume", value: `₹${(totalVolume / 10000000).toFixed(2)} Cr`, change: "YTD" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-border/60 p-4 bg-secondary/20">
                  <span className="text-xs text-muted-foreground">{s.label}</span>
                  <div className="text-2xl font-display font-bold text-foreground mt-1">
                    {isLoading ? "---" : s.value}
                  </div>
                  <span className="text-xs text-primary font-medium uppercase tracking-widest text-[9px]">{s.change}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardSection;
