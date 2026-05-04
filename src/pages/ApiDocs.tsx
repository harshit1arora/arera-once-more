import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Terminal, Code, Key, Webhook, FileJson } from "lucide-react";

const ApiDocs = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-20 flex container mx-auto">
        
        {/* Sidebar */}
        <aside className="w-64 border-r border-border/60 hidden lg:block pr-8 py-8 sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto">
           <h3 className="font-bold text-lg mb-6">Documentation</h3>
           <div className="space-y-6">
             <div>
               <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Getting Started</h4>
               <ul className="space-y-2 text-sm font-medium">
                 <li><a href="#" className="text-primary">Authentication</a></li>
                 <li><a href="#" className="text-foreground hover:text-primary transition">Environments</a></li>
                 <li><a href="#" className="text-foreground hover:text-primary transition">Errors</a></li>
                 <li><a href="#" className="text-foreground hover:text-primary transition">Rate Limits</a></li>
               </ul>
             </div>
             <div>
               <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Core API</h4>
               <ul className="space-y-2 text-sm font-medium">
                 <li><a href="#" className="text-foreground hover:text-primary transition">Applications</a></li>
                 <li><a href="#" className="text-foreground hover:text-primary transition">Applicants</a></li>
                 <li><a href="#" className="text-foreground hover:text-primary transition">Decisions</a></li>
                 <li><a href="#" className="text-foreground hover:text-primary transition">Webhooks</a></li>
               </ul>
             </div>
           </div>
        </aside>

        {/* Content */}
        <div className="flex-1 lg:pl-12 py-8 max-w-4xl">
           <div className="mb-10">
             <h1 className="text-4xl font-display font-bold mb-4">Arera API Reference</h1>
             <p className="text-xl text-muted-foreground">Detailed reference documentation for integrating Arera into your lending stack.</p>
           </div>
           
           <hr className="border-border/60 mb-10" />

           <section className="mb-16">
             <div className="flex items-center gap-3 mb-6">
               <Key className="text-primary" />
               <h2 className="text-2xl font-bold">Authentication</h2>
             </div>
             <p className="text-muted-foreground mb-6 leading-relaxed">
               The Arera API uses API keys to authenticate requests. You can view and manage your API keys in the Arera Dashboard.
               Your API keys carry many privileges, so be sure to keep them secure! Do not share your secret API keys in publicly accessible areas such as GitHub or client-side code.
             </p>
             <div className="bg-[#0d1117] p-6 rounded-xl border border-border/60 font-mono text-sm mb-6 overflow-x-auto">
               <span className="text-gray-400"># Authenticate via Bearer Auth</span><br/>
               <span className="text-pink-400">Authorization</span>: Bearer sk_test_••••••••••••••••
             </div>
             <p className="text-sm text-yellow-500 bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/20">
               All API requests must be made over HTTPS. Calls made over plain HTTP will fail. API requests without authentication will also fail.
             </p>
           </section>

           <section className="mb-16">
             <div className="flex items-center gap-3 mb-6">
               <FileJson className="text-primary" />
               <h2 className="text-2xl font-bold">Create An Application</h2>
             </div>
             <p className="text-muted-foreground mb-6 leading-relaxed">
               Creates a new loan application. This endpoint triggers the automated underwriting flow including KYC verification, bureau fetching, and scorecard evaluation based on your active Rules Engine policy.
             </p>
             
             <div className="flex items-center gap-4 mb-4">
               <span className="px-3 py-1 bg-green-500/20 text-green-500 font-bold rounded text-sm tracking-widest">POST</span>
               <code className="text-lg">/v1/applications</code>
             </div>

             <div className="bg-[#0d1117] p-6 rounded-xl border border-border/60 font-mono text-sm overflow-x-auto">
<pre>
<span className="text-gray-400">curl</span> -X POST https://api.arera.ai/v1/applications \
  -H <span className="text-green-400">"Authorization: Bearer sk_test_..."</span> \
  -H <span className="text-green-400">"Content-Type: application/json"</span> \
  -d <span className="text-yellow-300">'{'{'}
    "applicant": {'{'}
      "first_name": "Ravi",
      "last_name": "Kumar",
      "phone": "+919876543210",
      "pan_number": "ABCDE1234F"
    {'}'},
    "loan_details": {'{'}
      "amount": 50000,
      "tenure_months": 12,
      "product_id": "PL_01"
    {'}'}
  {'}'}'</span>
</pre>
             </div>
           </section>

        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ApiDocs;