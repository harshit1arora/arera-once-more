import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";

const comparisons = [
  { feature: "Loan Approval Time", traditional: "3–7 days", arera: "<15 minutes", areraWins: true },
  { feature: "KYC Verification", traditional: "Manual, 2–4 hours", arera: "AI-automated, <30 seconds", areraWins: true },
  { feature: "Credit Scoring", traditional: "Bureau-only, limited", arera: "Bureau + alternative data ML", areraWins: true },
  { feature: "Underwriting Rules", traditional: "Hardcoded, weeks to change", arera: "No-code builder, deploy in minutes", areraWins: true },
  { feature: "Applicant Drop-off", traditional: "40%+ abandonment", arera: "<10% with instant decisions", areraWins: true },
  { feature: "Operational Cost", traditional: "₹800–1,200 per application", arera: "₹150–300 per application", areraWins: true },
  { feature: "Integration Time", traditional: "3–6 months", arera: "<1 week via API", areraWins: true },
  { feature: "Scalability", traditional: "Linear (add more staff)", arera: "Handles 10x volume, same cost", areraWins: true },
  { feature: "Compliance Updates", traditional: "Manual policy changes", arera: "Auto-updated rule templates", areraWins: true },
  { feature: "Fraud Detection", traditional: "Basic rule-based", arera: "ML-powered anomaly detection", areraWins: true },
];

const ComparisonSection = () => (
  <section id="compare" className="py-24 relative bg-secondary/10 overflow-hidden">
    <div className="absolute inset-0 bg-dot-pattern opacity-30" />
    <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block font-accent">Compare</span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
          Traditional Systems vs Arera AI
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto font-accent text-sm">
          See why leading NBFCs are switching to AI-powered underwriting.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto rounded-2xl border-2 border-white/60 bg-white/70 glass-panel shadow-elevated overflow-hidden relative z-10"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/60">
                <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground font-accent w-1/3">Capability</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground font-accent w-1/3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                    Traditional Systems
                  </div>
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold font-accent w-1/3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-gradient font-bold">Arera AI</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row, i) => (
                <tr key={row.feature} className={`border-b border-border/30 ${i % 2 === 0 ? "bg-secondary/10" : ""}`}>
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{row.feature}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
                        <X size={10} className="text-destructive" />
                      </div>
                      <span className="text-sm text-muted-foreground">{row.traditional}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <Check size={10} className="text-green-600" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{row.arera}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ComparisonSection;
