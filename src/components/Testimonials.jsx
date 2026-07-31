import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, UserCheck, ShieldCheck } from 'lucide-react';

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState('all');

  const reviews = [
    {
      id: 1,
      name: 'Dr. R. Sundaram',
      role: 'Head of Department, CSE',
      type: 'faculty',
      rating: 5,
      comment: 'CampusStock has completely transformed how our CSE department manages 8 computer laboratories. We can track high-end GPU workstations and software licenses in real-time. NAAC audit preparation takes minutes now!',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      dept: 'Computer Science'
    },
    {
      id: 2,
      name: 'K. Vignesh',
      role: 'Final Year Student, AI & DS',
      type: 'student',
      rating: 5,
      comment: 'Borrowing IoT kits and Arduino boards for our final year project used to take hours of manual paperwork. With CampusStock QR scanning, the lab assistant issued the kit to my roll number in seconds!',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
      dept: 'AI & Data Science'
    },
    {
      id: 3,
      name: 'Mr. T. Ramesh',
      role: 'Registrar & Administrator',
      type: 'admin',
      rating: 5,
      comment: 'From a management perspective, having central visibility over all 5,000+ college assets across engineering, sports, and library divisions gives us unprecedented financial transparency and stock control.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      dept: 'Administration'
    },
    {
      id: 4,
      name: 'Mrs. S. Meenakshi',
      role: 'Senior Lab Assistant, ECE',
      type: 'faculty',
      rating: 5,
      comment: 'The low-stock notification and overdue return alerts are lifesavers. I no longer have to manually search registers for missing Oscilloscopes or Signal Generators.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
      dept: 'Electronics & Comm'
    }
  ];

  const filteredReviews = activeTab === 'all' 
    ? reviews 
    : reviews.filter(r => r.type === activeTab);

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Institutional Endorsements
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Trusted by AIT <span className="text-gradient">Faculty & Students</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            See how CampusStock elevates daily academic workflows and inventory accountability across Adithya Institute of Technology.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Reviews' },
            { id: 'faculty', label: 'Faculty & HODs' },
            { id: 'student', label: 'Students' },
            { id: 'admin', label: 'Administrators' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 relative flex flex-col justify-between"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-100" />

              <div className="relative z-10 space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-4 pt-6 mt-6 border-t border-slate-100 relative z-10">
                <img 
                  src={rev.avatar} 
                  alt={rev.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-500 shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{rev.name}</h4>
                  <p className="text-xs text-slate-500">{rev.role}</p>
                  <span className="inline-block mt-0.5 text-[10px] font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
                    {rev.dept}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
