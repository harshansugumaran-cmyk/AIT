import React, { useState } from 'react';
import FeatureModal from './FeatureModal';
import { 
  PackageSearch, RefreshCw, QrCode, LineChart, 
  Building2, ShieldCheck, ArrowUpRight, Sparkles 
} from 'lucide-react';

export default function Features({ onLaunchPortal }) {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const features = [
    {
      id: 'tracking',
      title: 'Inventory Tracking',
      icon: PackageSearch,
      description: 'Real-time lifecycle tracking of computers, laboratory instruments, and classroom assets across all campus blocks.',
      extendedDescription: 'CampusStock provides high-precision serial number and RFID tag tracking for thousands of college assets. Monitor asset location, physical condition, warranty dates, and maintenance logs seamlessly.',
      highlights: [
        'Live status monitoring (Available, Issued, Maintenance)',
        'Serial number & batch tracking',
        'Automatic low-stock notification triggers',
        'Multi-building campus location mapping'
      ],
      color: 'from-blue-500 to-indigo-600',
      badge: 'Real-Time'
    },
    {
      id: 'issue-return',
      title: 'Issue & Return Management',
      icon: RefreshCw,
      description: 'Automated workflow for issuing equipment to students and faculty with instant due-date alerts and digital receipts.',
      extendedDescription: 'Eliminate manual ledger entry books. Issue lab kits, project components, and library books directly to student roll numbers with clear return schedules, overdue notifications, and damage log tracking.',
      highlights: [
        'One-click student roll number lookup',
        'Automated return deadline reminders',
        'Condition assessment on item check-in',
        'Digital signature & PDF receipt generation'
      ],
      color: 'from-orange-500 to-amber-600',
      badge: 'Automated'
    },
    {
      id: 'qr-scan',
      title: 'QR Code Scanning',
      icon: QrCode,
      description: 'Instant item identification using smart QR code labels scanner built directly into desktop and mobile cameras.',
      extendedDescription: 'Every registered asset gets a unique, tamper-proof QR label. Lab assistants and store keepers can scan any item in under 0.5 seconds to view complete maintenance history or process checkout.',
      highlights: [
        'Instant optical scanner engine',
        'Bulk QR code generator & label printer',
        'Mobile web-camera scanner support',
        'Anti-tamper asset verification'
      ],
      color: 'from-cyan-500 to-blue-600',
      badge: 'High Speed'
    },
    {
      id: 'analytics',
      title: 'Reports & Analytics',
      icon: LineChart,
      description: 'Visual analytics, asset utilization graphs, and exportable audit reports for NAAC accreditation and annual budgets.',
      extendedDescription: 'Generate executive analytics for HODs and principal review. Export detailed CSV/Excel reports covering yearly depreciation, department asset allocation, and stock valuation.',
      highlights: [
        'Interactive bar & pie charts',
        'NAAC & AICTE compliance audit templates',
        'Depreciation calculation models',
        'One-click Excel & PDF export'
      ],
      color: 'from-emerald-500 to-teal-600',
      badge: 'NAAC Ready'
    },
    {
      id: 'dept-mgmt',
      title: 'Department Management',
      icon: Building2,
      description: 'Granular asset segregation across CSE, AI & DS, Mechanical, Civil, EEE, ECE, MBA, Library, and Sports.',
      extendedDescription: 'Configure dedicated inventory pools for all academic and administrative divisions. Assign department heads, allocate budget ceilings, and transfer items between labs effortlessly.',
      highlights: [
        'Dedicated department inventory pools',
        'Inter-department asset transfer logs',
        'Lab-wise asset grouping (Lab 1, Lab 2, etc.)',
        'Departmental budget allocation views'
      ],
      color: 'from-violet-500 to-purple-600',
      badge: '10+ Depts'
    },
    {
      id: 'rbac',
      title: 'Role-Based Access',
      icon: ShieldCheck,
      description: 'Multi-level permissions for Administrators, Faculty, Lab Assistants, Store Keepers, HODs, and Students.',
      extendedDescription: 'Enforce enterprise security protocols with fine-grained access control. Ensure store keepers manage stock entries while students only view item availability and personal issue records.',
      highlights: [
        '6 specialized user permission roles',
        'JWT token-based session security',
        'Comprehensive audit log trails',
        'Auto inactivity logout & encryption'
      ],
      color: 'from-rose-500 to-red-600',
      badge: 'Secure'
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Enterprise Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Designed for Academic <span className="text-gradient">Excellence & Control</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            A comprehensive suite of inventory tools crafted specifically for the operational demands of Adithya Institute of Technology.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedFeature(item)}
              className="group relative bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden flex flex-col justify-between"
            >
              {/* Gradient Top Line */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${item.color}`} />

              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-md group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200 group-hover:bg-brand-50 group-hover:text-brand-700 transition-colors">
                    {item.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold font-display text-slate-900 mb-3 group-hover:text-brand-600 transition-colors flex items-center justify-between">
                  <span>{item.title}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-brand-600" />
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-600 group-hover:text-brand-700">
                <span>View Full Specifications</span>
                <span className="text-lg font-bold">→</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Feature Detail Modal */}
      {selectedFeature && (
        <FeatureModal 
          feature={selectedFeature} 
          onClose={() => setSelectedFeature(null)} 
          onLaunchPortal={onLaunchPortal}
        />
      )}
    </section>
  );
}
