import { useState, useEffect } from "react";
import { motion, AnimatePresence, LayoutGroup, useScroll, useMotionValueEvent } from "framer-motion";
import { 
  Menu, X, LogOut, Sun, Moon, Sparkles, Zap, 
  ChevronDown, Command, Activity, Cpu, Globe, 
  Box, ShieldCheck
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { logout } from "../lib/firebase";

const navLinks = [
  { label: "Products", href: "#solution", icon: Cpu },
  { label: "Infra", href: "#how-it-works", icon: Globe },
  { label: "Health", href: "#pricing", icon: Activity },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch(err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (previous === undefined) return;
    if (latest > previous && latest > 150) {
      setHidden(true); // scrolling down
    } else {
      setHidden(false); // scrolling up
    }
  });

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      return;
    }
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      initial="visible"
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-[100] pointer-events-none"
    >
      <div className="max-w-5xl mx-auto px-6 pt-6 pointer-events-auto">
        <div className="p-2 rounded-[2rem] flex items-center justify-between border border-border shadow-2xl bg-background/80 backdrop-blur-2xl relative overflow-visible">
          
          {/* subtle glow behind navbar */}
          <div className="absolute inset-0 bg-primary/5 rounded-[2rem] mix-blend-screen pointer-events-none" />

          {/* LOGO */}
          <Link to="/" className="relative z-10 flex items-center gap-3 pl-2 pr-6 group">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 shadow-glow group-hover:rotate-[15deg] transition-transform duration-500">
              <rect width="100" height="100" rx="22" fill="#FF5500"/>
              <path d="M50 15 L71.7 62 L28.3 62 Z" fill="#111"/>
              <path d="M25.5 68 L74.5 68 L80 80 L20 80 Z" fill="#111"/>
            </svg>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tight text-foreground group-hover:text-primary transition-colors">Arera</span>
            </div>
          </Link>

          {/* NAVIGATION LINKS */}
          {!mobileOpen && location.pathname === '/' && (
            <div className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main Navigation">
               {navLinks.map((link) => (
                 <a
                   href={link.href}
                   key={link.label}
                   onClick={(e) => handleClick(e, link.href)}
                   className="px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground hover:bg-secondary transition-all flex items-center gap-2 group"
                   aria-label={`Navigate to ${link.label}`}
                 >
                    <link.icon size={14} className="group-hover:text-primary transition-colors" aria-hidden="true" />
                    <span>{link.label}</span>
                 </a>
               ))}
            </div>
          )}

          {/* RIGHT UTILITIES / AUTH */}
          <div className="relative z-10 flex items-center gap-2 pr-2">
            <button 
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>

            <div className="hidden lg:flex items-center gap-2 ml-2 border-l border-border pl-4">
              {!user ? (
                <>
                  <Link 
                    to="/auth" 
                    className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-all rounded-full hover:bg-secondary"
                  >
                    Auth
                  </Link>
                  <Link
                    to="/auth"
                    className="px-6 py-2.5 bg-primary text-primary-foreground rounded-full text-xs font-bold uppercase tracking-widest shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center gap-2 transition-all hover:-translate-y-0.5"
                  >
                    <Zap size={14} />
                    Access
                  </Link>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/underwriting"
                    className="px-5 py-2.5 bg-secondary text-foreground rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 border border-border transition-all hover:bg-secondary/80"
                  >
                    <ShieldCheck size={14} />
                    Underwriting
                  </Link>
                  <Link
                    to="/playground"
                    className="px-5 py-2.5 bg-secondary text-foreground rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 border border-border transition-all hover:bg-secondary/80"
                  >
                    <Zap size={14} />
                    Terminal
                  </Link>
                  <Link
                    to="/dashboard"
                    className="px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg hover:-translate-y-0.5 transition-all"
                  >
                    <Activity size={14} />
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-10 h-10 ml-2 flex items-center justify-center rounded-full hover:bg-red-500/10 text-destructive transition-all"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Toggle */}
            <button 
              className="lg:hidden w-10 h-10 ml-2 rounded-full flex items-center justify-center text-foreground hover:bg-secondary"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER (Full Page Bento Overlay) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[-1] bg-background/80 backdrop-blur-3xl p-6 pt-32 pointer-events-auto"
          >
            <div className="grid grid-cols-2 gap-4 h-full max-h-[80vh]">
              {location.pathname === '/' && navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={(e) => handleClick(e, link.href)}
                  className="glass-premium p-8 flex flex-col justify-between group"
                >
                   <link.icon size={24} className="text-primary group-hover:scale-125 transition-transform" />
                   <span className="text-xl font-black uppercase tracking-widest">{link.label}</span>
                </motion.a>
              ))}

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="col-span-2 glass-premium p-8 flex flex-col justify-center items-center gap-6"
              >
                  <div className="text-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Identity Hub</span>
                    <h3 className="text-3xl font-black mt-2">Access Portal</h3>
                  </div>
                  {!user ? (
                     <Link to="/auth" className="w-full py-6 hero-gradient text-white text-center rounded-[2rem] font-black uppercase tracking-[0.2em] shadow-glow">
                        Request Credentials
                     </Link>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 w-full">
                       <Link to="/playground" className="py-6 bg-primary text-white text-center rounded-[2.5rem] font-black uppercase tracking-widest">Playground</Link>
                       <Link to="/dashboard" className="py-6 bg-secondary text-foreground text-center rounded-[2.5rem] font-black uppercase tracking-widest border border-border">Dashboard</Link>
                    </div>
                  )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
