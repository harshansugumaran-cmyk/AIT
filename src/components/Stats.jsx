import React, { useState, useEffect } from 'react';
import { Box, Users, Building, ArrowUpRight, Activity } from 'lucide-react';

export default function Stats() {
  const [counts, setCounts] = useState({
    items: 0,
    faculty: 0,
    departments: 0,
    transactions: 0
  });

  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts({
        items: Math.floor(5000 * Math.min(progress, 1)),
        faculty: Math.floor(200 * Math.min(progress, 1)),
        departments: Math.floor(25 * Math.min(progress, 1)),
        transactions: Math.floor(10000 * Math.min(progress, 1))
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const statList = [
    {
      label: 'Inventory Items',
      value: `${counts.items.toLocaleString()}+`,
      sub: 'Lab kits, IT systems, & books',
      icon: Box,
      color: 'from-blue-600 to-indigo-600',
      badge: 'Active Stock'
    },
    {
      label: 'Faculty & Staff',
      value: `${counts.faculty}+`,
      sub: 'Verified campus accounts',
      icon: Users,
      color: 'from-orange-500 to-amber-600',
      badge: 'Authorized Users'
    },
    {
      label: 'Departments & Labs',
      value: `${counts.departments}+`,
      sub: 'Academic & admin divisions',
      icon: Building,
      color: 'from-cyan-600 to-blue-600',
      badge: 'Segregated Pools'
    },
    {
      label: 'Transactions Logged',
      value: `${counts.transactions.toLocaleString()}+`,
      sub: 'Checkout & return audits',
      icon: Activity,
      color: 'from-emerald-600 to-teal-600',
      badge: '100% Traceable'
    }
  ];

  return (
    <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Label */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase bg-white/5 border border-white/10 px-4 py-1.5 rounded-full inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Adithya Institute of Technology Operational Metrics
          </span>
        </div>

        {/* 4 Counter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statList.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-md`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 bg-white/10 px-2 py-0.5 rounded-md">
                  {stat.badge}
                </span>
              </div>

              <div className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight mb-1">
                {stat.value}
              </div>

              <div className="text-sm font-bold text-slate-200 mb-1">
                {stat.label}
              </div>

              <div className="text-xs text-slate-400">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
