import { motion } from "framer-motion";
import { Clock, UserX, AlertTriangle } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Slow Approvals",
    description: "Traditional underwriting takes 3–7 business days, causing applicants to abandon mid-process.",
    stat: "3–7 days",
    statLabel: "avg. approval time",
  },
  {
    icon: UserX,
    title: "Manual Verification",
    description: "Teams manually verify KYC documents, income proofs, and credit history — error-prone and costly.",
    stat: "60%",
    statLabel: "manual effort",
  },
  {
    icon: AlertTriangle,
    title: "High Drop-offs",
    description: "Lengthy processes lead to 40%+ applicant drop-off, costing NBFCs lakhs in lost revenue.",
    stat: "40%+",
    statLabel: "drop-off rate",
  },
];

const ProblemSection = () => (
  <section className="py-24 relative overflow-hidden bg-background">
    <div className="absolute inset-0 bg-dot-pattern opacity-20" />
    <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2" />
    <div className="absolute top-1/4 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]" />

    <div className="container mx-auto px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block">The Problem</span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
          Lending is stuck in the past
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          NBFCs lose crores annually to outdated processes that frustrate borrowers and inflate costs.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {problems.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group rounded-2xl glass-panel p-8 hover:bg-white/80 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
              <p.icon size={22} className="text-primary group-hover:animate-pulse" />
            </div>
            <h3 className="text-lg font-display font-semibold text-foreground mb-2">{p.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.description}</p>
            <div className="pt-4 border-t border-border/60">
              <span className="text-2xl font-display font-bold text-foreground">{p.stat}</span>
              <span className="text-xs text-muted-foreground ml-2">{p.statLabel}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;
