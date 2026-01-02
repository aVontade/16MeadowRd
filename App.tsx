
import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Layout } from './components/Layout.tsx';
import { Scene3D } from './components/Model3D.tsx';
import { DesignAssistant } from './components/DesignAssistant.tsx';

// Error Boundary to catch crashes and prevent "Blue Screen of Death"
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-8">
          <div className="max-w-md border border-red-500 bg-red-900/20 p-6 rounded-lg">
            <h2 className="text-xl font-bold text-red-400 mb-2">Something went wrong.</h2>
            <p className="text-sm text-slate-300 mb-4">The application encountered an error while rendering.</p>
            <pre className="bg-black/50 p-4 rounded text-xs text-red-200 overflow-auto max-h-40">
              {this.state.error?.toString()}
            </pre>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-500 rounded text-sm font-bold"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const FeatureCard: React.FC<{ title: string; desc: string; icon: string }> = ({ title, desc, icon }) => (
  <div className="p-6 rounded-2xl glass hover-lift group relative overflow-hidden hover:neon-border transition-all duration-300">
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
    <div className="text-4xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 animate-float">{icon}</div>
    <h3 className="text-lg font-bold mb-2 text-white">{title}</h3>
    <p className="text-white/70 text-sm leading-relaxed">{desc}</p>
  </div>
);

const AppContent: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section with Full Screen 3D */}
      <section id="overview" className="relative h-screen w-full overflow-hidden animate-gradient" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)', backgroundSize: '200% 200%' }}>
        {/* Geometric Pattern Overlay */}
        <div className="absolute inset-0 pattern-dots opacity-30"></div>
        
        {/* The 3D Scene is now the background */}
        <div className="absolute inset-0 z-0">
          <Scene3D />
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-purple-900/20 to-purple-900/40 pointer-events-none"></div>
        
        <div className="relative z-20 h-full flex flex-col justify-center px-6 max-w-7xl mx-auto pointer-events-none">
          <div className="max-w-2xl mt-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white text-xs font-bold mb-8 pointer-events-auto animate-pulse-glow">
              <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse"></span> 
              CONSTRUCTION APPROVED
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-[0.9] neon-text">
              FUTURE <br/>
              <span className="text-gradient-energetic">REALIZED.</span>
            </h1>
            <p className="text-white text-lg md:text-xl max-w-lg mb-10 font-light glass-dark rounded-2xl p-6">
              16 Meadow Road, Wetton. <br/>
              A digital architectural twin of your future home.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pointer-events-auto">
              <a href="#plans" className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 uppercase tracking-wider text-sm rounded-full animate-pulse-glow">
                View Specs
              </a>
              <a href="#ai-design" className="px-8 py-4 glass text-white font-bold hover:glass-dark hover:scale-105 transition-all duration-300 uppercase tracking-wider text-sm flex items-center justify-center gap-2 rounded-full">
                <span>✨</span> AI Designer
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications Bar - Symmetrical & Vibrant */}
      <section id="plans" className="glass-dark border-y border-white/10 relative z-20 pattern-grid">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
           <div className="p-8 text-center group hover:glass transition-all duration-300 cursor-default hover-lift">
              <h3 className="text-5xl font-black text-gradient-energetic mb-2 group-hover:scale-110 transition-transform">76.6<span className="text-lg text-white/50 ml-1">m²</span></h3>
              <p className="text-xs uppercase tracking-widest text-white/70 font-bold">New Extension</p>
           </div>
           <div className="p-8 text-center group hover:glass transition-all duration-300 cursor-default hover-lift">
              <h3 className="text-5xl font-black text-gradient-energetic mb-2 group-hover:scale-110 transition-transform">518<span className="text-lg text-white/50 ml-1">m²</span></h3>
              <p className="text-xs uppercase tracking-widest text-white/70 font-bold">Total Erf</p>
           </div>
           <div className="p-8 text-center group hover:glass transition-all duration-300 cursor-default hover-lift">
              <h3 className="text-5xl font-black text-gradient-energetic mb-2 group-hover:scale-110 transition-transform">20<span className="text-lg text-white/50 ml-1">°</span></h3>
              <p className="text-xs uppercase tracking-widest text-white/70 font-bold">Roof Pitch</p>
           </div>
           <div className="p-8 text-center group hover:glass transition-all duration-300 cursor-default hover-lift">
              <h3 className="text-5xl font-black text-gradient-energetic mb-2 group-hover:scale-110 transition-transform">100<span className="text-lg text-white/50 ml-1">%</span></h3>
              <p className="text-xs uppercase tracking-widest text-white/70 font-bold">Council Approved</p>
           </div>
        </div>
      </section>

      {/* Details Grid - Symmetrical & Vibrant */}
      <section className="py-24 px-4 relative overflow-hidden animate-gradient" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)', backgroundSize: '200% 200%' }}>
        <div className="absolute inset-0 pattern-grid opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-block glass px-6 py-2 rounded-full mb-4">
              <p className="text-white/70 text-xs font-mono tracking-wider">REF: MDL-16-WETTON-2024</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 neon-text">Architectural Features</h2>
            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon="🏛️" 
              title="New Entrance Hall" 
              desc="A 36.4sqm striking reception volume connecting the existing dwelling to the new extensions." 
            />
            <FeatureCard 
              icon="🛏️" 
              title="Master Extension" 
              desc="First-floor addition (9.9sqm) featuring en-suite facilities and enhanced privacy." 
            />
            <FeatureCard 
              icon="🚗" 
              title="Automated Garage" 
              desc="25sqm side-attached vehicle housing with direct secure access to the main residence." 
            />
            <FeatureCard 
              icon="🏗️" 
              title="Structural Specs" 
              desc="Chrome-deck roofing on treated trusses, aluminum Rutherford windows, and screed finishes." 
            />
          </div>
        </div>
      </section>

      {/* AI Design Studio Section */}
      <section id="ai-design" className="py-24 px-4 glass-dark border-t border-white/10 relative overflow-hidden pattern-dots">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-pink-500/10 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-cyan-500/10 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block glass px-6 py-2 rounded-full mb-6 animate-pulse-glow">
              <span className="text-gradient-sunset font-bold text-sm tracking-widest uppercase">✨ Powered by Gemini 2.5 Flash</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 neon-text">Interior Intelligence.</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Don't just imagine the space. Visualize it. Use our AI agent to style the new master bedroom or entrance hall in seconds.
            </p>
          </div>
          <DesignAssistant />
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-dark py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
           <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-500 text-white font-black flex items-center justify-center text-2xl mb-6 rounded-xl animate-pulse-glow">M</div>
           <p className="text-white/70 text-sm mb-8 max-w-md">
             16 Meadow Road, Wetton. Marketed by Premium Cape Town Real Estate. 
             3D Visualization engine v2.4.
           </p>
           <div className="text-xs text-white/50 font-mono uppercase tracking-widest">
             © 2024 All Rights Reserved
           </div>
        </div>
      </footer>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
};

export default App;
