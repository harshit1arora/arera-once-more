import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  FileJson, Upload, ShieldCheck, 
  ArrowRight, CheckCircle2, 
  TrendingUp, Activity, PieChart, Info,
  AlertCircle, Zap, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

const sampleTransactions = [
  {"date": "2024-01-05", "description": "Salary Transfer", "amount": 65000, "type": "credit", "balance": 67000},
  {"date": "2024-01-10", "description": "HDFC Home Loan EMI", "amount": 18000, "type": "debit", "balance": 49000},
  {"date": "2024-01-15", "description": "BigBasket Groceries", "amount": 4500, "type": "debit", "balance": 44500},
  {"date": "2024-02-05", "description": "Salary Transfer", "amount": 65000, "type": "credit", "balance": 109500},
  {"date": "2024-02-10", "description": "HDFC Home Loan EMI", "amount": 18000, "type": "debit", "balance": 91500},
  {"date": "2024-03-05", "description": "Salary Transfer", "amount": 65000, "type": "credit", "balance": 156500},
  {"date": "2024-03-10", "description": "HDFC Home Loan EMI", "amount": 18000, "type": "debit", "balance": 138500}
];

export default function Underwriting() {
  const [jsonInput, setJsonInput] = useState(JSON.stringify(sampleTransactions, null, 2));
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [showTechnical, setShowTechnical] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setResult(null);
    
    try {
      const transactions = JSON.parse(jsonInput);
      const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
      
      const response = await fetch(`${apiUrl}/v1/underwriting/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'arera_demo_key_2024'
        },
        body: JSON.stringify({ transactions })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Analysis failed');
      }

      const data = await response.json();
      setResult(data);
      toast.success("Computation finalized.");
    } catch (e: any) {
      toast.error(e.message || "Analysis failed. Please check your transaction data.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpload = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
      const response = await fetch(`${apiUrl}/v1/underwriting/upload`, {
        method: 'POST',
        headers: {
          'x-api-key': 'arera_demo_key_2024'
        }
      });

      if (!response.ok) {
        throw new Error('Upload simulation failed');
      }

      const data = await response.json();
      setResult(data.underwriting_result);
      toast.success("PDF parsed successfully.");
    } catch (e: any) {
      toast.error(e.message || "Failed to process statement upload");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20 container mx-auto px-6 max-w-5xl">
        <header className="mb-12 text-center">
          <Badge variant="outline" className="mb-4 py-1 px-3 border-primary/20 text-primary bg-primary/5 text-[10px] font-black uppercase tracking-widest">
            Core Infrastructure
          </Badge>
          <h1 className="text-4xl md:text-6xl font-display font-black tracking-tighter mb-4">
            Underwriting Terminal
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
            Analyze bank statements and generate loan decisions in under 2 minutes. 
            Production-grade infrastructure for modern NBFCs.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Input Section */}
          <section className="space-y-6">
            <Card className="border-border/40 shadow-soft bg-card/50 rounded-[2.5rem] overflow-hidden">
              <CardHeader className="bg-secondary/20 border-b border-border/40 p-8">
                <CardTitle className="text-xl font-black flex items-center gap-3">
                  <FileJson size={20} className="text-primary" />
                  Transaction Data
                </CardTitle>
                <CardDescription className="font-medium">Paste raw JSON or upload a bank statement PDF.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="relative">
                    <Textarea 
                      className="font-mono text-[11px] h-[300px] resize-none bg-background border-border/40 rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 transition-all"
                      value={jsonInput}
                      onChange={(e) => setJsonInput(e.target.value)}
                    />
                    <div className="absolute bottom-4 right-4 flex gap-2">
                       <Button 
                         variant="secondary" 
                         size="sm" 
                         className="text-[10px] font-black uppercase tracking-widest h-8 px-3 rounded-lg"
                         onClick={() => setJsonInput(JSON.stringify(sampleTransactions, null, 2))}
                       >
                         Reset
                       </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Button onClick={handleAnalyze} className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-primary/20" disabled={isLoading}>
                      {isLoading ? "Processing..." : "Run Analysis"}
                      <ArrowRight size={16} />
                    </Button>
                    <Button variant="outline" onClick={handleUpload} className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-xs gap-3 border-border/40" disabled={isLoading}>
                      <Upload size={16} />
                      Upload PDF
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="p-6 rounded-3xl bg-secondary/20 border border-border/40 flex gap-4">
               <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Info size={20} className="text-primary" />
               </div>
               <div>
                  <h4 className="font-bold text-sm mb-1">Developer API</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                    This engine is available via REST API. Use your API Key to integrate directly into your loan application flow.
                  </p>
               </div>
            </div>
          </section>

          {/* Results Section */}
          <section className="space-y-6">
            {!result && !isLoading && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-border/40 rounded-[2.5rem] bg-secondary/5">
                <Activity size={48} className="text-muted-foreground/20 mb-6" />
                <h3 className="text-xl font-black mb-2 tracking-tight">Ready for Computation</h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto font-medium">Input transactions or upload a statement to see the underwriting decision.</p>
              </div>
            )}

            {isLoading && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center space-y-6 p-12 bg-card/50 border border-border/40 rounded-[2.5rem]">
                <div className="relative">
                   <div className="w-20 h-20 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <Zap size={24} className="text-primary animate-pulse" />
                   </div>
                </div>
                <div className="text-center">
                   <p className="font-black text-xl tracking-tight mb-1">Running Decision Engine</p>
                   <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Synthesizing Cashflow Signals</p>
                </div>
              </div>
            )}

            {result && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Decision Header */}
                <div className={`p-8 rounded-[2.5rem] relative overflow-hidden ${
                  result.decision === 'APPROVE' ? 'bg-green-500/10 text-green-600' : 
                  result.decision === 'REJECT' ? 'bg-red-500/10 text-red-600' : 'bg-yellow-500/10 text-yellow-600'
                }`}>
                  <div className="flex items-center justify-between mb-8 relative z-10">
                    <Badge variant="outline" className="border-current text-[10px] font-black uppercase tracking-widest">System Decision</Badge>
                    <div className="text-right">
                       <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">Limit Recommendation</p>
                       <p className="text-3xl font-black text-foreground">₹{result.credit_limit.toLocaleString()}</p>
                    </div>
                  </div>
                  <h2 className="text-6xl font-display font-black tracking-tighter relative z-10">{result.decision}</h2>
                </div>

                {/* Score & Risk */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-card border border-border/40 rounded-3xl">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Risk Level</p>
                    <p className="text-2xl font-black">{result.risk_level}</p>
                  </div>
                  <div className="p-6 bg-card border border-border/40 rounded-3xl">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Confidence</p>
                    <p className="text-2xl font-black">{result.confidence_score}%</p>
                  </div>
                </div>

                {/* Reasons */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Decision Reasons</h4>
                  {result.reasons.map((reason: string, i: number) => (
                    <div key={i} className="flex gap-4 items-center p-4 bg-secondary/20 border border-border/40 rounded-2xl">
                      <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                      <span className="text-sm font-bold tracking-tight">{reason}</span>
                    </div>
                  ))}
                </div>

                {/* Technical Toggle */}
                <button 
                  onClick={() => setShowTechnical(!showTechnical)}
                  className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-2"
                >
                  {showTechnical ? "Hide Technical Breakdown" : "Show Technical Breakdown"}
                  <ChevronRight size={12} className={showTechnical ? "rotate-90" : ""} />
                </button>

                {showTechnical && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-6 pt-4 border-t border-border/40"
                  >
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                          <span>Avg. Monthly Income</span>
                          <span className="text-foreground">₹{Math.round(result.analysis_metadata.avg_monthly_income).toLocaleString()}</span>
                        </div>
                        <Progress value={Math.min(100, (result.analysis_metadata.avg_monthly_income / 60000) * 100)} className="h-2 bg-secondary" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                          <span>Expense Ratio</span>
                          <span className="text-foreground">{(result.analysis_metadata.expense_ratio * 100).toFixed(1)}%</span>
                        </div>
                        <Progress value={result.analysis_metadata.expense_ratio * 100} className="h-2 bg-secondary" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
