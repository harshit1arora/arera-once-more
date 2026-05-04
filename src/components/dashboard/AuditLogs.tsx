import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, ShieldCheck, Download, ExternalLink, Activity, Loader2, AlertCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiWithAuth, parseResponse } from "@/lib/api-client";

export default function AuditLogs() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: logs, isLoading, isError, refetch } = useQuery({
    queryKey: ['audit-logs'],
    queryFn: async () => {
      const res = await apiWithAuth("/v1/system/audit-logs?limit=100");
      return parseResponse(res);
    }
  });

  const filteredLogs = (logs || []).filter((log: any) =>
    log.action?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.actor?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.id?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="h-[400px] flex flex-col items-center justify-center gap-4 text-muted-foreground">
        <Loader2 className="animate-spin text-primary" size={32} />
        <span className="text-[10px] uppercase tracking-widest font-black">Loading Immutable Ledger...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="h-[400px] flex flex-col items-center justify-center gap-4 text-red-400">
        <AlertCircle size={32} />
        <span className="text-sm">Failed to load audit logs.</span>
        <button onClick={() => refetch()} className="text-[10px] underline uppercase tracking-widest">Retry</button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-display font-bold">Immutable Compliance Ledger</h2>
          <p className="text-muted-foreground mt-1 text-sm">WORM (Write Once, Read Many) secure audit logs for RBI compliance.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:shadow-glow transition-all active:scale-95">
          <Download size={14} /> Export CSV Ledger
        </button>
      </div>

      <div className="glass-panel border p-6 rounded-[2rem] bg-black/40">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <input 
              type="text" 
              placeholder="Query by Action, Actor, or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground"
            />
          </div>
          <button className="px-5 py-3 border border-white/10 rounded-xl flex items-center gap-2 bg-white/5 hover:bg-white/10 text-sm font-bold text-muted-foreground transition-all">
            <Filter size={16} /> Filters
          </button>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left font-mono">
            <thead>
              <tr className="border-b border-white/5 text-[10px] uppercase tracking-widest text-muted-foreground font-black">
                <th className="py-4 px-4">Audit ID</th>
                <th className="py-4 px-4">Timestamp</th>
                <th className="py-4 px-4">Actor</th>
                <th className="py-4 px-4">Action Event</th>
                <th className="py-4 px-4">Detail</th>
                <th className="py-4 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-muted-foreground italic">
                    <ShieldCheck size={24} className="mx-auto mb-4 opacity-20" />
                    No audit events recorded yet. Actions will stream here in real-time.
                  </td>
                </tr>
              ) : filteredLogs.map((log: any) => (
                <tr key={log.id} className="hover:bg-white/5 transition-colors group">
                  <td className="py-4 px-4 font-bold text-foreground opacity-80 group-hover:text-primary transition-colors">{log.id?.substring(0, 8)}</td>
                  <td className="py-4 px-4 text-muted-foreground">
                    {log.timestamp ? new Date(log.timestamp).toLocaleString() : '-'}
                  </td>
                  <td className="py-4 px-4">
                     <span className="px-2 py-1 bg-white/5 rounded text-[10px] uppercase tracking-wider">{log.actor || 'system'}</span>
                  </td>
                  <td className="py-4 px-4 font-bold max-w-[200px] truncate text-primary/80">{log.action}</td>
                  <td className="py-4 px-4 text-muted-foreground text-xs max-w-[250px] truncate">
                    {log.detail || '-'}
                  </td>
                  <td className="py-4 px-4 text-right">
                    {log.success !== false ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-green-500 bg-green-500/10 px-2.5 py-1 rounded-full border border-green-500/20">
                        <ShieldCheck size={12} /> Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-yellow-500 bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">
                        <Activity size={12} /> Flagged
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
