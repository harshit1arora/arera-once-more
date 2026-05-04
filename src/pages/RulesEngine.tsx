import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { GitMerge, Layers, Search, Workflow, ChevronRight } from "lucide-react";

const RulesEngine = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-20">
        
        {/* Hero Section */}
        <section className="container mx-auto px-6 mb-24 max-w-5xl text-center">
           <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
            <Workflow size={14} className="text-primary" />
            <span className="text-xs font-medium text-primary">No-Code Policy Deployment</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6">
            Codify Your Risk Appetite
          </h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto">
            Empower your credit and risk teams to build, test, and deploy complex underwriting workflows visually—without waiting for engineering sprints.
          </p>
        </section>

        {/* Feature Overview */}
        <section className="container mx-auto px-6 mb-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Layers className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Visual Flow Builder</h3>
                  <p className="text-muted-foreground leading-relaxed">Map out decision trees with logical operands (AND, OR, NOT), score threshold routing, and manual review triggers in a beautiful canvas.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <GitMerge className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Shadow Mode & Backtesting</h3>
                  <p className="text-muted-foreground leading-relaxed">Run challenger rulesets silently on incoming traffic or backtest against historical data to instantly see the impact on approval rates and NPAs.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Search className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Audit Trails & Versioning</h3>
                  <p className="text-muted-foreground leading-relaxed">Track every change made to your policy. Rollback to previous versions instantly. Everything is logged for compliance audits.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-secondary border border-border/60 p-6 rounded-2xl shadow-inner">
               {/* Abstract Workflow Graphic */}
               <div className="space-y-4 font-mono text-sm">
                 <div className="p-4 bg-card border border-border rounded-lg text-center font-bold">New Application Received</div>
                 <div className="flex justify-center"><ChevronRight className="rotate-90 text-muted-foreground" /></div>
                 
                 <div className="grid grid-cols-2 gap-4">
                   <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-center flex flex-col justify-center">
                      <span className="font-bold mb-1">Reject</span>
                      <span className="text-xs">If CIBIL &lt; 650 OR Age &lt; 21</span>
                   </div>
                   <div className="p-4 bg-card border border-border text-center rounded-lg flex flex-col justify-center">
                      <span className="font-bold mb-1">Evaluate</span>
                      <span className="text-xs text-muted-foreground">Run Arera ML Scorecard</span>
                   </div>
                 </div>

                 <div className="flex justify-end pr-16"><ChevronRight className="rotate-90 text-muted-foreground" /></div>

                 <div className="flex justify-end gap-4">
                   <div className="w-1/2 p-3 bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 rounded-lg text-center">
                      <span className="font-bold block mb-1">Manual Review</span>
                      <span className="text-xs">If Score 650-700</span>
                   </div>
                   <div className="w-1/2 p-3 bg-green-500/10 border border-green-500/20 text-green-500 rounded-lg text-center">
                      <span className="font-bold block mb-1">Auto Approve</span>
                      <span className="text-xs">If Score &gt; 700</span>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </section>

      </main>
      <CTASection />
      <Footer />
    </div>
  );
};

export default RulesEngine;