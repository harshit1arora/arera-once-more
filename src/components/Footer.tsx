import { Link } from "react-router-dom";

const links = {
  Product: [
    { name: "Arera", path: "/" },
    { name: "KYC Engine", path: "/kyc-engine" },
    { name: "Credit Scoring", path: "/credit-scoring" },
    { name: "Rules Engine", path: "/rules-engine" },
    { name: "API Docs", path: "/api-docs" },
  ],
  Company: [
    { name: "About", path: "/about" },
    { name: "Careers", path: "/careers" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ],
  Legal: [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms-of-service" },
    { name: "Security", path: "/security" },
  ],
};

const Footer = () => (
  <footer className="border-t border-border/60 bg-secondary/30 py-16">
    <div className="container mx-auto px-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg hero-gradient flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-[10px]">Ar</span>
            </div>
            <span className="font-display font-bold text-foreground">Arera AI</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            AI-powered underwriting infrastructure for India's lending ecosystem.
          </p>
          
          {/* Compliance Badges */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: "SOC2 Type II", bg: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20" },
              { label: "ISO 27001", bg: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20" },
              { label: "RBI Compliant", bg: "bg-amber-500/10 text-amber-700 dark:text-amber-500 border-amber-500/20" },
              { label: "AES-256", bg: "bg-slate-500/10 text-slate-700 dark:text-slate-400 border-slate-500/20" }
            ].map((badge) => (
              <div 
                key={badge.label} 
                className={`text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-md border ${badge.bg} font-accent`}
              >
                {badge.label}
              </div>
            ))}
          </div>
          
          <div className="mt-8 flex items-center gap-4">
             <a href="https://www.linkedin.com/company/areraofficial/posts/?feedView=all" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white/10 transition-all">
               <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
                 <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                 <rect width="4" height="12" x="2" y="9"></rect>
                 <circle cx="4" cy="4" r="2"></circle>
               </svg>
             </a>
          </div>
        </div>
        {Object.entries(links).map(([category, items]) => (
          <div key={category}>
            <h4 className="text-sm font-semibold text-foreground mb-4">{category}</h4>
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="pt-8 border-t border-border/60 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Arera AI. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
