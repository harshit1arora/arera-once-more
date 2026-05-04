import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sliders, ShieldCheck, AlertTriangle, PlayCircle, Save, Plus, Trash2, ChevronRight, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { subscribeToRiskPolicy, saveRiskPolicy, RiskPolicy, PolicyRule } from "@/lib/firestore";
import { toast } from "sonner";

export default function PolicyEditor() {
  const { orgId } = useAuth();
  const [activeRuleTab, setActiveRuleTab] = useState<"auto-approve" | "auto-reject" | "manual-review" | "simulation">("auto-approve");
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const defaultRules = {
    "auto-approve": [
      { id: 1, field: "Credit Score", op: ">", value: "750", description: "Instantly approve prime borrowers" },
      { id: 2, field: "DTI Ratio", op: "<", value: "25%", description: "Low debt-to-income signal" },
      { id: 3, field: "Employment", op: "is", value: "Salaried", description: "Stable income type" }
    ],
    "auto-reject": [
      { id: 4, field: "CIBIL Matches", op: "contains", value: "Written-off", description: "Default history found" },
      { id: 5, field: "DTI Ratio", op: ">", value: "50%", description: "Unsustainable debt" }
    ],
    "manual-review": [
      { id: 6, field: "Credit Score", op: "btw", value: "600-749", description: "Gray zone evaluation" },
      { id: 7, field: "Liveness Score", op: "<", value: "0.92", description: "Fraud verification check" }
    ]
  };

  const [rules, setRules] = useState<Omit<RiskPolicy, "id" | "orgId" | "updatedAt">>(defaultRules);

  useEffect(() => {
    if (!orgId) return;
    const unsub = subscribeToRiskPolicy(orgId, (policy) => {
      if (policy) {
         setRules({
           "auto-approve": policy["auto-approve"],
           "auto-reject": policy["auto-reject"],
           "manual-review": policy["manual-review"]
         });
         setHasChanges(false);
      }
    });
    return () => unsub();
  }, [orgId]);

  const handleSave = async () => {
     if (!orgId) return;
     setIsSaving(true);
     try {
       await saveRiskPolicy(orgId, rules);
       toast.success("Policy deployment successful. Neural nodes updated.");
       setHasChanges(false);
     } catch (err) {
       toast.error("Failed to deploy policy updates.");
     } finally {
       setIsSaving(false);
     }
  };

  const updateRuleValue = (tab: "auto-approve" | "auto-reject" | "manual-review", ruleId: number, newValue: string) => {
    setRules(prev => ({
      ...prev,
      [tab]: prev[tab].map(r => r.id === ruleId ? { ...r, value: newValue } : r)
    }));
    setHasChanges(true);
  };



  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h2 className="text-2xl font-display font-bold text-foreground">Risk Policy Engine</h2>
        <p className="text-muted-foreground mt-1">Configure the algorithmic thresholds that dictate your auto-decisioning logic.</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          {[
            { id: "auto-approve", label: "Auto-Approve", icon: ShieldCheck, color: "text-green-400" },
            { id: "auto-reject", label: "Auto-Reject", icon: Trash2, color: "text-red-400" },
            { id: "manual-review", label: "Manual Review", icon: AlertTriangle, color: "text-yellow-400" },
            { id: "simulation", label: "Shadow Mode", icon: PlayCircle, color: "text-blue-400" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveRuleTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeRuleTab === item.id 
                  ? "bg-primary/10 text-primary border border-primary/20" 
                  : "text-muted-foreground hover:bg-white/5 border border-transparent"
              }`}
            >
              <item.icon size={18} className={activeRuleTab === item.id ? "text-primary" : item.color} />
              {item.label}
              {activeRuleTab === item.id && <ChevronRight size={14} className="ml-auto" />}
            </button>
          ))}
        </div>

        {/* Rule Editor Area */}
        <div className="lg:col-span-3 space-y-6">
          <motion.div 
            key={activeRuleTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel bg-secondary/20 border border-white/5 p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg flex items-center gap-2 capitalize">
                {activeRuleTab.replace('-', ' ')} Logic
              </h3>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-bold hover:opacity-90 transition-all shadow-lg">
                  <Plus size={14} /> Add Rule
                </button>
                <button 
                  onClick={handleSave} 
                  disabled={!hasChanges || isSaving}
                  className={`flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold transition-all ${hasChanges ? 'text-primary hover:bg-white/10' : 'text-muted-foreground opacity-50'}`}
                >
                  {isSaving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} 
                  {isSaving ? "Deploying..." : "Deploy Draft"}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {/* @ts-ignore */}
              {(rules[activeRuleTab] || []).map((rule, idx) => (
                <div 
                  key={rule.id}
                  className="group flex flex-col md:flex-row md:items-center gap-4 p-4 bg-black/40 border border-white/5 rounded-xl hover:border-white/20 transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center font-mono text-xs text-muted-foreground">
                    {idx + 1}
                  </div>
                  
                  <div className="flex-1 grid grid-cols-3 gap-3">
                    <div className="bg-white/5 p-2 rounded border border-white/5 text-xs text-foreground font-medium flex items-center justify-between">
                      {rule.field} <ChevronRight size={12} className="text-muted-foreground opacity-30" />
                    </div>
                    <div className="bg-white/5 p-2 rounded border border-white/5 text-xs text-primary font-bold text-center">
                      {rule.op}
                    </div>
                    <div className="bg-white/5 p-2 rounded border border-white/5 text-xs text-foreground font-mono flex items-center justify-center">
                      <input 
                        type="text" 
                        value={rule.value} 
                        onChange={(e) => updateRuleValue(activeRuleTab as any, rule.id, e.target.value)}
                        className="bg-transparent border-none text-center w-full focus:outline-none focus:ring-1 focus:ring-primary rounded disabled:opacity-50"
                        disabled={rule.field !== "Credit Score"} // Only make score editable for demo
                      />
                    </div>
                  </div>

                  <div className="text-xs text-muted-foreground italic px-2">
                    // {rule.description}
                  </div>

                  <button className="opacity-0 group-hover:opacity-100 p-2 hover:text-red-400 transition-all">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              {activeRuleTab === "simulation" && (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto">
                    <PlayCircle className="text-blue-400" size={32} />
                  </div>
                  <h4 className="font-bold">Enter Shadow Mode</h4>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Run this policy against live traffic without impacting real decisions. Compare approval rates against your active policy.
                  </p>
                  <button className="px-6 py-2 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-lg text-xs font-bold">Start Simulation</button>
                </div>
              )}
            </div>
          </motion.div>

          {/* Audit Trail */}
          <div className="glass-panel bg-black/20 border border-white/5 p-6 rounded-2xl">
             <div className="flex items-center gap-2 mb-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
               <Sliders size={14} /> Optimization Insights
             </div>
             <p className="text-sm text-muted-foreground leading-relaxed">
               Lowering the <strong>Credit Score</strong> threshold by 10 points on this policy would historically increase approval volume by <span className="text-green-400 font-bold">12.4%</span> while maintaining identical default risk metrics.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
