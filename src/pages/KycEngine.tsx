import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { Shield, Zap, CheckCircle2, Smartphone, FileSearch, Lock } from "lucide-react";

const KycEngine = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-20">
        
        {/* Hero Section */}
        <section className="container mx-auto px-6 mb-24 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
            <Shield size={14} className="text-primary" />
            <span className="text-xs font-medium text-primary">Bank-Grade Onboarding</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6">
            Identity Verification at the Speed of Light
          </h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto">
            Automate your entire KYC process across Aadhaar, PAN, CKYC, and Video KYC. 
            Reduce onboarding friction while maintaining 100% RBI compliance and eliminating fraud.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold flex items-center gap-2 hover:opacity-90 transition">
              View Documentation
            </button>
            <button className="px-8 py-4 bg-secondary text-foreground rounded-xl font-semibold hover:bg-secondary/80 transition">
              Test in Sandbox
            </button>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="container mx-auto px-6 mb-24">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Sub-second Fetch", desc: "Instantly retrieve verified records directly from NSDL, UIDAI, and CERSAI." },
              { icon: FileSearch, title: "Tamper Detection", desc: "Advanced computer vision models detect forged documents and manipulated photos." },
              { icon: Smartphone, title: "Omnichannel Video KYC", desc: "Seamless WebRTC-based video verification built for low-bandwidth environments." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl bg-secondary/30 border border-border/50 hover:border-primary/30 transition shadow-sm">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Workflow */}
        <section className="container mx-auto px-6 mb-24">
          <div className="bg-card border border-border/60 rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto shadow-elevated">
            <h2 className="text-3xl font-display font-bold mb-12">How it Works</h2>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-xl font-bold mb-4">1</div>
                <h4 className="font-bold text-lg mb-2">Ingestion</h4>
                <p className="text-sm text-muted-foreground">User inputs ID strings or uploads document images.</p>
              </div>
              <div className="w-full md:w-16 h-1 bg-gradient-to-r from-primary/20 to-primary md:bg-gradient-to-b hidden md:block rounded-full"></div>
              <div className="flex-1 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-xl font-bold mb-4 text-primary">2</div>
                <h4 className="font-bold text-lg mb-2">Analysis</h4>
                <p className="text-sm text-muted-foreground">OCR extraction, facial matching & liveliness checks.</p>
              </div>
              <div className="w-full md:w-16 h-1 bg-gradient-to-r from-primary to-green-500/50 md:bg-gradient-to-b hidden md:block rounded-full"></div>
              <div className="flex-1 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center text-xl font-bold mb-4 text-green-500">3</div>
                <h4 className="font-bold text-lg mb-2">Decision</h4>
                <p className="text-sm text-muted-foreground">Instant boolean pass/fail with detailed confidence scores.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Specs */}
        <section className="container mx-auto px-6 mb-24">
          <h2 className="text-3xl font-display font-bold mb-12 text-center">Supported Verifications</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {["Aadhaar XML & OTP", "PAN Verification", "CKYC Download", "Voter ID", "Passport", "Driving License", "Vehicle RC", "Bank Account Penny Drop"].map((item, idx) => (
               <div key={idx} className="flex items-center gap-3 p-4 bg-secondary/20 border border-border/40 rounded-xl">
                 <CheckCircle2 size={18} className="text-primary shrink-0" />
                 <span className="font-medium text-sm">{item}</span>
               </div>
            ))}
          </div>
        </section>
      </main>
      <CTASection />
      <Footer />
    </div>
  );
};

export default KycEngine;