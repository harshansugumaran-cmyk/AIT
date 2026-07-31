import React, { useEffect, useRef } from 'react';
import HeroIllustration from './HeroIllustration';
import { ArrowRight, ShieldCheck, Sparkles, QrCode, PlayCircle, Award, CheckCircle } from 'lucide-react';

export default function Hero({ onGetStarted, onLearnMore }) {
  const canvasRef = useRef(null);

  // Animated Particle Background Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Generate particles
    const particleCount = Math.min(Math.floor(width / 25), 65);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 1,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(147, 197, 253, ${0.15 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(249, 115, 22, ${p.alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-950">
      {/* Background Campus Visual with Blue & Navy Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-30 transform scale-105 transition-transform duration-10000"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1920')` 
        }}
      />

      {/* Royal Blue & Deep Navy Gradient Overlays */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-950/95 via-brand-950/90 to-navy-950/95 backdrop-blur-[2px]" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-600/20 via-transparent to-transparent" />

      {/* Animated Canvas Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Accreditation Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white backdrop-blur-md text-xs font-semibold shadow-lg">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              <span className="text-orange-400 font-bold">Adithya Institute of Technology</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-200">NAAC A+ Autonomous Institution</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.15]">
              Smart College <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-orange-400 bg-clip-text text-transparent">
                Inventory Management
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl font-medium text-slate-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Manage every college asset with intelligence, speed, and security.
            </p>

            {/* Paragraph describing benefits */}
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              CampusStock unifies laboratory instruments, IT computers, library holdings, sports equipment, and departmental supplies into an automated, QR-enabled digital catalog designed for faculty, store keepers, and administrators.
            </p>

            {/* Key Value Bullets */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-1 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Instant QR Asset Tracking</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
                <span>Role-Based Permissions</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                <CheckCircle className="w-4 h-4 text-orange-400" />
                <span>Automated Low-Stock Alerts</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onGetStarted}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 via-brand-500 to-cyan-500 hover:from-brand-500 hover:to-cyan-400 text-white px-8 py-4 rounded-xl font-bold text-base shadow-xl shadow-brand-900/50 hover:shadow-glow transition-all transform hover:-translate-y-1 group"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onLearnMore}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-7 py-4 rounded-xl font-semibold text-base backdrop-blur-md transition-all hover:border-white/40"
              >
                <PlayCircle className="w-5 h-5 text-cyan-300" />
                <span>Learn More</span>
              </button>
            </div>

            {/* Trust Footer line */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-center lg:justify-start gap-6 text-slate-400 text-xs">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <span>Real-Time Audit Logs</span>
              </div>
            </div>

          </div>

          {/* Right Hero Interactive Illustration */}
          <div className="lg:col-span-5 w-full">
            <HeroIllustration onExploreDashboard={onGetStarted} />
          </div>

        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent z-20 pointer-events-none" />
    </section>
  );
}
