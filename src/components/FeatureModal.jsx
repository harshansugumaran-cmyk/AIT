import React from 'react';
import { X, CheckCircle, ArrowRight, Shield, Zap, Sparkles } from 'lucide-react';

export default function FeatureModal({ feature, onClose, onLaunchPortal }) {
  if (!feature) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        
        {/* Header with Gradient */}
        <div className="relative p-6 bg-gradient-to-r from-brand-900 via-brand-800 to-cyan-900 text-white">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/70 hover:text-white bg-white/10 rounded-full hover:bg-white/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="p-3.5 bg-white/10 rounded-xl border border-white/20 text-orange-400">
              <feature.icon className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-wider uppercase text-cyan-300">Enterprise Feature</span>
              <h3 className="text-2xl font-bold font-display text-white">{feature.title}</h3>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            {feature.extendedDescription || feature.description}
          </p>

          <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-600" />
              Key Capabilities & Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700">
              {feature.highlights?.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              Close Window
            </button>

            <button
              onClick={() => {
                onClose();
                onLaunchPortal();
              }}
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-glow transition-all"
            >
              <span>Test in Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
