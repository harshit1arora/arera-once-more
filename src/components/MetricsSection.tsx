import { motion } from "framer-motion";

const metrics = [
  { value: "<15 min", label: "Approval time", description: "From application to sanction" },
  { value: "70%", label: "Cost reduction", description: "In underwriting operations" },
  { value: "+15%", label: "Conversion boost", description: "With faster decisioning" },
  { value: "99.9%", label: "Uptime SLA", description: "Enterprise-grade reliability" },
];

const MetricsSection = () => (
  <section id="metrics" className="py-24 relative overflow-hidden">
    <div className="absolute inset-0 gradient-dark" />
    <div className="absolute inset-0 stripe-pattern opacity-20" />

    <div className="container mx-auto px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block">Impact</span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary-foreground mb-4">
          Numbers that speak for themselves
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center p-8 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 backdrop-blur-sm"
          >
            <div className="text-4xl sm:text-5xl font-display font-bold text-gradient mb-2">{m.value}</div>
            <div className="text-sm font-semibold text-primary-foreground mb-1">{m.label}</div>
            <div className="text-xs text-primary-foreground/60">{m.description}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MetricsSection;
