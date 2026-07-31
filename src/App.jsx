import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Stats from './components/Stats';
import Departments from './components/Departments';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';

export default function App() {
  const [activeView, setActiveView] = useState('landing'); // 'landing' | 'login' | 'dashboard'
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('ALL');

  const handleLoginSuccess = (userObj) => {
    setLoggedInUser(userObj);
    setActiveView('dashboard');
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setActiveView('landing');
  };

  const handleSelectDepartment = (deptCode) => {
    setSelectedDeptFilter(deptCode);
    if (!loggedInUser) {
      // Auto assign demo user if entering dashboard directly
      setLoggedInUser({
        name: 'Guest Reviewer (AIT Faculty)',
        username: 'guest.reviewer',
        role: 'Faculty',
        department: deptCode
      });
    }
    setActiveView('dashboard');
  };

  // If in Dashboard view
  if (activeView === 'dashboard') {
    return (
      <Dashboard 
        user={loggedInUser} 
        onLogout={handleLogout} 
        initialDeptFilter={selectedDeptFilter}
      />
    );
  }

  // If in Login view
  if (activeView === 'login') {
    return (
      <LoginPage 
        onLoginSuccess={handleLoginSuccess}
        onNavigateToLanding={() => setActiveView('landing')}
      />
    );
  }

  // Default: Full SaaS Landing Page
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-brand-500 selection:text-white">
      <Navbar 
        onNavigate={(view) => setActiveView(view)} 
        activePage={activeView}
        loggedInUser={loggedInUser}
      />

      <Hero 
        onGetStarted={() => setActiveView('login')}
        onLearnMore={() => {
          const el = document.getElementById('features');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <Features 
        onLaunchPortal={() => setActiveView('login')} 
      />

      <Stats />

      <Departments 
        onSelectDepartment={handleSelectDepartment} 
      />

      <WhyUs />

      <Testimonials />

      <Footer 
        onNavigate={(view) => setActiveView(view)} 
      />
    </div>
  );
}
