import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { BrainCircuit, Database, Network, LineChart, Code, Smartphone } from "lucide-react";

const CreditScoring = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-20">
        
        {/* Hero Section */}
        <section className="container mx-auto px-6 mb-24 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
            <BrainCircuit size={14} className="text-primary" />
            <span className="text-xs font-medium text-primary">Advanced Machine Learning</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6">
            Credit Scoring for the Modern NBFC
          </h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto">
            Go beyond traditional bureau scores. Leverage thousands of alternative data points to underwrite thin-file consumers and SMEs with unprecedented accuracy.
          </p>
        </section>

        {/* Data Sources Grid */}
        <section className="container mx-auto px-6 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Unrivaled Data Enrichment</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Our models automatically synthesize data from diverse, permissioned sources.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Database, title: "Bureau Integration", desc: "CIBIL, Experian, Equifax, CRIF Highmark parallel fetching." },
              { icon: Network, title: "Bank Statements", desc: "Account Aggregator (AA) and net banking parsers." },
              { icon: Smartphone, title: "Device Telemetry", desc: "OS metadata, geolocation stability, and behavioral biometrics." },
              { icon: LineChart, title: "Alternative Signals", desc: "Telecom, GST fillings, and utility payment histories." }
            ].map((source, i) => (
              <div key={i} className="p-6 border border-border/50 rounded-2xl bg-gradient-to-b from-secondary/40 to-transparent hover:border-primary/50 transition">
                <source.icon className="text-primary mb-4" size={32} />
                <h3 className="text-lg font-bold mb-2">{source.title}</h3>
                <p className="text-sm text-muted-foreground">{source.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Model Transparency */}
        <section className="container mx-auto px-6 mb-24">
          <div className="bg-card border border-border/60 rounded-3xl p-8 lg:p-0 overflow-hidden shadow-elevated flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
              <h2 className="text-3xl font-display font-bold mb-6">Explainable AI (XAI)</h2>
              <p className="text-lg text-muted-foreground mb-8">
                No black boxes here. Arera provides detailed reason codes for every score generated, ensuring you remain compliant with RBI's fairness guidelines while offering transparency to your applicants.
              </p>
              <ul className="space-y-4">
                {["Feature importance breakdowns", "Adverse action code mapping", "Scorecard performance monitoring", "Gini & KS statistic tracking in real-time"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 bg-[#0d1117] p-8 border-l border-border/60 relative">
               <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
               <pre className="text-xs font-mono text-gray-300 relative z-10 leading-loose">
<span className="text-green-400">"arera_score"</span>: <span className="text-orange-400">742</span>,
<span className="text-green-400">"probability_of_default"</span>: <span className="text-orange-400">0.034</span>,
<span className="text-green-400">"risk_tier"</span>: <span className="text-yellow-400">"LOW_RISK"</span>,
<span className="text-green-400">"top_factors"</span>: [
  {"{"}
    <span className="text-green-400">"feature"</span>: <span className="text-yellow-400">"avg_monthly_balance_6m"</span>,
    <span className="text-green-400">"impact"</span>: <span className="text-orange-400">+45.2</span>,
    <span className="text-green-400">"value"</span>: <span className="text-orange-400">124500</span>
  {"}"},
  {"{"}
    <span className="text-green-400">"feature"</span>: <span className="text-yellow-400">"recent_credit_inquiries_30d"</span>,
    <span className="text-green-400">"impact"</span>: <span className="text-orange-400">-12.5</span>,
    <span className="text-green-400">"value"</span>: <span className="text-orange-400">3</span>
  {"}"}
]
               </pre>
            </div>
          </div>
        </section>

      </main>
      <CTASection />
      <Footer />
    </div>
  );
};

export default CreditScoring;