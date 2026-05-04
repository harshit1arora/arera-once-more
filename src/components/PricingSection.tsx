import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const features = [
  { name: "AI KYC Verification", starter: true, growth: true, enterprise: true },
  { name: "Credit Scoring Engine", starter: true, growth: true, enterprise: true },
  { name: "Monthly API Calls", starter: "5,000", growth: "50,000", enterprise: "Unlimited" },
  { name: "Underwriting Rules Engine", starter: false, growth: true, enterprise: true },
  { name: "Custom Rule Builder", starter: false, growth: true, enterprise: true },
  { name: "Instant Sanction Generation", starter: false, growth: true, enterprise: true },
  { name: "Bureau Integration (CIBIL, Experian)", starter: false, growth: true, enterprise: true },
  { name: "Alternative Data Scoring", starter: false, growth: false, enterprise: true },
  { name: "White-label Dashboard", starter: false, growth: false, enterprise: true },
  { name: "Dedicated Account Manager", starter: false, growth: false, enterprise: true },
  { name: "Custom ML Model Training", starter: false, growth: false, enterprise: true },
  { name: "On-premise Deployment", starter: false, growth: false, enterprise: true },
  { name: "SLA Guarantee (99.9%)", starter: false, growth: false, enterprise: true },
  { name: "Priority Support", starter: "Email", growth: "Email + Slack", enterprise: "24/7 Phone + Slack" },
];

const plans = [
  {
    name: "Developer",
    price: "₹0",
    period: "forever",
    description: "For builders and YC partners testing the infrastructure.",
    features: [
      "1,000 API calls /mo",
      "Deterministic Decision Engine",
      "Explainable AI Reasoning",
      "Developer Sandbox Access"
    ],
    cta: "Get API Key",
    popular: false,
  },
  {
    name: "Production",
    price: "₹49,999",
    period: "/month",
    description: "For NBFCs scaling their lending operations.",
    features: [
      "Unlimited API calls",
      "Custom Rule Builder",
      "Bureau Integration",
      "Dedicated Slack Support"
    ],
    cta: "Start Scaling",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large institutions needing full compliance.",
    features: [
      "On-premise Deployment",
      "RBI Audit Support",
      "SLA Guarantee (99.9%)",
      "Custom ML Model Training"
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const PricingSection = () => (
  <section id="pricing" className="py-24 bg-background relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,85,0,0.05),transparent_50%)]" />
    
    <div className="container mx-auto px-6 relative z-10 max-w-5xl">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4 py-1 px-3 border-primary/20 text-primary bg-primary/5 text-[10px] font-black uppercase tracking-widest">
          Transparent Pricing
        </Badge>
        <h2 className="text-4xl md:text-5xl font-display font-black tracking-tighter mb-4">
          Built for growth. <br />
          <span className="text-primary">No hidden fees.</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto font-medium">
          Start for free, scale as you process more loans. 
          Special pricing available for early-stage YC startups.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`relative rounded-[2.5rem] p-8 flex flex-col ${
              plan.popular
                ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/20 scale-105 z-10"
                : "bg-secondary/20 border border-border/40"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-foreground text-background rounded-full text-[10px] font-black uppercase tracking-widest">
                Recommended
              </div>
            )}
            
            <div className="mb-8">
              <h3 className={`text-xl font-black mb-2 ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm font-medium ${plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {plan.description}
              </p>
            </div>

            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-4xl font-black tracking-tighter">{plan.price}</span>
              <span className={`text-xs font-bold uppercase tracking-widest ${plan.popular ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                {plan.period}
              </span>
            </div>

            <ul className="space-y-4 mb-12 flex-1">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    plan.popular ? "bg-white/20" : "bg-primary/10"
                  }`}>
                    <Check size={12} className={plan.popular ? "text-white" : "text-primary"} />
                  </div>
                  <span className={`text-sm font-bold tracking-tight ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              to="/auth"
              className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] text-center transition-all ${
                plan.popular
                  ? "bg-white text-primary shadow-lg hover:scale-[1.02]"
                  : "bg-primary text-primary-foreground shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
              }`}
            >
              {plan.cta}
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 p-8 rounded-[2.5rem] bg-secondary/10 border border-border/40 text-center">
        <p className="text-sm font-bold text-muted-foreground">
          Need a custom solution for enterprise compliance? 
          <a href="#contact" className="text-primary ml-2 hover:underline">Speak with our founders &rarr;</a>
        </p>
      </div>
    </div>
  </section>
);

export default PricingSection;
