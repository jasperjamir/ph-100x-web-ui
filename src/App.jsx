import React from 'react';
import { ArrowRight, Brain, Target, Activity, Zap, Shield, TrendingUp, Compass, ExternalLink, Check } from 'lucide-react';

const App = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 font-sans selection:bg-[#2060F0]/30 selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .glass-nav {
          background: rgba(5, 5, 5, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .text-gradient {
          background: linear-gradient(135deg, #FFFFFF 0%, #A0A0A0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .bg-grid {
          background-size: 50px 50px;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          mask-image: linear-gradient(to bottom, black 40%, transparent 100%);
        }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }

        .mask-image-gradient {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-nav transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-white font-extrabold text-2xl tracking-tight flex items-center gap-1">
            PH<span className="text-[#2060F0]">100</span>
          </div>
          <button className="bg-white text-black hover:bg-slate-200 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors flex items-center gap-2">
            Apply Now
            <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-40 pb-20 lg:pt-52 lg:pb-32 px-6 overflow-hidden flex flex-col items-center text-center">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 bg-grid z-0 pointer-events-none"></div>
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-[#2060F0]/20 blur-[120px] rounded-full pointer-events-none z-0"></div>

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-medium text-slate-300 mb-8 border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#2060F0] animate-pulse"></span>
            The Philippines’ Top 100 Talent
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight leading-[1.1] mb-8">
            Ranked. Rated. <br className="hidden md:block"/>
            <span className="text-gradient">Proven in performance.</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
            PH100 identifies and ranks Filipino talent based not on pedigree—but on how they actually think, learn, and solve problems at scale.
          </p>

          {/* Key Stats Bar */}
          <div className="glass-card rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 w-full max-w-4xl shadow-2xl shadow-black/50">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-3xl font-bold text-white mb-1">3–6 <span className="text-lg text-slate-400 font-normal">mo</span></span>
              <span className="text-sm text-slate-500 font-medium">Evaluation Period</span>
            </div>
            <div className="hidden md:block w-px h-12 bg-white/10"></div>
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-3xl font-bold text-white mb-1">10%</span>
              <span className="text-sm text-slate-500 font-medium">Of Traditional Cost</span>
            </div>
            <div className="hidden md:block w-px h-12 bg-white/10"></div>
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-3xl font-bold text-[#2060F0] mb-1">10×</span>
              <span className="text-sm text-slate-500 font-medium">Fit, Retention & Growth</span>
            </div>
          </div>
        </div>
      </section>

      {/* CORE PILLARS BENTO GRID */}
      <section className="py-24 px-6 relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[#2060F0] font-semibold tracking-wider text-sm uppercase mb-3">We Measure What Matters</h2>
          <p className="text-3xl md:text-4xl font-bold text-white">How the Top 100 are defined.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-8 rounded-3xl md:col-span-2 group hover:bg-white/[0.05] transition-colors">
            <div className="bg-[#2060F0]/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-[#2060F0]">
              <Brain size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Strategic & Critical Thinking</h3>
            <p className="text-slate-400 leading-relaxed">Deep analysis and clarity in complex, ambiguous scenarios. We test how talent navigates the fog of war without a manual.</p>
          </div>
          
          <div className="glass-card p-8 rounded-3xl group hover:bg-white/[0.05] transition-colors">
            <div className="bg-[#2060F0]/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-[#2060F0]">
              <Target size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Opportunity Framing</h3>
            <p className="text-slate-400 leading-relaxed">Identifying the right problems before attempting to solve them.</p>
          </div>

          <div className="glass-card p-8 rounded-3xl group hover:bg-white/[0.05] transition-colors">
            <div className="bg-[#2060F0]/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-[#2060F0]">
              <Activity size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Market-Driven Solving</h3>
            <p className="text-slate-400 leading-relaxed">Building solutions that scale and resonate with real markets.</p>
          </div>

          <div className="glass-card p-8 rounded-3xl md:col-span-2 group hover:bg-white/[0.05] transition-colors">
            <div className="bg-[#2060F0]/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-[#2060F0]">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Learning Agility & Velocity</h3>
            <p className="text-slate-400 leading-relaxed">Rapid adaptation, habit-formation, and high-velocity execution when facing the unknown. Information is a commodity; execution speed is the differentiator.</p>
          </div>
        </div>
      </section>

      {/* THE PROBLEM (WHY) */}
      <section className="py-24 px-6 border-y border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Because resumes don't <br/><span className="text-[#2060F0]">predict performance.</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Schools, courses, and grades tell only part of the story. What employers truly need to know is hidden beneath the surface of a CV.
            </p>
            
            <div className="space-y-4">
              {[
                "Can this person think under ambiguity?",
                "Can they learn fast and apply faster?",
                "Can they solve real problems that matter?"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-300">
                  <Check className="text-[#2060F0]" size={20} />
                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#2060F0]/20 to-purple-500/20 blur-2xl opacity-50 rounded-full"></div>
            <div className="relative glass-card p-10 rounded-3xl text-center">
              <Shield className="text-[#2060F0] mx-auto mb-6" size={48} />
              <p className="text-xl font-medium text-white leading-relaxed">
                "PH100 exists to surface signal over noise—so top employers hire with confidence, speed, and precision, while top talent is recognized purely on merit and fit."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE SOLUTION (HOW) */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Evaluated like <span className="text-[#2060F0]">founders.</span>
            </h2>
            <p className="text-lg text-slate-400">
              We use a venture-grade evaluation framework, inspired by how leading investors deploy millions of dollars into founders solving the world’s hardest problems.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Side: Partners */}
            <div className="lg:col-span-4 space-y-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-2">Informed by top ecosystems</p>
              <a href="https://100xvc.io/" target="_blank" rel="noopener noreferrer" className="glass-card p-5 rounded-2xl flex items-center justify-between group hover:bg-white/[0.05] transition-all">
                <span className="font-bold text-white group-hover:text-[#2060F0] transition-colors">100xVC</span>
                <ExternalLink size={18} className="text-slate-500 group-hover:text-[#2060F0] transition-colors" />
              </a>
              <a href="https://www.kayafounders.com/" target="_blank" rel="noopener noreferrer" className="glass-card p-5 rounded-2xl flex items-center justify-between group hover:bg-white/[0.05] transition-all">
                <span className="font-bold text-white group-hover:text-[#2060F0] transition-colors">Kaya Founders</span>
                <ExternalLink size={18} className="text-slate-500 group-hover:text-[#2060F0] transition-colors" />
              </a>
              <a href="https://ignitehouse.vc/" target="_blank" rel="noopener noreferrer" className="glass-card p-5 rounded-2xl flex items-center justify-between group hover:bg-white/[0.05] transition-all">
                <span className="font-bold text-white group-hover:text-[#2060F0] transition-colors">Ignite House VC</span>
                <ExternalLink size={18} className="text-slate-500 group-hover:text-[#2060F0] transition-colors" />
              </a>
            </div>

            {/* Right Side: The Tracking */}
            <div className="lg:col-span-8 glass-card p-8 md:p-12 rounded-3xl">
              <h3 className="text-2xl font-bold text-white mb-8">Real-world tracking across:</h3>
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#2060F0]/10 flex items-center justify-center mb-4 text-[#2060F0] font-bold">1</div>
                  <h4 className="text-lg font-bold text-white mb-2">Decision Quality</h4>
                  <p className="text-sm text-slate-400">Evaluating judgment when variables are unknown, stakes are high, and time is limited.</p>
                </div>
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#2060F0]/10 flex items-center justify-center mb-4 text-[#2060F0] font-bold">2</div>
                  <h4 className="text-lg font-bold text-white mb-2">Strategic Clarity</h4>
                  <p className="text-sm text-slate-400">Connecting the dots across business units, market dynamics, and competitive landscapes.</p>
                </div>
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#2060F0]/10 flex items-center justify-center mb-4 text-[#2060F0] font-bold">3</div>
                  <h4 className="text-lg font-bold text-white mb-2">Execution Speed</h4>
                  <p className="text-sm text-slate-400">Measuring the critical time from initial hypothesis to action to continuous iteration.</p>
                </div>
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#2060F0]/10 flex items-center justify-center mb-4 text-[#2060F0] font-bold">4</div>
                  <h4 className="text-lg font-bold text-white mb-2">Depth of Reasoning</h4>
                  <p className="text-sm text-slate-400">Looking past the rehearsed interview script to truly understand foundational logic.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER SECTION */}
      <section className="py-12 border-y border-white/5 bg-[#0a0a0a] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-6">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Top Employers hiring from the cohort</p>
        </div>
        <div className="flex w-full overflow-hidden mask-image-gradient">
          <div className="flex animate-scroll whitespace-nowrap items-center gap-16 py-4">
            {/* Duplicated for seamless scrolling */}
            {[...Array(2)].map((_, idx) => (
              <React.Fragment key={idx}>
                <span className="text-2xl font-black text-slate-700">ACME CORP</span>
                <span className="text-2xl font-black text-slate-700">TECHNOVA</span>
                <span className="text-2xl font-black text-slate-700">GLOBALHIRE</span>
                <span className="text-2xl font-black text-slate-700">NEXUS</span>
                <span className="text-2xl font-black text-slate-700">APEX VENTURES</span>
                <span className="text-2xl font-black text-slate-700">HORIZON</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIENCE DUAL CARDS (WHAT) */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Employers Card */}
          <div className="bg-gradient-to-br from-[#111] to-[#050505] border border-white/10 p-10 md:p-14 rounded-[2.5rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <TrendingUp size={160} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4 relative z-10">For Employers</h2>
            <p className="text-slate-400 text-lg mb-10 relative z-10">Access a curated, high-trust talent pool—ranked and filtered to your exact hiring parameters.</p>
            
            <ul className="space-y-6 relative z-10">
              <li className="flex items-start gap-4">
                <div className="bg-white/10 p-2 rounded-lg mt-1"><Check size={16} className="text-white" /></div>
                <span className="text-slate-300">Hire beyond school, course, or grades</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-white/10 p-2 rounded-lg mt-1"><Check size={16} className="text-white" /></div>
                <span className="text-slate-300">Recruit based on proven capability and role fit</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-white/10 p-2 rounded-lg mt-1"><Check size={16} className="text-white" /></div>
                <span className="text-slate-300">Discover talent unprecedented in scale and caliber</span>
              </li>
            </ul>
          </div>

          {/* Talent Card */}
          <div className="bg-gradient-to-br from-[#2060F0] to-[#1030A0] p-10 md:p-14 rounded-[2.5rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Compass size={160} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4 relative z-10">For Talent</h2>
            <p className="text-white/80 text-lg mb-10 relative z-10">Earn your place among the Philippines’ Top 100 by demonstrating how you actually think and perform.</p>
            
            <div className="space-y-4 relative z-10">
              <div className="bg-black/20 backdrop-blur-md border border-white/10 p-6 rounded-2xl">
                <p className="text-white font-bold text-lg mb-1">This is not a test.</p>
                <p className="text-white/70 text-sm">We do not care about how well you memorize or rehearse.</p>
              </div>
              <div className="bg-white text-black p-6 rounded-2xl shadow-xl">
                <p className="font-bold text-lg mb-1">This is an expedition.</p>
                <p className="text-slate-600 text-sm">Show us your resilience, strategic depth, and execution speed.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 px-6 relative border-t border-white/5 overflow-hidden flex flex-col items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#2060F0]/10 rounded-full blur-[150px] z-0 pointer-events-none"></div>
        
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-block glass-card px-6 py-2 rounded-full text-[#2060F0] font-bold tracking-widest uppercase mb-8 text-sm">
            Cohort Starts: July 2026
          </div>
          
          <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-10 tracking-tight">
            The Expedition <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2060F0] to-[#6090FF]">Awaits.</span>
          </h2>
          
          <button className="bg-white text-black hover:bg-slate-200 hover:scale-105 transition-all duration-300 font-bold text-lg px-10 py-5 rounded-full inline-flex items-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
            Submit Your Entry Card
            <ArrowRight size={20} />
          </button>
          
          <p className="mt-8 text-slate-500 font-medium tracking-wide">
            Only merit. Only performance.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/5 bg-black text-center">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white font-bold text-xl tracking-tight">
            PH<span className="text-[#2060F0]">100</span>
          </div>
          <p className="text-slate-600 text-sm">
            © 2026 PH100 Expedition. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;