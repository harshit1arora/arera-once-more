import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Zap, TrendingUp, Lock, X, Mail } from "lucide-react";

const DashboardPreview = () => (
  <motion.div
    initial={{ opacity: 0, y: 40, rotateY: -5 }}
    animate={{ opacity: 1, y: 0, rotateY: 0 }}
    transition={{ duration: 0.8, delay: 0.4 }}
    className="relative"
  >
    <div className="shadow-elevated rounded-2xl border-2 border-white/60 bg-white/80 glass-panel overflow-hidden">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border/40 bg-white/40">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-primary/40" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
        </div>
        <div className="flex-1 mx-4">
          <div className="bg-secondary rounded-md px-3 py-1 text-xs text-muted-foreground text-center">
            app.arera.ai/dashboard
          </div>
        </div>
      </div>
      {/* Dashboard content */}
      <div className="p-5 space-y-4 bg-white/60">
        <div className="flex gap-3">
          {[
            { label: "Applications", value: "2,847", icon: TrendingUp, change: "+12%" },
            { label: "Approved", value: "2,134", icon: Shield, change: "75%" },
            { label: "Avg. Time", value: "8.2m", icon: Zap, change: "-94%" },
          ].map((stat) => (
            <div key={stat.label} className="flex-1 rounded-xl border border-border/60 p-3 bg-secondary/30">
              <div className="flex items-center gap-1.5 mb-1">
                <stat.icon size={12} className="text-primary" />
                <span className="text-[10px] text-muted-foreground">{stat.label}</span>
              </div>
              <div className="text-lg font-display font-bold text-foreground">{stat.value}</div>
              <span className="text-[10px] text-green-600 font-medium">{stat.change}</span>
            </div>
          ))}
        </div>
        {/* Mini table */}
        <div className="rounded-xl border border-border/60 overflow-hidden">
          <div className="grid grid-cols-4 gap-2 px-3 py-2 bg-secondary/50 text-[10px] font-medium text-muted-foreground">
            <span>Applicant</span><span>Score</span><span>Status</span><span>Time</span>
          </div>
          {[
            { name: "Ravi K.", score: "782", status: "Approved", time: "4m" },
            { name: "Priya S.", score: "695", status: "Approved", time: "7m" },
            { name: "Amit P.", score: "542", status: "Review", time: "12m" },
          ].map((row) => (
            <div key={row.name} className="grid grid-cols-4 gap-2 px-3 py-2 text-[11px] text-foreground border-t border-border/40">
              <span className="font-medium">{row.name}</span>
              <span>{row.score}</span>
              <span className={row.status === "Approved" ? "text-green-600" : "text-primary"}>{row.status}</span>
              <span className="text-muted-foreground">{row.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    {/* Glow */}
    <div className="absolute -inset-4 -z-10 rounded-3xl bg-primary/5 blur-2xl animate-pulse-glow" />
  </motion.div>
);

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
  <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-background" id="hero">
    {/* Clean Background */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,85,0,0.05),transparent_50%)]" />
    <div className="absolute inset-0 bg-dot-pattern opacity-[0.05]" />

    <div className="container relative z-10 mx-auto px-6 max-w-5xl text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/10 bg-primary/5 mb-8">
          <Zap size={12} className="text-primary fill-primary" />
          <span className="text-[10px] font-black uppercase tracking-widest text-primary">Zero-Latency Underwriting</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-display font-black leading-[0.95] text-foreground mb-8 tracking-tighter">
          Instant Decisions for <br />
          <span className="text-primary">Indian Lending.</span>
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
          The underwriting infrastructure for NBFCs. Analyze bank statements, detect risk, and sanction loans in under 2 minutes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/auth"
            className="w-full sm:w-auto px-10 py-5 bg-primary text-primary-foreground rounded-2xl text-sm font-black uppercase tracking-widest shadow-2xl shadow-primary/40 hover:shadow-primary/60 flex items-center justify-center gap-3 transition-all hover:-translate-y-1 active:scale-95"
          >
            Start Building Now
            <ArrowRight size={18} />
          </Link>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-10 py-5 bg-secondary text-foreground rounded-2xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 border border-border transition-all hover:bg-secondary/80"
          >
            See How It Works
          </a>
        </div>
      </motion.div>

      {/* Simplified Preview */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-20 relative max-w-4xl mx-auto"
      >
        <div className="rounded-[2.5rem] border-[8px] border-secondary/50 bg-background shadow-soft overflow-hidden aspect-video relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
          <DashboardPreview />
        </div>
        
        {/* Floating Trust Signals */}
        <div className="absolute -left-8 top-1/4 p-4 rounded-2xl bg-background border border-border shadow-elevated hidden lg:block animate-float">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                <Shield size={20} className="text-green-600" />
             </div>
             <div className="text-left">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Compliance</p>
                <p className="text-sm font-bold">RBI Guidelines Met</p>
             </div>
          </div>
        </div>

        <div className="absolute -right-8 bottom-1/4 p-4 rounded-2xl bg-background border border-border shadow-elevated hidden lg:block animate-float" style={{ animationDelay: '1s' }}>
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Zap size={20} className="text-primary" />
             </div>
             <div className="text-left">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Speed</p>
                <p className="text-sm font-bold">&lt; 10s Analysis</p>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);
};

export default HeroSection;
