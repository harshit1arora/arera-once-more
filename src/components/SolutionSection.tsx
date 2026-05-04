import { motion } from "framer-motion";
import { ScanFace, Brain, Settings2, FileCheck } from "lucide-react";

const features = [
  {
    icon: ScanFace,
    title: "AI KYC Verification",
    description: "Instant Aadhaar, PAN & bank statement verification with OCR and liveness detection.",
  },
  {
    icon: Brain,
    title: "Credit Scoring Engine",
    description: "ML-powered bureau + alternative data scoring for thin-file and new-to-credit borrowers.",
  },
  {
    icon: Settings2,
    title: "Underwriting Rules Engine",
    description: "Configure custom policies with a no-code builder. Version, test, and deploy in minutes.",
  },
  {
    icon: FileCheck,
    title: "Instant Sanction Generation",
    description: "Auto-generate sanction letters, agreements, and compliance documents instantly.",
  },
];

const SolutionSection = () => (
  <section id="solution" className="py-24 relative overflow-hidden">
    <div className="absolute inset-0 stripe-pattern" />
    <div className="container mx-auto px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block">The Solution</span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
          Automate 80% of loan operations
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Arera replaces manual processes with intelligent automation — from application to disbursement.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative rounded-2xl border border-border/60 bg-card p-8 shadow-card hover:shadow-elevated transition-all duration-300"
          >
            <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl hero-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
              <f.icon size={22} className="text-primary" />
            </div>
            <h3 className="text-lg font-display font-semibold text-foreground mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SolutionSection;
