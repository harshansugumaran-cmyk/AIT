import React from 'react';
import { 
  Laptop, QrCode, Cpu, BookOpen, Microscope, Trophy, 
  BarChart3, CheckCircle2, ShieldCheck, Box, Zap 
} from 'lucide-react';

export default function HeroIllustration({ onExploreDashboard }) {
  return (
    <div className="relative w-full max-w-xl mx-auto lg:max-w-none">
      {/* Background Ambient Glow */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-brand-400/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse-glow" />

      {/* Main Glass Mockup Container */}
      <div className="relative z-10 bg-slate-900/80 backdrop-blur-xl border border-white/20 rounded-2xl p-4 sm:p-6 shadow-2xl shadow-brand-950/50 transform lg:rotate-1 hover:rotate-0 transition-transform duration-500">
        
        {/* Mockup Window Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500" />
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-[11px] font-medium text-slate-400 ml-2">CampusStock v2.5 Enterprise</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Live Sync
            </span>
          </div>
        </div>

        {/* Dashboard Preview Inside Illustration */}
        <div className="grid grid-cols-12 gap-3">
          {/* Top Metric Cards */}
          <div className="col-span-6 bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
              <span>Total Assets</span>
              <Box className="w-3.5 h-3.5 text-brand-400" />
            </div>
            <div className="text-xl font-bold text-white">5,420</div>
            <div className="text-[10px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
              <span>↑ 12% from last month</span>
            </div>
          </div>

          <div className="col-span-6 bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
              <span>QR Scanned Today</span>
              <QrCode className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-xl font-bold text-cyan-300">418</div>
            <div className="text-[10px] text-cyan-400 font-medium flex items-center gap-1 mt-1">
              <span>100% Verified</span>
            </div>
          </div>

          {/* Center Chart Graphic */}
          <div className="col-span-12 bg-slate-950/60 border border-white/10 rounded-xl p-3">
            <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
              <span className="font-medium flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-brand-400" />
                Department Asset Allocation
              </span>
              <span className="text-[10px] text-slate-400">Real-time</span>
            </div>
            
            {/* SVG Chart Bars */}
            <div className="h-24 w-full flex items-end justify-between gap-2 pt-2 px-1">
              {[
                { dept: 'CSE', val: '85%', color: 'bg-brand-500' },
                { dept: 'AI&DS', val: '92%', color: 'bg-cyan-500' },
                { dept: 'ECE', val: '65%', color: 'bg-blue-500' },
                { dept: 'Mech', val: '78%', color: 'bg-orange-500' },
                { dept: 'Civil', val: '50%', color: 'bg-indigo-500' },
                { dept: 'Lib', val: '95%', color: 'bg-emerald-500' },
              ].map((item) => (
                <div key={item.dept} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="w-full bg-slate-800 rounded-t-sm h-16 flex items-end">
                    <div 
                      className={`w-full rounded-t-sm transition-all duration-500 ${item.color} group-hover:brightness-125`}
                      style={{ height: item.val }}
                    />
                  </div>
                  <span className="text-[9px] text-slate-400 font-medium">{item.dept}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Equipment Badges */}
          <div className="col-span-12 flex flex-wrap gap-2 pt-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-blue-500/10 text-blue-300 border border-blue-500/20">
              <Microscope className="w-3 h-3 text-cyan-400" /> Lab Equipment
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              <Cpu className="w-3 h-3 text-brand-400" /> IT & Compute
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-orange-500/10 text-orange-300 border border-orange-500/20">
              <BookOpen className="w-3 h-3 text-orange-400" /> Library Assets
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
              <Trophy className="w-3 h-3 text-emerald-400" /> Sports Kits
            </span>
          </div>
        </div>
      </div>

      {/* Floating Glass Badges */}
      <div className="absolute -top-4 -right-4 z-20 bg-white/90 backdrop-blur-lg border border-white text-slate-900 rounded-xl p-3 shadow-xl animate-float hidden sm:flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-600 flex items-center justify-center font-bold">
          <Zap className="w-5 h-5 text-orange-500" />
        </div>
        <div>
          <p className="text-xs font-bold">InstaScan QR</p>
          <p className="text-[10px] text-slate-500">Auto Issue in 0.5s</p>
        </div>
      </div>

      <div className="absolute -bottom-6 -left-6 z-20 bg-slate-900/90 backdrop-blur-lg border border-brand-500/30 text-white rounded-xl p-3 shadow-2xl animate-float-delayed hidden sm:flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-bold text-white">Role Access Control</p>
          <p className="text-[10px] text-slate-300">AIT Faculty & Admin</p>
        </div>
      </div>
    </div>
  );
}
