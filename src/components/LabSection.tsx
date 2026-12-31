import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { OPERATOR_PROFILE, LAB_ENTRIES, LabEntry } from '../data/portfolioData';
import {
  Terminal,
  Disc,
  BarChart3,
  Activity,
  Layers,
  CheckCircle2,
  Copy,
  Check,
  Server,
  ShieldCheck,
  Cpu,
  AlertCircle,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

const LAB_SNIPPETS: Record<string, { filename: string; code: string }> = {
  'lab-01': {
    filename: 'orion-core/src/telemetry.rs',
    code: `// ORION System Telemetry & Permissioned Command Engine
use tauri::command;
use sysinfo::{System, SystemExt, CpuExt};

#[command]
pub async fn inspect_system_state() -> Result<HostDiagnostics, String> {
    let mut sys = System::new_all();
    sys.refresh_all();
    
    Ok(HostDiagnostics {
        cpu_load: sys.global_cpu_info().cpu_usage(),
        ram_used_mb: sys.used_memory() / 1024 / 1024,
        total_ram_mb: sys.total_memory() / 1024 / 1024,
        kernel_version: sys.kernel_version().unwrap_or_default(),
    })
}`,
  },
  'lab-02': {
    filename: 'build-iso/auto/config',
    code: `#!/bin/sh
set -eu

# Automated Debian live-build configuration for minimal Kali ISO
lb config noauto \\
  --mode debian \\
  --distribution kali-rolling \\
  --architectures amd64 \\
  --archive-areas "main contrib non-free non-free-firmware" \\
  --bootappend-live "boot=live components quiet splash timezone=Africa/Nairobi" \\
  --iso-volume "KALI-ORION-LIVE" \\
  "\${@}"

echo "[+] Live-build configuration initialized successfully."`,
  },
  'lab-03': {
    filename: 'analytics/financial_intelligence.py',
    code: `# Financial Data Science & Market Time-Series Pipeline
import pandas as pd
import numpy as np
from sklearn.ensemble import GradientBoostingRegressor

def analyze_market_series(df: pd.DataFrame) -> dict:
    df['Daily_Return'] = df['Close'].pct_change()
    rolling_vol = df['Daily_Return'].rolling(window=20).std() * np.sqrt(252)
    sma_50 = df['Close'].rolling(window=50).mean()
    
    # Exploratory volatility & momentum baseline
    return {
        "annualized_vol": float(rolling_vol.iloc[-1]),
        "current_sma_50": float(sma_50.iloc[-1]),
        "total_periods": len(df)
    }`,
  },
  'lab-04': {
    filename: 'gods-eye/src/console.tsx',
    code: `// God's Eye Operational Intelligence Console Interface
import { useHostTelemetry } from './hooks/useTelemetry';

export const GodsEyeConsole = () => {
  const { metrics, networkSockets, securityLogs } = useHostTelemetry();
  
  return (
    <div className="terminal-console border border-sky-500/40 bg-black/90 p-4">
      <div className="telemetry-bar text-xs font-mono text-sky-400">
        CPU: {metrics.cpuLoad}% | RAM: {metrics.ramUsed}MB | DEFCON: NOMINAL
      </div>
      <div className="socket-audit text-[11px] font-mono text-slate-300">
        Active Sockets: {networkSockets.length} | Audit Gates: ACTIVE
      </div>
    </div>
  );
};`,
  },
  'lab-05': {
    filename: 'server/routes/payment_callback.ts',
    code: `// Secure Full-Stack Application: M-Pesa Callback Webhook
import express, { Request, Response } from 'express';
const router = express.Router();

router.post('/api/payments/callback', async (req: Request, res: Response) => {
  const { Body: { stkCallback } } = req.body;
  const { CheckoutRequestID, ResultCode, ResultDesc } = stkCallback;
  
  // Idempotent database record update with audit timestamp
  await updatePaymentRecord(CheckoutRequestID, ResultCode === 0 ? 'COMPLETED' : 'FAILED');
  return res.status(200).json({ status: 'Callback verified' });
});`,
  },
};

export const LabSection: React.FC = () => {
  const [activeLabId, setActiveLabId] = useState<string>('lab-01');
  const [copied, setCopied] = useState(false);

  const activeLab = LAB_ENTRIES.find((l) => l.id === activeLabId) || LAB_ENTRIES[0];
  const activeSnippet = LAB_SNIPPETS[activeLab.id] || LAB_SNIPPETS['lab-01'];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getLabIcon = (id: string) => {
    switch (id) {
      case 'lab-01':
        return Terminal;
      case 'lab-02':
        return Disc;
      case 'lab-03':
        return BarChart3;
      case 'lab-04':
        return Activity;
      case 'lab-05':
        return Layers;
      default:
        return Server;
    }
  };

  return (
    <motion.section
      id="lab"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="py-20 md:py-28 border-t border-slate-800/60 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Systems, Data & Fintech Labs"
          title="The Engineering & Research Labs"
          subtitle="The Labs are where I test ideas, build tools, and document ongoing work across security, systems engineering, data science, and financial technology."
        />

        {/* Tactical Lab Container with Glassmorphic Overlay */}
        <div className="rounded-2xl bg-black/60 backdrop-blur-md border border-slate-800/90 p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle Ambient Backdrops */}
          <div className="absolute top-0 right-10 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Workstation Lab Banner with High-Contrast Telemetry Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.99 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8 rounded-xl overflow-hidden border border-slate-700/80 relative group bg-slate-950 shadow-xl"
          >
            <img
              src={OPERATOR_PROFILE.labImage}
              alt="Systems and Engineering Command Deck"
              className="w-full h-44 sm:h-56 md:h-60 object-cover opacity-75 group-hover:opacity-90 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090d18] via-[#090d18]/50 to-transparent pointer-events-none" />

            {/* Banner Header Overlay */}
            <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-xs font-mono">
              <span className="px-2.5 py-1 rounded bg-slate-950/80 border border-slate-700/80 text-sky-400 font-semibold flex items-center gap-1.5 shadow">
                <Server className="w-3.5 h-3.5 text-sky-400" />
                SECURITY & SYSTEMS LAB ENVIRONMENT
              </span>
              <span className="px-2.5 py-1 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-bold flex items-center gap-1.5 shadow">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                ACTIVE WORKSTATION
              </span>
            </div>

            {/* Banner Bottom Footer Bar */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-200 font-medium px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700/80 backdrop-blur-md shadow-lg flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-sky-400" />
                Kali Linux · Debian live-build · Python Analytics · Rust Tauri v2
              </span>
              <span className="text-sky-300 font-semibold px-3 py-1.5 rounded-lg bg-sky-950/80 border border-sky-500/40 hidden sm:inline shadow">
                Nairobi Workstation Rig
              </span>
            </div>
          </motion.div>

          {/* Interactive Tactical Navigation Tabs (LAB-01 through LAB-05) */}
          <div className="flex items-center gap-2 pb-6 border-b border-slate-800/90 overflow-x-auto mb-8">
            {LAB_ENTRIES.map((lab) => {
              const Icon = getLabIcon(lab.id);
              const isActive = activeLabId === lab.id;

              return (
                <button
                  key={lab.id}
                  onClick={() => setActiveLabId(lab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30 border border-sky-400'
                      : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>
                    {lab.code} — {lab.title.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Lab Details & Code Inspector */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              {/* Left Card: Lab Overview, Description & Key Points */}
              <div className="lg:col-span-6 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/80 hover:border-sky-500/60 p-6 sm:p-7 shadow-xl hover:shadow-sky-500/10 transition-all duration-300 flex flex-col justify-between relative group overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 via-cyan-400 to-transparent" />
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded text-[11px] font-mono uppercase tracking-wider bg-sky-500/15 border border-sky-500/30 text-sky-400 font-semibold flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" />
                      {activeLab.code}
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                      {activeLab.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-sky-300 transition-colors">
                    {activeLab.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed font-sans">
                    {activeLab.description}
                  </p>

                  {/* Subtle Disclaimer if applicable (e.g. LAB-03) */}
                  {activeLab.disclaimer && (
                    <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs font-mono text-amber-300/90">
                      <AlertCircle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
                      <span>{activeLab.disclaimer}</span>
                    </div>
                  )}

                  {/* Key Points List */}
                  <div className="mt-5 space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-2 font-semibold">
                      Architectural & Functional Key Points
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                      {activeLab.keyPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 mt-1 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Stack Tags */}
                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-2 font-semibold">
                    STACK & TOOLING
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeLab.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-950/90 border border-slate-800/80 text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Card: Code Implementation Inspection */}
              <div className="lg:col-span-6 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/80 hover:border-sky-500/60 p-6 sm:p-7 shadow-xl hover:shadow-sky-500/10 transition-all duration-300 flex flex-col justify-between relative group overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 via-cyan-400 to-transparent" />
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded text-[11px] font-mono uppercase tracking-wider bg-sky-500/15 border border-sky-500/30 text-sky-400 font-semibold flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        Implementation Blueprint
                      </span>
                    </div>
                    <button
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
                      title="Copy code snippet"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-sky-400" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h4 className="text-lg font-bold text-white tracking-tight">
                    {activeSnippet.filename}
                  </h4>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    Audited system layer source excerpt
                  </p>

                  <div className="mt-4 rounded-lg bg-slate-950/95 border border-slate-800/90 p-4 font-mono text-xs text-sky-300/90 overflow-x-auto shadow-inner">
                    <pre className="leading-relaxed">
                      <code>{activeSnippet.code}</code>
                    </pre>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-sky-400" />
                    Verified Local Environment
                  </span>
                  <span className="text-sky-400 font-semibold">100% Auditable</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
};
