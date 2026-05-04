import { motion } from "framer-motion";
import { Terminal, Code, Settings, Webhook, Box } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const devFeatures = [
  {
    icon: Code,
    title: "REST APIs",
    description: "For KYC, scoring, and decisioning",
  },
  {
    icon: Box,
    title: "Sandbox environment",
    description: "For testing integrations safely",
  },
  {
    icon: Terminal,
    title: "SDKs",
    description: "Native libraries for Node.js & Python",
  },
  {
    icon: Webhook,
    title: "Real-time webhooks",
    description: "For instant status updates",
  },
];

const DeveloperSection = () => (
  <section id="developers" className="py-24 bg-background relative overflow-hidden">
    <div className="container relative mx-auto px-6 z-10 max-w-6xl">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Badge variant="outline" className="mb-4 py-1 px-3 border-primary/20 text-primary bg-primary/5 text-[10px] font-black uppercase tracking-widest">
            Developer First
          </Badge>
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tighter mb-6">
            Underwriting as <br />
            <span className="text-primary">a Single API Call.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 font-medium leading-relaxed">
            Integrate powerful credit decisioning into your product in minutes. 
            Native SDKs for Node.js and Python, with a deterministic engine that never hallucinates.
          </p>

          <div className="grid grid-cols-2 gap-8">
            {devFeatures.map((f, i) => (
              <div key={i} className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-secondary/50 flex items-center justify-center">
                  <f.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-black text-sm uppercase tracking-widest">{f.title}</h3>
                <p className="text-xs text-muted-foreground font-medium leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="rounded-[2.5rem] bg-[#0d1117] border border-border/40 overflow-hidden shadow-2xl relative z-10 p-2">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest">POST /v1/underwrite</div>
            </div>
            <div className="p-8 overflow-x-auto">
              <pre className="text-sm font-mono leading-relaxed">
                <code className="text-gray-400">
<span className="text-pink-500">import</span> {"{ "}Arera{" }"} <span className="text-pink-500">from</span> <span className="text-green-400">'@arera/sdk'</span>;
<br />
<span className="text-pink-500">const</span> arera = <span className="text-pink-500">new</span> <span className="text-blue-400">Arera</span>(<span className="text-green-400">'sk_live_...'</span>);
<br /><br />
<span className="text-pink-500">const</span> {"{ "}decision{" }"} = <span className="text-pink-500">await</span> arera.<span className="text-blue-400">underwrite</span>({"{"} <br />
&nbsp;&nbsp;amount: <span className="text-orange-400">50000</span>,<br />
&nbsp;&nbsp;source: <span className="text-green-400">"account_aggregator"</span>,<br />
&nbsp;&nbsp;rules: <span className="text-green-400">"standard_nbfc_v2"</span><br />
{"}"});
<br /><br />
<span className="text-gray-600">// 'APPROVED' in &lt; 2s</span><br />
console.<span className="text-blue-400">log</span>(decision.status); 
                </code>
              </pre>
            </div>
          </div>
          <div className="absolute -inset-10 -z-10 rounded-full bg-primary/10 blur-[100px]" />
        </motion.div>
      </div>
    </div>
  </section>
);

export default DeveloperSection;
