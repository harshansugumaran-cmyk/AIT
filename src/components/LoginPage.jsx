import React, { useState } from 'react';
import AitLogo from './AitLogo';
import { 
  User, Lock, Shield, ArrowRight, CheckCircle2, 
  Sparkles, KeyRound, Eye, EyeOff, LayoutDashboard, 
  Box, AlertCircle, RefreshCw, Layers 
} from 'lucide-react';

export default function LoginPage({ onLoginSuccess, onNavigateToLanding }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Administrator');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showBlurredPreview, setShowBlurredPreview] = useState(false);

  const roles = [
    { id: 'Administrator', title: 'Administrator', icon: Shield, desc: 'Full system control & audits' },
    { id: 'Faculty', title: 'Faculty', icon: User, desc: 'Classroom & lab kit requests' },
    { id: 'Lab Assistant', title: 'Lab Assistant', icon: RefreshCw, desc: 'Daily checkout & QR scans' },
    { id: 'Store Keeper', title: 'Store Keeper', icon: Box, desc: 'Stock entries & purchase logs' },
    { id: 'Department Head', title: 'Department Head', icon: Layers, desc: 'Departmental approval & budgets' },
    { id: 'Student', title: 'Student', icon: Sparkles, desc: 'Personal asset checkout history' },
  ];

  // Quick fill credential helper for reviewer convenience
  const quickFillRole = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'Administrator') {
      setUsername('admin.ait');
      setPassword('admin@123');
    } else if (selectedRole === 'Faculty') {
      setUsername('dr.sundaram');
      setPassword('faculty@123');
    } else if (selectedRole === 'Lab Assistant') {
      setUsername('lab.assistant');
      setPassword('labassistant@123');
    } else if (selectedRole === 'Store Keeper') {
      setUsername('storekeeper');
      setPassword('store@123');
    } else if (selectedRole === 'Department Head') {
      setUsername('hod.cse');
      setPassword('hod@123');
    } else {
      setUsername('student.2026');
      setPassword('student@123');
    }
    setErrorMsg('');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Please enter both your college username and password.');
      return;
    }

    setIsLoading(true);

    // Simulate JWT Authentication Delay & Encryption Verification
    setTimeout(() => {
      setIsLoading(false);
      
      // Generate simulated JWT Token & User Context
      const mockUser = {
        name: username === 'admin.ait' ? 'Administrator (AIT Central)' : username,
        username: username,
        role: role,
        department: role === 'Department Head' || role === 'Faculty' ? 'Computer Science (CSE)' : 'Central Admin',
        token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(username)}.${Date.now()}`
      };

      setSuccessMsg(`Authentication Successful! Redirecting to ${role} Portal...`);
      
      setTimeout(() => {
        onLoginSuccess(mockUser);
      }, 1000);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen w-full flex bg-slate-950 overflow-hidden font-sans">
      
      {/* Blurred Dashboard Background Preview Option */}
      {showBlurredPreview && (
        <div className="absolute inset-0 z-0 opacity-40 blur-md pointer-events-none scale-105 transition-all">
          <div className="p-8 bg-slate-900 min-h-screen text-white">
            <div className="h-16 bg-slate-800 rounded-xl mb-6 flex items-center px-6 justify-between border border-slate-700">
              <span className="font-bold">CampusStock Live Dashboard Preview</span>
              <span className="text-xs text-cyan-400">Blurred Background State</span>
            </div>
            <div className="grid grid-cols-4 gap-6 mb-6">
              <div className="h-28 bg-slate-800 rounded-xl border border-slate-700 p-4" />
              <div className="h-28 bg-slate-800 rounded-xl border border-slate-700 p-4" />
              <div className="h-28 bg-slate-800 rounded-xl border border-slate-700 p-4" />
              <div className="h-28 bg-slate-800 rounded-xl border border-slate-700 p-4" />
            </div>
            <div className="h-80 bg-slate-800 rounded-xl border border-slate-700 p-4" />
          </div>
        </div>
      )}

      {/* Split-Screen Container */}
      <div className="relative z-10 w-full flex flex-col lg:flex-row">
        
        {/* LEFT SIDE: Campus Visual & Brand Experience */}
        <div className="hidden lg:flex lg:w-1/2 relative bg-slate-950 p-12 flex-col justify-between overflow-hidden">
          
          {/* Background Campus Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-40 transform scale-105"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1600')` 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-950/95 via-slate-950/90 to-navy-950/95" />

          {/* Top Header */}
          <div className="relative z-10 flex items-center justify-between">
            <button onClick={onNavigateToLanding} className="focus:outline-none">
              <AitLogo darkText={true} />
            </button>

            <button
              onClick={() => setShowBlurredPreview(!showBlurredPreview)}
              className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg border border-white/20 transition-all flex items-center gap-1.5"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-cyan-300" />
              <span>{showBlurredPreview ? 'Hide Background Preview' : 'Preview Dashboard'}</span>
            </button>
          </div>

          {/* Center Content */}
          <div className="relative z-10 space-y-6 max-w-lg my-auto py-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-orange-400 text-xs font-semibold border border-white/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Secure Academic SSO Portal</span>
            </div>

            <h1 className="text-4xl font-display font-extrabold text-white leading-tight">
              Welcome to <br />
              <span className="text-gradient">CampusStock Portal</span>
            </h1>

            <p className="text-slate-300 text-sm leading-relaxed">
              Log in to manage laboratory instruments, check out project components, verify stock balances, or approve departmental inventory allocations for Adithya Institute of Technology.
            </p>

            {/* Live Feature Highlights */}
            <div className="space-y-3 pt-2 text-xs text-slate-200">
              <div className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>JWT Encrypted Role-Based Security Protocol</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Instant QR Optical Scanner Access</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <span>100% Real-Time NAAC & AICTE Compliance Logs</span>
              </div>
            </div>

            {/* Live Ticker Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 text-center">
              <div className="bg-slate-900/60 p-2.5 rounded-lg border border-white/10">
                <div className="text-lg font-bold text-white">5,000+</div>
                <div className="text-[10px] text-slate-400">Managed Assets</div>
              </div>
              <div className="bg-slate-900/60 p-2.5 rounded-lg border border-white/10">
                <div className="text-lg font-bold text-cyan-300">25+</div>
                <div className="text-[10px] text-slate-400">Departments</div>
              </div>
              <div className="bg-slate-900/60 p-2.5 rounded-lg border border-white/10">
                <div className="text-lg font-bold text-emerald-400">99.9%</div>
                <div className="text-[10px] text-slate-400">System Uptime</div>
              </div>
            </div>
          </div>

          {/* Left Footer */}
          <div className="relative z-10 text-xs text-slate-400 flex items-center justify-between pt-6 border-t border-white/10">
            <span>© Adithya Institute of Technology</span>
            <button onClick={onNavigateToLanding} className="hover:text-white underline">
              Return to Landing Page
            </button>
          </div>

        </div>

        {/* RIGHT SIDE: White Glassmorphism Login Card Container */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 lg:p-12 bg-slate-900/50 backdrop-blur-md">
          
          <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200/80 animate-slideUp relative z-20">
            
            {/* Logo & Header */}
            <div className="text-center space-y-3 mb-8">
              <div className="flex justify-center mb-2">
                <AitLogo showSubtext={false} />
              </div>
              <h2 className="text-2xl font-bold font-display text-slate-900 tracking-tight">
                Sign In to CampusStock
              </h2>
              <p className="text-xs text-slate-500">
                Enter your official AIT credentials to access your portal.
              </p>
            </div>

            {/* Quick Demo Credentials Autofill Selector */}
            <div className="mb-6 p-3 bg-brand-50/70 border border-brand-200/80 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold text-brand-900">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                  Quick Demo Autofill (Select Role):
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Administrator', 'Faculty', 'Lab Assistant', 'Store Keeper', 'Student'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => quickFillRole(r)}
                    className={`px-2 py-1 rounded text-[10px] font-semibold transition-all ${
                      role === r 
                        ? 'bg-brand-600 text-white shadow-xs' 
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-brand-100'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Notifications Alert */}
            {errorMsg && (
              <div className="mb-6 p-3.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-semibold flex items-start gap-2 animate-fadeIn">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="mb-6 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-semibold flex items-start gap-2 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              
              {/* Role Selection Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Select User Role
                </label>
                <div className="relative">
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-xl p-3 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all appearance-none cursor-pointer"
                  >
                    {roles.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.title} — ({r.desc})
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3.5 top-3.5 pointer-events-none text-slate-400 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Username Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Username / Roll No. / Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="e.g. admin.ait or dr.sundaram"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                  <span className="font-medium">Remember login</span>
                </label>

                <a href="#forgot" className="font-semibold text-brand-600 hover:text-brand-700 hover:underline">
                  Forgot Password?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-700 via-brand-600 to-cyan-600 hover:from-brand-600 hover:to-cyan-500 text-white py-3.5 rounded-xl font-bold text-sm shadow-xl shadow-brand-600/30 transition-all transform hover:-translate-y-0.5 disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Sign in with College Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>

            {/* Back to landing page mobile link */}
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <button
                onClick={onNavigateToLanding}
                className="text-xs font-semibold text-slate-500 hover:text-brand-600 transition-colors"
              >
                ← Back to CampusStock Landing Page
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
