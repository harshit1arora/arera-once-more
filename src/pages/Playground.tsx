import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, Loader2, RefreshCcw, CheckCircle2, ShieldAlert, AlertTriangle,
  Code2, Terminal, Send, Search, Key, ChevronRight, Sparkles,
  Database, User, FileText, Info, Copy, Check, ArrowRight
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/contexts/AuthContext";
import { getApiKeys, ApiKey, logApiUsage, validateApiKey, submitApplication } from "@/lib/firestore";
import { evaluateApplicationWithAI } from "@/lib/ai-engine";
import { toast } from "sonner";
import { useTheme } from "@/contexts/ThemeContext";

const scenarios = [
  {
    id: "prime",
    label: "Prime Applicant",
    description: "Stable income, high bureau score, low existing liability.",
    payload: {
      applicant_id: "usr_prime_990",
      income: 1800000,
      bureau_score: 785,
      alt_data_flags: ["stable_location", "high_utility_payments"],
    }
  },
  {
    id: "thin_file",
    label: "Thin File (Alt Data)",
    description: "Moderate income, no bureau history, gig economy telemetry.",
    payload: {
      applicant_id: "usr_thin_421",
      income: 450000,
      bureau_score: null,
      alt_data_flags: ["consistent_telecom", "gig_economy_income"],
    }
  },
  {
    id: "high_risk",
    label: "High Risk",
    description: "Low income, severe delinquencies, suspicious device history.",
    payload: {
      applicant_id: "usr_risk_004",
      income: 250000,
      bureau_score: 520,
      alt_data_flags: ["multiple_bounce_history", "frequent_device_swaps"],
    }
  }
];

export default function Playground() {
  const { orgId } = useAuth();
  const { theme } = useTheme();
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [selectedKey, setSelectedKey] = useState<ApiKey | null>(null);
  const [activeScenario, setActiveScenario] = useState(scenarios[0]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!orgId) return;
    const unsubscribe = getApiKeys(orgId, (fetchedKeys) => {
      setKeys(fetchedKeys);
      if (fetchedKeys.length > 0 && !selectedKey) setSelectedKey(fetchedKeys[0]);
    });
    return () => unsubscribe();
  }, [orgId]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Payload copied to clipboard");
  };

  const handleExecute = async () => {
    if (!selectedKey) {
      toast.error("An API Key is required to authorize the request cluster.");
      return;
    }

    setIsExecuting(true);
    setResponse(null);
    
    // 1. Validate Token First
    const validKey = await validateApiKey(selectedKey.key);
    if (!validKey || validKey.orgId !== orgId) {
       toast.error("Invalid or revoked API Key. Ingress denied.");
       setIsExecuting(false);
       return;
    }

    // Simulate API Processing with realistic jitter
    const start = Date.now();
    
    try {
      // Create parsed data for real backend execution to push to Live Queue
      const applicantNameMap: Record<string, string> = {
        "prime": "Sarah Connor",
        "thin_file": "John Doe",
        "high_risk": "Alice Smith"
      };

      const parsedData = {
        applicantName: applicantNameMap[activeScenario.id] || "Unknown Applicant",
        annualIncome: activeScenario.payload.income,
        loanAmount: 500000, 
        creditDebt: activeScenario.id === "high_risk" ? 250000 : activeScenario.payload.income * 0.1,
        orgId: orgId || "public-demo-bank"
      };

      // Push to Real Queue!
      const newAppId = await submitApplication(parsedData);

      // Execute Real AI Engine!
      const { score, status, reasoning } = await evaluateApplicationWithAI(newAppId, parsedData);

      const durationMs = Math.round(Date.now() - start);
      
      const decisionMap: Record<string, string> = {
        "Approved": "APPROVED",
        "Rejected": "DECLINED",
        "Manual Review": "MANUAL_REVIEW"
      };

      const resData = {
        meta: {
          request_id: `trace_${newAppId}`,
          timestamp: new Date().toISOString(),
          version: "v2.2.0-neural",
          latency_ms: durationMs
        },
        data: {
          decision: decisionMap[status] || "MANUAL_REVIEW",
          composite_score: score,
          risk_tier: status === "Approved" ? "Tier 1 (Safe)" : status === "Manual Review" ? "Tier 3 (Emerging)" : "Tier 5 (Blacklisted)",
          reasons: [reasoning],
          verification_results: {
            identity: "VERIFIED",
            liveness: "PASSED",
            synthetic_fraud: "CLEAN"
          }
        }
      };

      setResponse(resData);
      setIsExecuting(false);

      if (orgId) {
        await logApiUsage(orgId, {
          path: "/v1/underwrite",
          method: "POST",
          status: 200,
          durationMs
        });
      }
      
      toast.success("Computation finalized. Application pushed to Live Queue.");
    } catch (err) {
      toast.error("Execution failed.");
      setIsExecuting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 selection:bg-primary/30">
      <Navbar />
      
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/3 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-accent/3 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-dot-pattern opacity-[0.03] dark:opacity-[0.06]" />
      </div>
      
      <main className="relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-7xl">
          
          <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <div className="flex items-center gap-2 text-[10px] text-primary font-black uppercase tracking-[0.5em] mb-3">
                <Sparkles size={14} className="animate-pulse" /> Neural API Sandbox
              </div>
              <h1 className="text-5xl font-display font-black tracking-tight leading-tight">
                Playground
              </h1>
            </div>
            
            <div className="flex flex-col items-end gap-2">
               <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Global Endpoint</div>
               <div className="flex items-center gap-3 bg-secondary/50 border border-border px-4 py-2.5 rounded-2xl font-mono text-xs font-bold shadow-soft">
                  <span className="text-primary">POST</span>
                  <span className="text-foreground/70">api.arera.ai/v1/underwrite</span>
               </div>
            </div>
          </header>

          <div className="grid lg:grid-cols-12 gap-10">
            
            {/* Sidebar - Control Tower */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="glass-panel p-8 rounded-[3rem]">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <Key size={18} />
                  </div>
                  <h3 className="font-display font-bold text-lg">Authorisation</h3>
                </div>
                
                <div className="space-y-3 mb-10">
                  {keys.length === 0 ? (
                    <div className="p-6 text-center border-2 border-dashed border-border rounded-3xl bg-secondary/10">
                      <p className="text-xs text-muted-foreground mb-4">No active API keys detected for your organization.</p>
                      <button className="text-xs font-bold text-primary hover:underline flex items-center justify-center gap-2 mx-auto">
                        Setup Keys <ArrowRight size={12} />
                      </button>
                    </div>
                  ) : (
                    keys.map(k => (
                      <button
                        key={k.id}
                        onClick={() => { setSelectedKey(k); setResponse(null); }}
                        className={`w-full group relative flex flex-col p-4 rounded-[1.5rem] border transition-all duration-300 ${selectedKey?.id === k.id ? 'bg-primary/10 border-primary shadow-soft' : 'bg-secondary/20 border-border hover:bg-secondary/40'}`}
                      >
                        <div className="flex items-center justify-between w-full mb-2">
                           <span className={`text-[10px] font-black uppercase tracking-widest ${selectedKey?.id === k.id ? 'text-primary' : 'text-muted-foreground'}`}>{k.name}</span>
                           <div className={`w-1.5 h-1.5 rounded-full ${selectedKey?.id === k.id ? 'bg-primary animate-pulse' : 'bg-muted'}`} />
                        </div>
                        <code className={`text-[10px] font-mono break-all text-left ${selectedKey?.id === k.id ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}>
                          {k.key.substring(0, 12)}••••••••
                        </code>
                      </button>
                    ))
                  )}
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground border border-border">
                    <Database size={18} />
                  </div>
                  <h3 className="font-display font-bold text-lg">Scenarios</h3>
                </div>
                <div className="space-y-3">
                  {scenarios.map(s => (
                    <button
                      key={s.id}
                      onClick={() => { setActiveScenario(s); setResponse(null); }}
                      className={`w-full text-left p-5 rounded-[1.5rem] border transition-all duration-300 ${activeScenario.id === s.id ? 'bg-card border-border shadow-soft scale-[1.02]' : 'bg-transparent border-transparent text-muted-foreground opacity-60 hover:opacity-100 hover:bg-secondary/10'}`}
                    >
                      <div className="font-bold text-sm mb-1">{s.label}</div>
                      <div className="text-[10px] leading-relaxed opacity-80">{s.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass-panel-heavy p-8 rounded-[3rem] bg-card/40 border-primary/20 shadow-glow">
                 <div className="flex items-center gap-3 mb-4">
                   <div className="p-2 bg-primary/10 rounded-lg text-primary">
                     <Info size={16} />
                   </div>
                   <h4 className="font-display font-bold text-base">Execution Logic</h4>
                 </div>
                 <p className="text-xs text-muted-foreground leading-relaxed">
                    Executing a request will trigger Arera's <strong>Neural Gateway</strong>. The trace will be visible in the Admin Console logs instantly for performance auditing.
                 </p>
              </div>
            </aside>

            {/* IDE Interface */}
            <div className="lg:col-span-8 flex flex-col gap-8">
               <section className="glass-panel bg-card p-2 rounded-[3.5rem] overflow-hidden border-border/60 shadow-elevated flex flex-col min-h-[700px]">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between p-6 bg-secondary/20 rounded-t-[3rem] border-b border-border/50">
                    <div className="flex items-center gap-6">
                      <div className="flex gap-1.5 px-3 py-1 bg-background/50 rounded-full border border-border">
                         <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                         <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                         <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                      </div>
                      <div className="h-4 w-px bg-border" />
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-muted-foreground">
                        <Code2 size={14} />
                        index.request.json
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <button 
                         onClick={() => handleCopy(JSON.stringify(activeScenario.payload, null, 2))}
                         className="p-2.5 hover:bg-background rounded-xl transition-all border border-transparent hover:border-border text-muted-foreground hover:text-foreground"
                       >
                         {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                       </button>
                       <button 
                        onClick={handleExecute}
                        disabled={isExecuting}
                        className="px-8 py-3 bg-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-3 hover:opacity-90 active:scale-[0.98] transition-all shadow-glow disabled:opacity-50"
                      >
                        {isExecuting ? <Loader2 size={16} className="animate-spin text-white" /> : <Send size={16} className="text-white" />}
                        {isExecuting ? "Processing..." : "Compute Decision"}
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 grid grid-rows-2">
                    {/* Editor View */}
                    <div className="p-10 relative overflow-hidden bg-background/30 backdrop-blur-3xl">
                      <div className="absolute inset-0 bg-dot-pattern opacity-[0.03]" />
                      <div className="relative z-10">
                        <div className="text-[10px] text-primary font-black uppercase tracking-widest mb-6 border-b border-primary/20 pb-2 w-max">Input Body</div>
                        <pre className="font-mono text-sm sm:text-base leading-loose">
                          <code className="text-foreground/90">
  <span className="text-primary font-bold">POST</span> /v1/underwrite<br/>
  <span className="text-muted-foreground">{"{"}</span><br/>
  &nbsp;&nbsp;<span className="text-accent">"applicant_id"</span>: <span className="text-green-500">"{activeScenario.payload.applicant_id}"</span>,<br/>
  &nbsp;&nbsp;<span className="text-accent">"annual_income"</span>: <span className="text-orange-500">{activeScenario.payload.income.toLocaleString()}</span>,<br/>
  &nbsp;&nbsp;<span className="text-accent">"bureau_score"</span>: <span className="text-orange-500">{activeScenario.payload.bureau_score || "null"}</span>,<br/>
  &nbsp;&nbsp;<span className="text-accent">"alt_data"</span>: <span className="text-muted-foreground">[</span><br/>
  {activeScenario.payload.alt_data_flags.map((flag, i) => (
    <span key={i}>
      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-green-500">"{flag}"</span>{i < activeScenario.payload.alt_data_flags.length - 1 ? ',' : ''}<br/>
    </span>
  ))}
  &nbsp;&nbsp;<span className="text-muted-foreground">]</span><br/>
  <span className="text-muted-foreground">{"}"}</span>
                          </code>
                        </pre>
                      </div>
                    </div>

                    {/* Output Terminal View */}
                    <div className="p-10 bg-secondary/10 relative overflow-hidden border-t border-border/50">
                      <div className="absolute top-8 right-10 flex items-center gap-4">
                        <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Execution Trace</div>
                        {isExecuting && <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />}
                      </div>
                      
                      {!isExecuting && !response && (
                        <div className="h-full flex flex-col items-center justify-center opacity-40 text-center space-y-4">
                           <div className="w-16 h-16 rounded-3xl bg-secondary flex items-center justify-center border border-border shadow-inner">
                              <Terminal size={24} />
                           </div>
                           <p className="text-sm font-display font-medium">System Idle. Waiting for Compute Command.</p>
                           <p className="text-[10px] uppercase font-black tracking-widest opacity-60">Ready to synthesize decision</p>
                        </div>
                      )}

                      {isExecuting && (
                        <div className="h-full flex flex-col items-center justify-center gap-8">
                           <div className="relative">
                              <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                                className="w-24 h-24 rounded-full border-4 border-t-primary border-primary/10"
                              />
                              <div className="absolute inset-0 flex items-center justify-center">
                                 <Sparkles size={24} className="text-primary animate-pulse" />
                              </div>
                           </div>
                           <div className="space-y-3 text-center">
                              <h4 className="text-lg font-display font-black tracking-tight text-foreground">Analyzing Risk Vectors</h4>
                              <p className="text-xs text-muted-foreground font-mono">Synthesizing 42 alternative data signals...</p>
                           </div>
                        </div>
                      )}

                      <AnimatePresence>
                        {response && !isExecuting && (
                          <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="h-full flex flex-col"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
                               {response.data.decision === "APPROVED" ? (
                                 <div className="px-5 py-2.5 bg-green-500/10 text-green-500 border border-green-500/20 rounded-2xl text-xs font-black uppercase flex items-center gap-2 shadow-soft"><CheckCircle2 size={16}/> {response.data.decision}</div>
                               ) : response.data.decision === "DECLINED" ? (
                                 <div className="px-5 py-2.5 bg-destructive/10 text-destructive border border-destructive/20 rounded-2xl text-xs font-black uppercase flex items-center gap-2 shadow-soft"><ShieldAlert size={16}/> {response.data.decision}</div>
                               ) : (
                                 <div className="px-5 py-2.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-2xl text-xs font-black uppercase flex items-center gap-2 shadow-soft"><AlertTriangle size={16}/> {response.data.decision}</div>
                               )}
                               <div className="flex items-center gap-6 text-[10px] font-mono text-muted-foreground uppercase font-bold">
                                 <div className="flex flex-col">
                                   <span>Neural Score</span>
                                   <span className="text-foreground text-sm font-black">{response.data.composite_score}</span>
                                 </div>
                                 <div className="w-px h-6 bg-border" />
                                 <div className="flex flex-col border-l-border">
                                   <span>Latency</span>
                                   <span className="text-primary text-sm font-black">{response.meta.latency_ms}ms</span>
                                 </div>
                               </div>
                            </div>
                            
                            <div className="flex-1 overflow-y-auto custom-scrollbar pr-4">
                              <pre className="text-xs sm:text-sm font-mono text-foreground/80 leading-relaxed bg-black/5 dark:bg-black/30 p-6 rounded-3xl border border-border/50">
                                <code>
{"{\n"}
&nbsp;&nbsp;<span className="text-accent">"status"</span>: <span className="text-green-500">"SUCCESS"</span>,
&nbsp;&nbsp;<span className="text-accent">"decision"</span>: <span className={response.data.decision === "APPROVED" ? "text-green-500" : "text-destructive"}>"{response.data.decision}"</span>,
&nbsp;&nbsp;<span className="text-accent">"risk_tier"</span>: <span className="text-yellow-500">"{response.data.risk_tier}"</span>,
&nbsp;&nbsp;<span className="text-accent">"internal_score"</span>: <span className="text-orange-500">{response.data.composite_score}</span>,
&nbsp;&nbsp;<span className="text-accent">"logic_logs"</span>: [
{response.data.reasons.map((r: string, i: number) => (
  <span key={i}>
    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-green-500">"{r}"</span>{i < response.data.reasons.length - 1 ? ',' : ''}
    {"\n"}
  </span>
))}
&nbsp;&nbsp;]
{"}"}
                                </code>
                              </pre>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
               </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
