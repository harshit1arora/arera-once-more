import { AnimatePresence, motion } from "framer-motion";
import { X, FileText, Printer, CheckCircle, ShieldCheck, Database, Calendar } from "lucide-react";

interface AuditReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  logId?: string;
}

export default function AuditReportModal({ isOpen, onClose, logId }: AuditReportModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-[#0a0a0c] border border-white/20 rounded-[1.5rem] shadow-2xl z-10 overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header Controls */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5 shrink-0">
            <h3 className="font-display font-bold flex items-center gap-2">
              <ShieldCheck size={18} className="text-primary" /> Immutable Audit Trajectory
            </h3>
            <div className="flex items-center gap-2">
               <button className="flex items-center gap-2 px-4 py-2 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-bold transition-all">
                 <Printer size={14} /> Print Dossier
               </button>
               <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                 <X size={18} />
               </button>
            </div>
          </div>

          {/* Printable Report Content */}
          <div className="p-10 overflow-y-auto custom-scrollbar flex-1 bg-white text-black font-mono">
            {/* Report Header Logo/Metadata */}
            <div className="flex justify-between items-start border-b-2 border-black pb-8 mb-8">
              <div>
                 <h1 className="text-3xl font-black uppercase tracking-tighter mb-1 font-sans">ARERA AI ENGINE</h1>
                 <p className="text-xs uppercase tracking-widest font-bold text-gray-500">Regulator Export Generator (RBI Sub-Clause 11B)</p>
              </div>
              <div className="text-right text-xs">
                 <p><strong>Export Hash:</strong> 8F92-XA1B-44LL-0001</p>
                 <p><strong>Generation DB Time:</strong> {new Date().toISOString()}</p>
                 <p><strong>Record Status:</strong> <span className="bg-black text-white px-2 py-0.5 rounded ml-1">IMMUTABLE / SEALED</span></p>
              </div>
            </div>

            {/* Core Snapshot */}
            <h2 className="text-sm font-black uppercase tracking-widest border-b border-gray-300 pb-2 mb-4 flex items-center gap-2">
               <Database size={16} /> Trace Record: {logId || "AUD-9921"}
            </h2>
            
            <div className="grid grid-cols-2 gap-8 mb-10 text-sm">
               <div>
                  <p className="mb-2"><span className="text-gray-500 w-32 inline-block">Execute Engine:</span> System AI Node</p>
                  <p className="mb-2"><span className="text-gray-500 w-32 inline-block">Trigger Source:</span> API.Ingress.v1</p>
                  <p className="mb-2"><span className="text-gray-500 w-32 inline-block">Execution Policy:</span> risk_policy_v2_1.json</p>
               </div>
               <div>
                  <p className="mb-2"><span className="text-gray-500 w-32 inline-block">Decision:</span> <strong className="text-green-700">APPROVED</strong></p>
                  <p className="mb-2"><span className="text-gray-500 w-32 inline-block">Compute Time:</span> 42ms</p>
                  <p className="mb-2"><span className="text-gray-500 w-32 inline-block">Compliance:</span> VERIFIED (Level 1)</p>
               </div>
            </div>

            {/* Deep Audit Data */}
            <h2 className="text-sm font-black uppercase tracking-widest border-b border-gray-300 pb-2 mb-4 flex items-center gap-2">
               <FileText size={16} /> Bureau Logic Vectors Replay
            </h2>

            <div className="bg-gray-100 p-6 rounded border border-gray-200 mb-8 font-sans">
               <h4 className="font-bold text-sm mb-4">Rule Application Fallthrough:</h4>
               <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-3">
                     <CheckCircle size={14} className="text-gray-400" />
                     <span>Step 1: Check Global Blocklist. <strong className="text-green-700">PASS</strong> (No Match)</span>
                  </li>
                  <li className="flex items-center gap-3">
                     <CheckCircle size={14} className="text-gray-400" />
                     <span>Step 2: Fraud Vector Cross-check (Experian Hunter). <strong className="text-green-700">PASS</strong></span>
                  </li>
                  <li className="flex items-center gap-3 text-black">
                     <CheckCircle size={14} className="text-green-600" />
                     <span><strong>Step 3: Auto-Approve Check. Rule [Credit Score &gt; 700].</strong> <br/>
                     <span className="text-xs text-gray-500 italic pl-7">Evaluated value: 742 &gt; 700. Condition satisfied. Halting rule engine.</span></span>
                  </li>
               </ul>
            </div>

            <div className="text-center text-xs text-gray-500 pt-8 border-t border-dashed border-gray-300">
               Cryptographic Signature: SHA-256(7c9e7c1494b2684ab7c1...8f) <br/>
               This document holds mathematical proof of computation and cannot be forged.
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
