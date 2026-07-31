import React, { useState } from 'react';
import { 
  Laptop, Bot, Wrench, Building2, Zap, Radio, 
  Briefcase, BookOpen, Trophy, Landmark, ArrowRight, CheckCircle2 
} from 'lucide-react';

export default function Departments({ onSelectDepartment }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const departments = [
    {
      id: 'cse',
      name: 'Computer Science (CSE)',
      code: 'CSE',
      icon: Laptop,
      items: 1250,
      labs: 8,
      lead: 'Dr. R. Sundaram, HOD',
      category: 'engineering',
      keyAssets: 'High-Performance Servers, i7 Workstations, Cisco Routers, GPUs',
      color: 'border-l-brand-600 bg-brand-50/50'
    },
    {
      id: 'aids',
      name: 'Artificial Intelligence (AI & DS)',
      code: 'AI&DS',
      icon: Bot,
      items: 840,
      labs: 5,
      lead: 'Dr. M. Priyadharshini, HOD',
      category: 'engineering',
      keyAssets: 'NVIDIA RTX 4090 Rigs, Deep Learning Clusters, IoT Kits',
      color: 'border-l-cyan-600 bg-cyan-50/50'
    },
    {
      id: 'ece',
      name: 'Electronics & Comm (ECE)',
      code: 'ECE',
      icon: Radio,
      items: 960,
      labs: 6,
      lead: 'Dr. K. Anand, HOD',
      category: 'engineering',
      keyAssets: 'Digital Storage Oscilloscopes, Spectrum Analyzers, FPGA Kits',
      color: 'border-l-blue-600 bg-blue-50/50'
    },
    {
      id: 'mech',
      name: 'Mechanical Engineering',
      code: 'MECH',
      icon: Wrench,
      items: 720,
      labs: 6,
      lead: 'Dr. V. Rajesh, HOD',
      category: 'engineering',
      keyAssets: 'CNC Machines, Universal Testing Machine, Lathes, 3D Printers',
      color: 'border-l-orange-500 bg-orange-50/50'
    },
    {
      id: 'civil',
      name: 'Civil Engineering',
      code: 'CIVIL',
      icon: Building2,
      items: 480,
      labs: 4,
      lead: 'Dr. S. Kavitha, HOD',
      category: 'engineering',
      keyAssets: 'Total Stations, Compression Testing Machines, Concrete Mixers',
      color: 'border-l-amber-600 bg-amber-50/50'
    },
    {
      id: 'eee',
      name: 'Electrical & Electronics (EEE)',
      code: 'EEE',
      icon: Zap,
      items: 610,
      labs: 5,
      lead: 'Dr. P. Murugan, HOD',
      category: 'engineering',
      keyAssets: 'DC Motors, Power Electronics Trainers, Transformers',
      color: 'border-l-indigo-600 bg-indigo-50/50'
    },
    {
      id: 'mba',
      name: 'Management Studies (MBA)',
      code: 'MBA',
      icon: Briefcase,
      items: 210,
      labs: 2,
      lead: 'Dr. N. Archana, Director',
      category: 'management',
      keyAssets: 'Business Analytics Lab PCs, Smart Projectors, Sound Systems',
      color: 'border-l-violet-600 bg-violet-50/50'
    },
    {
      id: 'library',
      name: 'Central Library',
      code: 'LIB',
      icon: BookOpen,
      items: 4500,
      labs: 3,
      lead: 'Mr. G. Saravanan, Librarian',
      category: 'central',
      keyAssets: 'Reference Textbooks, IEEE Journals, Digital Kiosks, Kindle E-readers',
      color: 'border-l-emerald-600 bg-emerald-50/50'
    },
    {
      id: 'sports',
      name: 'Physical Education & Sports',
      code: 'SPORTS',
      icon: Trophy,
      items: 380,
      labs: 2,
      lead: 'Mr. A. Karthik, Physical Director',
      category: 'central',
      keyAssets: 'Cricket Kits, Badminton Rackets, Gym Equipment, Football Turf Kits',
      color: 'border-l-rose-500 bg-rose-50/50'
    },
    {
      id: 'admin',
      name: 'Central Administration',
      code: 'ADMIN',
      icon: Landmark,
      items: 520,
      labs: 4,
      lead: 'Mr. T. Ramesh, Registrar',
      category: 'admin',
      keyAssets: 'Office Printers, Desktop Computers, Biometric Attendance Scanners',
      color: 'border-l-slate-600 bg-slate-100/50'
    }
  ];

  const filteredDepts = activeCategory === 'all' 
    ? departments 
    : departments.filter(d => d.category === activeCategory);

  return (
    <section id="departments" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Institutional Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            10+ Specialized Department <span className="text-gradient">Inventory Pools</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Every laboratory, library section, and administrative office at Adithya Institute of Technology has dedicated stock control.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Departments (10)' },
            { id: 'engineering', label: 'Engineering Labs (6)' },
            { id: 'management', label: 'MBA Division (1)' },
            { id: 'central', label: 'Library & Sports (2)' },
            { id: 'admin', label: 'Administration (1)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === tab.id
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30 scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDepts.map((dept) => (
            <div
              key={dept.id}
              className={`border border-slate-200 border-l-4 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between ${dept.color}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-white text-brand-600 shadow-sm border border-slate-200">
                      <dept.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        Dept Code: {dept.code}
                      </span>
                      <h3 className="font-bold text-slate-900 text-base leading-tight">
                        {dept.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 my-4 bg-white/80 p-3 rounded-xl border border-slate-200/60 text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px] block">Logged Assets</span>
                    <span className="font-extrabold text-slate-900 text-sm">{dept.items.toLocaleString()} Units</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">Active Labs/Rooms</span>
                    <span className="font-bold text-brand-700 text-sm">{dept.labs} Locations</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  <strong className="text-slate-800">Primary Inventory:</strong> {dept.keyAssets}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">{dept.lead}</span>
                <button
                  onClick={() => onSelectDepartment(dept.code)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700 hover:underline"
                >
                  <span>Explore Pool</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
