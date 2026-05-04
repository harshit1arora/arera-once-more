import { motion } from "framer-motion";
import { Upload, Zap, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "1. Connect Data",
    description: "Upload a bank statement PDF or connect via Account Aggregator in seconds.",
    color: "bg-blue-500/10 text-blue-600"
  },
  {
    icon: Zap,
    title: "2. Real-time Analysis",
    description: "Our engine processes thousands of data points to detect risk and verify income.",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: ShieldCheck,
    title: "3. Instant Decision",
    description: "Get a deterministic approval, rejection, or limit recommendation immediately.",
    color: "bg-green-500/10 text-green-600"
  }
];

const QuickStartSection = () => {
  return (
    <section className="py-24 bg-secondary/20" id="how-it-works">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-black tracking-tight mb-4">Go from Data to Decision in <span className="text-primary">Under 2 Minutes.</span></h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-medium">
            Frictionless onboarding for your lending team. No complex setups, just clean underwriting infrastructure.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector lines (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2 hidden md:block z-0" />
          
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 bg-background border border-border p-8 rounded-[2.5rem] shadow-soft hover:shadow-elevated transition-all group"
            >
              <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <step.icon size={28} />
              </div>
              <h3 className="text-xl font-black mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-medium">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickStartSection;
