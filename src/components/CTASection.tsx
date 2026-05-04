import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => (
  <section id="cta" className="py-24 relative overflow-hidden bg-background">
    <div className="absolute inset-0 bg-grid-pattern opacity-30" />
    <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
    <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-4xl mx-auto rounded-3xl hero-gradient p-12 sm:p-16 text-center overflow-hidden shadow-glow"
      >
        <div className="absolute inset-0 stripe-pattern opacity-20" />
        <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[120%] bg-white/10 blur-[50px] rounded-full mix-blend-overlay pointer-events-none" />
        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary-foreground mb-4">
            Start underwriting smarter today
          </h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8">
            Join leading NBFCs and fintechs already using Arera to automate their lending stack.
          </p>
          <div className="flex justify-center w-full mt-4">
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary-foreground text-primary font-bold shadow-soft hover:shadow-glow transition-all text-base"
            >
              Join Waitlist <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
