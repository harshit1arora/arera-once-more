import { motion } from "framer-motion";
import { Rocket, Code2, Puzzle } from "lucide-react";

const reasons = [
  {
    icon: Rocket,
    title: "Purpose-built for Indian lending workflows",
    description: "Designed from the ground up for the nuances of the Indian credit ecosystem.",
  },
  {
    icon: Code2,
    title: "Trained on real underwriting logic",
    description: "No generic ML — just battle-tested intelligence that understands how NBFCs actually make decisions.",
  },
  {
    icon: Puzzle,
    title: "Handles edge cases",
    description: "Safely underwrite thin-file users and applicants with informal income using alternative data points.",
  },
];

const WhyAreraSection = () => (
  <section id="why" className="py-24 relative">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block">Why Arera</span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
          Built for India's lending revolution
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group rounded-2xl border border-border/60 bg-card p-8 shadow-card hover:shadow-elevated transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute inset-0 hero-gradient opacity-0 group-hover:opacity-[0.03] transition-opacity" />
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <r.icon size={22} className="text-primary" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">{r.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyAreraSection;
