import React from 'react';
import { Zap, ShieldCheck, Cloud, Smartphone, Sparkles, HeartHandshake } from 'lucide-react';

export default function WhyUs() {
  const reasons = [
    {
      title: 'Fast',
      icon: Zap,
      desc: 'Sub-second QR scanning, instant DB query response, and zero-latency checkouts.',
      color: 'bg-orange-50 text-orange-600 border-orange-200'
    },
    {
      title: 'Secure',
      icon: ShieldCheck,
      desc: 'JWT authentication, SSL/TLS encryption, and role-restricted data visibility.',
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      title: 'Cloud Ready',
      icon: Cloud,
      desc: 'Deployable on AWS, Docker containers, or college intranet servers effortlessly.',
      color: 'bg-cyan-50 text-cyan-600 border-cyan-200'
    },
    {
      title: 'Responsive',
      icon: Smartphone,
      desc: 'Optimized for desktop monitors, iPads, tablets, and smartphone cameras.',
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200'
    },
    {
      title: 'AI Ready',
      icon: Sparkles,
      desc: 'Predictive low-stock forecasting and automated maintenance schedule recommendations.',
      color: 'bg-amber-50 text-amber-600 border-amber-200'
    },
    {
      title: 'Easy to Use',
      icon: HeartHandshake,
      desc: 'Intuitive interface designed for faculty members, lab assistants, and students.',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-400 bg-orange-400/10 px-3 py-1 rounded-full border border-orange-400/20">
            Why CampusStock
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
            Built for Enterprise-Grade <span className="text-gradient-orange">College Operations</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Engineered with modern SaaS standards to give Adithya Institute of Technology absolute control over institutional assets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${item.color} group-hover:scale-110 transition-transform`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
