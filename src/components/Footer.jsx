import React from 'react';
import AitLogo from './AitLogo';
import { 
  MapPin, Phone, Mail, Globe, Shield, Award, 
  Linkedin, Twitter, Facebook, Youtube, ArrowUpRight 
} from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-white/10 relative overflow-hidden">
      
      {/* Top Accent Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-600 via-orange-500 to-cyan-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1 & 2: College Info */}
          <div className="lg:col-span-2 space-y-6">
            <AitLogo darkText={true} />
            
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Adithya Institute of Technology (AIT) is an autonomous, NAAC A+ accredited institution committed to academic innovation, industry integration, and world-class laboratory infrastructure.
            </p>

            {/* Address & Contact Cards */}
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                <span>
                  S.F. No. 564/2, Kurumbapalayam, Sathy Road, Coimbatore - 641107, Tamil Nadu, India.
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>+91 422 2694321 / 2694322</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span>info@adithyatech.edu.in | inventory@adithyatech.edu.in</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              {[Linkedin, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#social"
                  className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-brand-600 hover:border-brand-500 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Navigation Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold font-display text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {['Home', 'About Us', 'Features', 'Departments', 'Inventory Pool', 'Portal Login'].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      if (item === 'Portal Login') onNavigate('login');
                      else onNavigate('landing');
                    }}
                    className="hover:text-cyan-400 transition-colors flex items-center gap-1 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-cyan-400 transition-colors" />
                    <span>{item}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Academic Departments */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold font-display text-white uppercase tracking-wider">
              Departments Covered
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {[
                'Computer Science (CSE)',
                'Artificial Intelligence (AI&DS)',
                'Electronics & Comm (ECE)',
                'Mechanical Engineering',
                'Civil Engineering',
                'Central Library & Sports'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-orange-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Accreditation & System Status */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold font-display text-white uppercase tracking-wider">
              Accreditation & System
            </h4>
            
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-orange-400">
                <Award className="w-4 h-4" />
                <span>NAAC A+ Grade Autonomous</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Approved by AICTE, New Delhi & Affiliated to Anna University, Chennai.
              </p>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-emerald-400 font-semibold">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  CampusStock v2.5 Online
                </span>
                <span>JWT Secured</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} <strong className="text-slate-300">Adithya Institute of Technology</strong>. All Rights Reserved. CampusStock Inventory Platform.
          </div>

          <div className="flex items-center space-x-6 text-slate-400">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#security" className="hover:text-white transition-colors">Security Audit</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
