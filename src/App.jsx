import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';

function App() {
  const [loading, setLoading] = useState(true);

  // Failsafe: Ensure loading state is turned off even if animation callback fails
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500); // 2.5s delay + 0.8s duration in Preloader
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Splash Screen */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {/* Main Content */}
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        <Navbar />
        <main>
          <Hero />
          <BentoGrid />
        </main>
      </div>
    </div>
  );
}

export default App;
