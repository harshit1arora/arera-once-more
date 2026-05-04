import { motion } from "framer-motion";
import { Upload, ScanSearch, BarChart3, CheckCircle2 } from "lucide-react";

const steps = [
  { icon: Upload, title: "Submit Details", description: "Applicant submits KYC documents and loan application via API or web form." },
  { icon: ScanSearch, title: "AI Verifies Documents", description: "Automated OCR, liveness detection, and document fraud checks in seconds." },
  { icon: BarChart3, title: "Credit & Eligibility", description: "ML models compute credit score, risk profile, and loan eligibility instantly." },
  { icon: CheckCircle2, title: "Instant Decision", description: "Approve, reject, or flag — sanction letter generated automatically." },
];

const HowItWorksSection = () => (
  <section id="how-it-works" className="py-24 relative">
    <div className="absolute inset-0 gradient-warm" />
    <div className="container mx-auto px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block">How It Works</span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
          From application to decision in 4 steps
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-4 gap-0 max-w-5xl mx-auto relative">
        {/* Connector line */}
        <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-border z-0" />

        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="relative z-10 flex flex-col items-center text-center px-4"
          >
            <div className="w-24 h-24 rounded-2xl bg-card border border-border/60 shadow-card flex items-center justify-center mb-5">
              <step.icon size={32} className="text-primary" />
            </div>
            <span className="text-xs font-semibold text-primary mb-2">Step {i + 1}</span>
            <h3 className="text-base font-display font-semibold text-foreground mb-2">{step.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
