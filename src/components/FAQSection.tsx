import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does it take to integrate Arera APIs?",
    answer: "Most engineering teams are up and running in our sandbox environment within a few hours. A full production rollout typically takes under a week thanks to our intuitive SDKs and comprehensive documentation.",
  },
  {
    question: "Does Arera handle RBI compliance?",
    answer: "Yes. Our underwriting sandbox and KYC engines are designed to be strictly aligned with RBI's latest digital lending guidelines. We automatically manage consent logs, data localization, and audit trails so your compliance team doesn't have to.",
  },
  {
    question: "Can we use our own custom underwriting logic?",
    answer: "Absolutely. Our Rules Engine features a dynamic no-code builder where your risk team can hardcode custom guardrails alongside our ML-powered alternative data scores. You have full control over the risk thresholds.",
  },
  {
    question: "What happens if a bureau is down?",
    answer: "Arera features built-in fallback mechanisms. If a primary bureau (like CIBIL) times out, we instantly pivot to a secondary bureau (like Experian) or lean on our alternative data models to ensure your approval flow doesn't hang.",
  },
  {
    question: "How secure is user data?",
    answer: "We utilize bank-grade AES-256 encryption for data at rest and TLS 1.3 for data in transit. We maintain a strict zero-data-retention policy for PII beyond the lifecycle required by regulations or your explicit configuration.",
  },
];

const FAQSection = () => (
  <section id="faq" className="py-24 relative overflow-hidden bg-background">
    <div className="absolute inset-0 bg-dot-pattern opacity-30" />
    <div className="absolute top-[30%] left-[-20%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />

    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block font-accent">FAQ</span>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
          Got questions? We've got answers.
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto font-accent text-sm">
          Everything you need to know about the product and billing.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <div className="rounded-3xl border-2 border-white/60 bg-white/70 glass-panel shadow-elevated p-6 sm:p-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
          <Accordion type="single" collapsible className="w-full relative z-10 space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="border border-border/60 rounded-xl px-4 bg-white/50 hover:bg-white/90 transition-colors data-[state=open]:bg-white/90 data-[state=open]:shadow-soft"
              >
                <AccordionTrigger className="text-left font-display font-semibold hover:no-underline hover:text-primary transition-colors py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-accent leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </motion.div>
    </div>
  </section>
);

export default FAQSection;
