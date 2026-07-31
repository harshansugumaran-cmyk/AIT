import React, { useState, useEffect } from 'react';
import AitLogo from './AitLogo';
import { LogIn, LayoutDashboard, Menu, X, Shield, ChevronRight } from 'lucide-react';

export default function Navbar({ onNavigate, activePage, loggedInUser }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Departments', href: '#departments' },
    { name: 'Inventory', href: '#inventory' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'glass-nav shadow-lg py-2.5' 
        : 'bg-slate-900/40 backdrop-blur-md py-4 border-b border-white/10'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <button 
          onClick={() => onNavigate('landing')} 
          className="text-left focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-lg p-1"
        >
          <AitLogo darkText={!scrolled} />
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-3 py-2 rounded-md text-xs lg:text-sm font-medium transition-colors ${
                scrolled 
                  ? 'text-slate-700 hover:text-brand-600 hover:bg-brand-50/80' 
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          {loggedInUser ? (
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-cyan-600 hover:from-brand-700 hover:to-cyan-700 text-white px-4 py-2 rounded-xl font-semibold text-sm shadow-md hover:shadow-glow transition-all"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Portal Dashboard</span>
            </button>
          ) : (
            <>
              <button
                onClick={() => onNavigate('dashboard')}
                className={`px-3.5 py-1.5 rounded-lg font-medium text-xs transition-all ${
                  scrolled 
                    ? 'text-brand-700 hover:bg-brand-50 border border-brand-200' 
                    : 'text-blue-200 hover:text-white border border-white/20 hover:bg-white/10'
                }`}
              >
                Live Preview
              </button>
              
              <button
                onClick={() => onNavigate('login')}
                className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-500 hover:to-brand-600 text-white px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm shadow-md hover:shadow-glow transition-all transform hover:-translate-y-0.5"
              >
                <LogIn className="w-4 h-4" />
                <span>Portal Login</span>
              </button>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => onNavigate('login')}
            className="bg-brand-600 text-white p-2 rounded-lg text-xs flex items-center gap-1 font-semibold"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Login</span>
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg ${scrolled ? 'text-slate-800' : 'text-white'}`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-600 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-3 h-3 text-slate-400" />
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('login');
              }}
              className="w-full flex items-center justify-center gap-2 bg-brand-600 text-white py-2.5 rounded-xl font-semibold text-sm shadow-md"
            >
              <LogIn className="w-4 h-4" />
              <span>CampusStock Login</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('dashboard');
              }}
              className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-700 py-2 rounded-xl font-semibold text-xs border border-slate-200"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Direct Dashboard Demo</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
