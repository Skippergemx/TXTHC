import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, Leaf, ShieldCheck, Menu, X, ArrowRight, 
  Heart, Users, MapPin, Zap, Moon, Sun, BookOpen, 
  Play, Trophy, Newspaper, Percent, Music
} from 'lucide-react';

// --- CONFIGURATION ---
const APP_NAME = "TXTHC";
const APP_SUBTITLE = "Texas THC Helping Community";

const App = () => {
  const [activeTab, setActiveTab] = useState('shop');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- NAVIGATION COMPONENT ---
  const Nav = () => (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0d0f0d]/95 backdrop-blur-md py-3 shadow-2xl border-b border-emerald-900/30' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('shop')}>
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <Leaf className="text-white" size={20} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tight uppercase italic">{APP_NAME}</span>
            <span className="text-[9px] text-emerald-500 font-bold uppercase tracking-[0.2em]">Portal</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 font-bold text-[10px] tracking-[0.2em] uppercase">
          {[
            { id: 'shop', label: 'Curated Shop', icon: <ShoppingBag size={14}/> },
            { id: 'deals', label: 'Weekly Steals', icon: <Percent size={14}/> },
            { id: 'learn', label: 'Education', icon: <BookOpen size={14}/> },
            { id: 'fun', label: 'The Lounge', icon: <Music size={14}/> }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 transition-colors ${activeTab === item.id ? 'text-emerald-400' : 'text-emerald-100/50 hover:text-emerald-200'}`}
            >
              {item.icon} {item.label}
            </button>
          ))}
          <button className="bg-emerald-600 text-white px-5 py-2 rounded-full hover:bg-emerald-500 transition-all font-black">
            JOIN US
          </button>
        </div>

        <button className="md:hidden text-emerald-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );

  // --- PAGE CONTENT ROUTER ---
  const renderContent = () => {
    switch (activeTab) {
      case 'deals': return <DealsPage />;
      case 'learn': return <EducationPage />;
      case 'fun': return <FunPage />;
      default: return <ShopPage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0f0d] text-emerald-50 font-sans selection:bg-emerald-500 selection:text-white">
      <Nav />
      {renderContent()}
      
      {/* Universal Footer */}
      <footer className="py-20 px-6 bg-[#050605] border-t border-emerald-900/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <Leaf className="text-emerald-500" size={32} />
              <span className="font-black text-3xl tracking-tighter uppercase italic">{APP_NAME}</span>
            </div>
            <p className="text-[10px] text-emerald-100/30 font-bold uppercase tracking-[0.2em]">{APP_SUBTITLE}</p>
          </div>
          <p className="text-[9px] text-emerald-100/20 uppercase tracking-widest max-w-sm">
            TXTHC is a curated community portal and commerce destination. We only recommend lab-verified, Texas-compliant medicinal goods.
          </p>
        </div>
      </footer>
    </div>
  );
};

// --- SUB-PAGES ---

const ShopPage = ({ setActiveTab }) => (
  <>
    <section className="relative pt-40 pb-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
            <MapPin size={12} /> The One-Stop TX Medicinal Portal
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter uppercase italic">
            KNOWLEDGE <br /> <span className="text-emerald-500">& RELIEF.</span>
          </h1>
          <p className="text-lg text-emerald-100/60 mb-10 max-w-lg leading-relaxed font-medium">
            We don't just sell; we curate. Discover the best deals, science-backed education, and a community that actually helps.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-xs tracking-[0.2em] px-10 py-5 rounded-xl flex items-center gap-3 shadow-2xl transition-all">
              Top Recommendations <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => setActiveTab('deals')}
              className="border border-emerald-900/50 hover:border-emerald-500 bg-emerald-950/20 px-8 py-5 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all"
            >
              See Weekly Steals
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="w-full aspect-video rounded-[3rem] overflow-hidden border border-emerald-900/50 group bg-emerald-950/20">
            <img 
              src="https://images.unsplash.com/photo-1590156221122-c748e78f2a7a?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3000ms]"
              alt="Community Focus"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f0d] via-transparent to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  </>
);

const DealsPage = () => {
  const deals = [
    { title: "2-for-1 Hill Country Gummies", brand: "LoneStar Botanicals", expiry: "Ends in 2 days", discount: "50% OFF" },
    { title: "Bulk Relief Tincture Bundle", brand: "Texas Relief Co.", expiry: "Ends in 5 days", discount: "SAVE $40" },
    { title: "First-Time Patient Box", brand: "TXTHC Selection", expiry: "Weekly Deal", discount: "30% OFF" },
  ];

  return (
    <section className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <Percent className="text-emerald-400" size={48} />
          <div>
            <h2 className="text-5xl font-black uppercase italic tracking-tighter">Weekly Steals</h2>
            <p className="text-emerald-100/40 text-sm font-bold tracking-widest uppercase">The cheapest top-tier medicinal goods in Texas</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {deals.map((deal, idx) => (
            <div key={idx} className="bg-[#121612] border border-emerald-900/30 rounded-3xl p-8 hover:border-emerald-500/50 transition-all group">
              <div className="bg-emerald-500 text-black font-black text-[10px] px-3 py-1 rounded-full w-fit mb-6">
                {deal.discount}
              </div>
              <h3 className="text-2xl font-bold mb-2">{deal.title}</h3>
              <p className="text-emerald-100/40 text-sm mb-8 font-medium">Verified Vendor: <span className="text-emerald-400">{deal.brand}</span></p>
              <div className="flex justify-between items-center pt-6 border-t border-emerald-900/30">
                <span className="text-[10px] font-bold text-red-400 uppercase tracking-widest">{deal.expiry}</span>
                <button className="text-white group-hover:text-emerald-400 transition-colors">
                  <ArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EducationPage = () => (
  <section className="pt-32 pb-24 px-6 min-h-screen">
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <BookOpen className="text-emerald-400" size={48} />
        <div>
          <h2 className="text-5xl font-black uppercase italic tracking-tighter">Medicine Lab</h2>
          <p className="text-emerald-100/40 text-sm font-bold tracking-widest uppercase">Science-backed news & guidance</p>
        </div>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="bg-emerald-900/10 border border-emerald-900/30 rounded-[3rem] p-10 overflow-hidden relative group">
           <Newspaper className="absolute -top-10 -right-10 text-emerald-500/5 w-64 h-64" />
           <span className="text-emerald-500 font-black text-xs tracking-widest uppercase mb-4 block">Latest Research</span>
           <h3 className="text-3xl font-bold mb-6">Understanding THC for Chronic Nerve Pain in Seniors</h3>
           <p className="text-emerald-100/50 mb-8 leading-relaxed">Recent studies from Texas medical research groups show a 40% reduction in inflammatory markers with consistent micro-dosing...</p>
           <button className="font-black text-xs uppercase tracking-widest flex items-center gap-2 text-emerald-400">Read Research <ArrowRight size={14} /></button>
        </div>
        <div className="grid gap-6">
          <div className="bg-[#121612] border border-emerald-900/30 rounded-3xl p-6 flex gap-6 items-center">
            <div className="w-20 h-20 bg-emerald-900/50 rounded-2xl flex items-center justify-center shrink-0">
              <Play className="fill-emerald-400 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-bold mb-1 uppercase tracking-tight">How to read a COA Lab Report</h4>
              <p className="text-xs text-emerald-100/30">Video Tutorial • 4 mins</p>
            </div>
          </div>
          <div className="bg-[#121612] border border-emerald-900/30 rounded-3xl p-6 flex gap-6 items-center">
             <div className="w-20 h-20 bg-emerald-900/50 rounded-2xl flex items-center justify-center shrink-0">
              <Zap className="text-emerald-400" />
            </div>
            <div>
              <h4 className="font-bold mb-1 uppercase tracking-tight">Texas THC Legal Guidelines 2024</h4>
              <p className="text-xs text-emerald-100/30">Community Guide • PDF</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FunPage = () => {
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [pos, setPos] = useState(50);
  const [items, setItems] = useState([]);
  
  // Simple Game Logic
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setItems(prev => [...prev, { id: Date.now(), x: Math.random() * 90, y: 0 }]);
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    const moveInterval = setInterval(() => {
      setItems(prev => prev.map(item => ({ ...item, y: item.y + 2 })).filter(item => item.y < 100));
    }, 50);
    return () => clearInterval(moveInterval);
  }, [isPlaying]);

  const catchItem = (id) => {
    setScore(s => s + 10);
    setItems(prev => prev.filter(i => i.id !== id));
  };

  return (
    <section className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
             <Trophy className="text-emerald-400" size={48} />
             <h2 className="text-5xl font-black uppercase italic tracking-tighter">The Lounge</h2>
          </div>
          <p className="text-emerald-100/40 text-sm font-bold tracking-widest uppercase mb-8">Kick back and harvest some community vibes</p>
          
          <div className="bg-[#121612] border-4 border-emerald-900/50 rounded-[2.5rem] w-full max-w-2xl h-[400px] relative overflow-hidden shadow-2xl">
            {!isPlaying ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-10">
                 <h3 className="text-3xl font-black mb-4 uppercase italic">Gummy Harvest</h3>
                 <p className="text-sm text-emerald-100/50 mb-8 max-w-xs text-center font-medium">Catch the falling gummies to earn TXTHC community points!</p>
                 <button 
                  onClick={() => {setIsPlaying(true); setScore(0);}}
                  className="bg-emerald-500 text-black font-black px-10 py-4 rounded-full uppercase tracking-widest hover:scale-105 transition-transform"
                 >
                   Start Game
                 </button>
              </div>
            ) : (
              <div className="relative w-full h-full p-4">
                <div className="absolute top-4 left-6 font-black text-2xl italic">SCORE: {score}</div>
                <button 
                  onClick={() => setIsPlaying(false)}
                  className="absolute top-4 right-6 text-[10px] font-black uppercase tracking-widest text-red-500 underline"
                >
                  Quit
                </button>
                
                {items.map(item => (
                  <div 
                    key={item.id}
                    onClick={() => catchItem(item.id)}
                    className="absolute cursor-pointer animate-bounce"
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  >
                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.5)]">
                      <Leaf size={16} className="text-black" />
                    </div>
                  </div>
                ))}

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-[10px] font-bold text-emerald-100/20 uppercase tracking-[0.3em]">
                  Tap to Harvest
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default App;
