import React, { useState, useEffect, useRef } from 'react';
import {
  Sun, Moon,
  ShoppingBag, Leaf, ShieldCheck, Menu, X, ArrowRight,
  MapPin, Zap, BookOpen, Play, Trophy, Newspaper,
  Percent, Music, Search, Volume2, VolumeX, PlayCircle,
  PauseCircle, ArrowDownUp, Star, Filter, Heart,
  Users, SkipForward, FlaskConical
} from 'lucide-react';

// --- CONFIGURATION ---
const APP_NAME = "TXTHC";
const APP_SUBTITLE = "Texas THC Helping Community";
const KAM_SCRIPT_ID = "KA-7Y2H09WTSN";

const handleImageError = (e) => {
  e.target.src = 'https://images.unsplash.com/photo-1601625463688-6db199cb1b0e?auto=format&fit=crop&q=80&w=400';
};

const App = () => {
  const [activeTab, setActiveTab] = useState('shop');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.backgroundColor = '#050605';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.backgroundColor = '#ecfdf5'; // emerald-50
    }
  }, [isDarkMode]);


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    // Inject Katalys KAM Script
    const scriptId = 'katalys-kam-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = `https://cdn.katalys.com/kam.js?id=${KAM_SCRIPT_ID}`;
      script.async = true;
      document.head.appendChild(script);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const JoinModal = () => {
    if (!isJoinModalOpen) return null;
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-emerald-50 dark:bg-[#050605]/80 backdrop-blur-sm p-4">
        <div className="bg-white dark:bg-[#0d0f0d] border border-emerald-300/50 dark:border-emerald-900/50 rounded-3xl p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-300">
          <button
            onClick={() => setIsJoinModalOpen(false)}
            className="absolute top-4 right-4 text-emerald-900/40 dark:text-emerald-100/40 hover:text-emerald-600 dark:text-emerald-400 transition-colors"
          >
            <X />
          </button>
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-emerald-200/40 dark:bg-emerald-900/40 rounded-2xl flex items-center justify-center border border-emerald-500/20">
              <Leaf className="text-emerald-600 dark:text-emerald-400" size={32} />
            </div>
          </div>
          <h3 className="text-2xl font-black text-center mb-2 uppercase italic tracking-tight">Join the Community</h3>
          <p className="text-emerald-900/50 dark:text-emerald-100/50 text-center text-sm mb-6 font-medium">
            Sign up for the TXTHC newsletter to get exclusive deals, community updates, and science-backed medicinal guidance.
          </p>
          <form onSubmit={(e) => { e.preventDefault(); setIsJoinModalOpen(false); }} className="space-y-4">
            <input
              type="email"
              placeholder="Enter your email address"
              required
              className="w-full bg-emerald-50 dark:bg-[#050605] border border-emerald-300/30 dark:border-emerald-900/30 rounded-xl px-4 py-3 text-emerald-950 dark:text-emerald-50 focus:outline-none focus:border-emerald-500 transition-colors font-medium"
            />
            <button type="submit" className="w-full bg-emerald-500 text-white dark:text-[#050605] font-black uppercase tracking-widest py-3 rounded-xl hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2">
              Subscribe Now <ArrowRight size={18} />
            </button>
          </form>
          <p className="text-[10px] text-emerald-900/30 dark:text-emerald-100/30 text-center mt-4 tracking-widest uppercase">
            We respect your privacy. No spam.
          </p>
        </div>
      </div>
    );
  };

  const Nav = () => (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white dark:bg-[#0d0f0d]/90 backdrop-blur-xl py-4 shadow-2xl border-b border-emerald-300/30 dark:border-emerald-900/30' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('shop')}>
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)] border border-emerald-400/20">
            <Leaf className="text-white" size={20} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tight uppercase italic text-emerald-950 dark:text-emerald-50">{APP_NAME}</span>
            <span className="text-[9px] text-emerald-500 font-bold uppercase tracking-[0.2em]">Portal</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 font-bold text-[10px] tracking-[0.2em] uppercase">
          {[
            { id: 'shop', label: 'Curated Shop', icon: <ShoppingBag size={14} /> },
            { id: 'deals', label: 'Weekly Steals', icon: <Percent size={14} /> },
            { id: 'learn', label: 'Education', icon: <BookOpen size={14} /> },
            { id: 'fun', label: 'The Lounge', icon: <Music size={14} /> }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 transition-colors duration-300 ${activeTab === item.id ? 'text-emerald-600 dark:text-emerald-400 border-b-2 border-emerald-400 pb-1' : 'text-emerald-900/50 dark:text-emerald-100/50 hover:text-emerald-200 pb-1 border-b-2 border-transparent'}`}
            >
              {item.icon} {item.label}
            </button>
          ))}

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-full"
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="https://t.me/+RUa5qyJHdOtkYjY1"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 text-white px-6 py-2.5 rounded-full hover:bg-emerald-500 hover:scale-105 active:scale-95 transition-all font-black shadow-[0_0_15px_rgba(16,185,129,0.4)] block text-center"
          >
            JOIN US
          </a>
        </div>

        <button className="md:hidden text-emerald-600 dark:text-emerald-400 p-2 bg-emerald-100/30 dark:bg-emerald-950/30 rounded-lg" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-[#0d0f0d]/95 backdrop-blur-xl border-b border-emerald-300/30 dark:border-emerald-900/30 py-4 px-6 flex flex-col gap-4 animate-in slide-in-from-top-4">
          {[
            { id: 'shop', label: 'Curated Shop', icon: <ShoppingBag size={16} /> },
            { id: 'deals', label: 'Weekly Steals', icon: <Percent size={16} /> },
            { id: 'learn', label: 'Education', icon: <BookOpen size={16} /> },
            { id: 'fun', label: 'The Lounge', icon: <Music size={16} /> }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setIsMenuOpen(false); }}
              className={`flex items-center gap-4 text-sm font-bold tracking-[0.1em] uppercase p-3 rounded-xl transition-colors ${activeTab === item.id ? 'bg-emerald-200/30 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'text-emerald-900/50 dark:text-emerald-100/50 hover:bg-emerald-200/10 dark:bg-emerald-900/10'}`}
            >
              {item.icon} {item.label}
            </button>
          ))}

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-full bg-emerald-200 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-400 px-5 py-3 rounded-xl font-black mt-2 tracking-widest uppercase flex justify-center items-center gap-2"
          >
            {isDarkMode ? <><Sun size={18} /> Light Mode</> : <><Moon size={18} /> Dark Mode</>}
          </button>
          <a
            href="https://t.me/+RUa5qyJHdOtkYjY1"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="w-full bg-emerald-600 text-white px-5 py-3 rounded-xl font-black mt-2 tracking-widest uppercase block text-center"
          >
            Join the Community
          </a>
        </div>
      )}
    </nav>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'deals': return <DealsPage />;
      case 'learn': return <EducationPage />;
      case 'fun': return <FunPage />;
      default: return <ShopPage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-emerald-50 dark:bg-[#050605] text-emerald-950 dark:text-emerald-50 font-sans selection:bg-emerald-500 selection:text-white dark:text-[#050605]">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/10 via-[#050605] to-[#050605] pointer-events-none"></div>
      <Nav />
      {renderContent()}
      <JoinModal />

      <footer className="py-20 px-6 bg-emerald-100 dark:bg-[#030403] border-t border-emerald-300/20 dark:border-emerald-900/20 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <Leaf className="text-emerald-600" size={32} />
              <span className="font-black text-3xl tracking-tighter uppercase italic">{APP_NAME}</span>
            </div>
            <p className="text-[10px] text-emerald-900/40 dark:text-emerald-100/40 font-bold uppercase tracking-[0.2em]">{APP_SUBTITLE}</p>
          </div>
          <div className="flex flex-col gap-4 items-center md:items-end">
            <p className="text-[10px] text-emerald-900/30 dark:text-emerald-100/30 uppercase tracking-widest max-w-sm font-medium leading-relaxed">
              TXTHC is a curated community portal and commerce destination. We recommend highly-vetted, lab-tested medicinal goods tailored for compassion and relief.
            </p>
            <div className="flex gap-4">
              <span className="text-xs text-emerald-900/20 dark:text-emerald-100/20 hover:text-emerald-600 dark:text-emerald-400 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="text-xs text-emerald-900/20 dark:text-emerald-100/20 hover:text-emerald-600 dark:text-emerald-400 cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// --- SUB-PAGES ---

const ShopPage = ({ setActiveTab }) => {
  const categories = [
    { title: "Mushrooms", count: "12 Products" },
    { title: "Gummies", count: "6 Products" },
    { title: "Vapes & Carts", count: "10 Products" },
    { title: "Syrup", count: "4 Products" },
  ];

  const products = [
    { name: "Mushroom Chocolate Bar", category: "Mushrooms", price: "$29.99", rating: "4.9", reviews: 345, url: "https://trehouse.com/products/magic-mushroom-chocolate-bar", img: "https://trehouse.com/cdn/shop/files/trehouse-photo-render-product-mushroomchocolates-extrastrength-chocolatemilk-nov-11-2025.jpg?v=1771524943" },
    { name: "Blue Raspberry Mushroom Gummies", category: "Mushrooms", price: "$29.99", rating: "4.8", reviews: 512, url: "https://trehouse.com/products/blue-raspberry-magic-mushroom-gummies", img: "https://trehouse.com/cdn/shop/files/trehouse-photo-render-product-mushroomgummies-extrastrength-blueraspberry-nov-11-2025.jpg?v=1771524745" },
    { name: "Delta 9 THC Gummies with CBD", category: "Gummies", price: "$34.99", rating: "4.9", reviews: 820, url: "https://trehouse.com/products/delta-9-gummies-with-cbd", img: "https://trehouse.com/cdn/shop/files/trehouse-photo-render-gummies-20ct-pouch-peachpear-mar-05-2025.jpg?v=1761032292" },
    { name: "THC-P Cartridge Rainbow Sherbet", category: "Vapes & Carts", price: "$39.99", rating: "4.7", reviews: 290, url: "https://trehouse.com/products/rainbow-sherbert-thc-p-cartridge", img: "https://trehouse.com/cdn/shop/files/trehouse-photo-render-cartridge-rainbow-sherbet-individual-v2-feb-20-2023_03c33202-c7b3-4c00-959f-d1fa0ecf1961.jpg?v=1761034098" },
    { name: "Delta 9 Bussin' Berry Syrup", category: "Syrup", price: "$24.99", rating: "4.8", reviews: 154, url: "https://trehouse.com/products/delta-9-syrup-bussin-berry-1000mg", img: "https://trehouse.com/cdn/shop/files/trehouse-photo-render-syrup-berry-v1-aug-11-2022-1.jpg?v=1761040464" },
    { name: "Microdose Mushroom Vape Pen", category: "Vapes & Carts", price: "$39.99", rating: "4.6", reviews: 112, url: "https://trehouse.com/products/blue-jello-magic-mushroom-vape-pen", img: "https://trehouse.com/cdn/shop/files/tre-mushroom-vapes-bluejello.jpg?v=1771540604" },
    { name: "Strawberry Dream Mushroom Gummies", category: "Mushrooms", price: "$29.99", rating: "4.9", reviews: 421, url: "https://trehouse.com/products/strawberry-dream-magic-mushroom-gummies", img: "https://trehouse.com/cdn/shop/files/trehouse-photo-render-product-mushroomgummies-extrastrength-strawberrydream-nov-11-2025.jpg?v=1771524747" },
    { name: "Live Rosin Liquid Diamonds Vape", category: "Vapes & Carts", price: "$49.99", rating: "4.8", reviews: 632, url: "https://trehouse.com/products/live-rosin-liquid-diamond-vape-pen-pineapple-express-2g-disposable-hybrid", img: "https://trehouse.com/cdn/shop/files/trehouse-pineappleexpress-pen.jpg?v=1761041053" },
  ];

  return (
    <div className="relative z-10">
      <section className="relative pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100/40 dark:bg-emerald-950/40 border border-emerald-500/30 rounded-full text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-8 shadow-[0_0_20px_rgba(16,185,129,0.1)] backdrop-blur-sm">
              <MapPin size={12} /> The One-Stop TX Medicinal Portal
            </div>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter uppercase italic text-emerald-950 dark:text-emerald-50">
              KNOWLEDGE <br /> <span className="text-emerald-500 drop-shadow-[0_0_30px_rgba(16,185,129,0.3)]">& RELIEF.</span>
            </h1>
            <p className="text-lg text-emerald-900/70 dark:text-emerald-100/70 mb-10 max-w-lg leading-relaxed font-medium">
              We don't just sell; we curate. Discover the best verified deals, science-backed education, and a community dedicated to healing.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                className="bg-emerald-500 hover:bg-emerald-400 text-white dark:text-[#050605] font-black uppercase text-xs tracking-[0.2em] px-8 py-4 rounded-xl flex items-center gap-3 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all hover:-translate-y-1"
                onClick={() => document.getElementById('shop-grid').scrollIntoView({ behavior: 'smooth' })}
              >
                Enter Shop <ArrowRight size={18} />
              </button>
              <button
                onClick={() => setActiveTab('deals')}
                className="bg-[#0a0d0a] border border-emerald-500/30 hover:border-emerald-400 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all hover:bg-emerald-100/30 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-50"
              >
                View Steals
              </button>
            </div>
          </div>
          <div className="relative animate-in fade-in duration-1000 delay-300">
            <div className="absolute inset-0 bg-emerald-500/20 blur-[100px] rounded-full point-events-none"></div>
            <div className="w-full aspect-square md:aspect-video lg:aspect-square rounded-[3rem] overflow-hidden border border-emerald-500/20 relative bg-emerald-100/20 dark:bg-emerald-950/20 z-10 shadow-2xl">
              <img
                src="https://trehouse.com/cdn/shop/files/trehouse-photo-render-gummies-20ct-pouch-strawberrywatermelon-mar-05-2025.jpg?v=1761032261"
                className="w-full h-full object-cover"
                alt="Community Focus"
                onError={handleImageError}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050605] via-[#050605]/40 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 flex gap-4">
                <div className="bg-emerald-50 dark:bg-[#050605]/80 backdrop-blur-md p-4 rounded-2xl border border-emerald-500/20 flex items-center gap-4 flex-1">
                  <ShieldCheck className="text-emerald-600 dark:text-emerald-400" size={32} />
                  <div>
                    <h4 className="font-bold uppercase tracking-tight text-sm">Lab Tested</h4>
                    <p className="text-[10px] text-emerald-900/50 dark:text-emerald-100/50 uppercase tracking-widest">100% Vetted</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="shop-grid" className="py-24 px-6 border-t border-emerald-300/20 dark:border-emerald-900/20 bg-emerald-100/30 dark:bg-[#080a08]/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-4 flex items-center gap-3">
                <ShoppingBag className="text-emerald-500" size={32} />
                Curated Apothecary
              </h2>
              <p className="text-emerald-900/60 dark:text-emerald-100/60 max-w-xl font-medium">Explore premium selections tailored for relief, relaxation, and overall wellness. Vetted by the community.</p>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
              {categories.map((cat, i) => (
                <button key={i} className="whitespace-nowrap bg-emerald-50 dark:bg-[#050605] border border-emerald-300/40 dark:border-emerald-900/40 hover:border-emerald-500/50 px-5 py-3 rounded-xl text-xs font-bold tracking-widest uppercase text-emerald-900/70 dark:text-emerald-100/70 hover:text-emerald-600 dark:text-emerald-400 transition-colors">
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((p, i) => (
              <div key={i} className="bg-emerald-50 dark:bg-[#050605] border border-emerald-300/30 dark:border-emerald-900/30 rounded-3xl overflow-hidden hover:border-emerald-500/40 transition-all group flex flex-col">
                <div className="h-48 overflow-hidden relative border-b border-emerald-300/30 dark:border-emerald-900/30">
                  <img src={p.img} alt={p.name} onError={handleImageError} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-emerald-50 dark:bg-[#050605]/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {p.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg leading-tight group-hover:text-emerald-600 dark:text-emerald-400 transition-colors">{p.name}</h3>
                  </div>
                  <div className="flex items-center gap-2 mb-6 text-xs text-emerald-900/50 dark:text-emerald-100/50">
                    <Star size={14} className="fill-emerald-500 text-emerald-500" /> {p.rating} ({p.reviews})
                  </div>
                  <div className="mt-auto flex justify-between items-center pt-4">
                    <span className="font-black text-xl">{p.price}</span>
                    <a href={p.url || 'https://trehouse.com/'} target="_blank" rel="noopener noreferrer" className="bg-emerald-100/40 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white dark:text-[#050605] px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-colors flex items-center gap-2 text-center w-auto">
                      Buy Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const DealsPage = () => {
  const [sortMethod, setSortMethod] = useState('value');

  const rawDeals = [
    { title: "BOGO Mushroom Chocolates", brand: "TRĒ House", expiry: "Ends in 2 days", discount: "BOGO", price: 29.99, valueScore: 98, url: "https://trehouse.com/products/magic-mushroom-chocolate-bar", img: "https://trehouse.com/cdn/shop/files/trehouse-photo-render-product-mushroomchocolates-extrastrength-chocolatemilk-nov-11-2025.jpg?v=1771524943" },
    { title: "Delta 9 THC Gummies Bundle", brand: "TRĒ House", expiry: "Ends in 5 days", discount: "20% OFF", price: 27.99, valueScore: 90, url: "https://trehouse.com/products/delta-9-gummies-with-cbd", img: "https://trehouse.com/cdn/shop/files/trehouse-photo-render-gummies-20ct-pouch-peachpear-mar-05-2025.jpg?v=1761032292" },
    { title: "THC-P Cartridge Starter", brand: "TRĒ House", expiry: "Weekly Deal", discount: "15% OFF", price: 33.99, valueScore: 95, url: "https://trehouse.com/products/rainbow-sherbert-thc-p-cartridge", img: "https://trehouse.com/cdn/shop/files/trehouse-photo-render-cartridge-rainbow-sherbet-individual-v2-feb-20-2023_03c33202-c7b3-4c00-959f-d1fa0ecf1961.jpg?v=1761034098" },
    { title: "Mushroom Vape Pen Special", brand: "TRĒ House", expiry: "Limited Stock", discount: "SAVE $10", price: 29.99, valueScore: 85, url: "https://trehouse.com/products/blue-jello-magic-mushroom-vape-pen", img: "https://trehouse.com/cdn/shop/files/tre-mushroom-vapes-bluejello.jpg?v=1771540604" },
  ];

  const deals = [...rawDeals].sort((a, b) => {
    if (sortMethod === 'cheap') return a.price - b.price;
    return b.valueScore - a.valueScore;
  });

  return (
    <section className="pt-32 pb-24 px-6 min-h-screen relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
          <div className="flex items-center gap-4 animate-in fade-in slide-in-from-left-4">
            <div className="w-16 h-16 bg-emerald-200/30 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center border border-emerald-500/20">
              <Percent className="text-emerald-600 dark:text-emerald-400" size={32} />
            </div>
            <div>
              <h2 className="text-5xl font-black uppercase italic tracking-tighter">Weekly Steals</h2>
              <p className="text-emerald-900/50 dark:text-emerald-100/50 text-sm font-bold tracking-widest uppercase mt-2">The cheapest top-tier medicinal goods in Texas</p>
            </div>
          </div>

          <div className="flex gap-2 bg-emerald-50 dark:bg-[#050605] p-1.5 rounded-xl border border-emerald-300/30 dark:border-emerald-900/30">
            <button
              onClick={() => setSortMethod('value')}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all gap-2 flex items-center ${sortMethod === 'value' ? 'bg-emerald-200/40 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400' : 'text-emerald-900/40 dark:text-emerald-100/40 hover:text-emerald-100'}`}
            >
              <Star size={14} /> Best Value
            </button>
            <button
              onClick={() => setSortMethod('cheap')}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all gap-2 flex items-center ${sortMethod === 'cheap' ? 'bg-emerald-200/40 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400' : 'text-emerald-900/40 dark:text-emerald-100/40 hover:text-emerald-100'}`}
            >
              <ArrowDownUp size={14} /> Lowest Price
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {deals.map((deal, idx) => (
            <div key={idx} className="bg-emerald-100/30 dark:bg-[#080a08] border border-emerald-300/30 dark:border-emerald-900/30 rounded-3xl overflow-hidden hover:border-emerald-500/50 transition-all group shadow-lg hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] flex flex-col animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="h-40 relative overflow-hidden">
                <img src={deal.img} onError={handleImageError} alt={deal.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                <div className="absolute top-4 left-4 bg-emerald-500 text-white dark:text-[#050605] font-black text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                  {deal.discount}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-2 leading-tight group-hover:text-emerald-300 transition-colors uppercase tracking-tight">{deal.title}</h3>
                <p className="text-emerald-900/40 dark:text-emerald-100/40 text-sm mb-6 font-medium">Verified Vendor: <span className="text-emerald-600 dark:text-emerald-400">{deal.brand}</span></p>

                <div className="mt-auto pt-6 border-t border-emerald-300/30 dark:border-emerald-900/30 flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-black">${deal.price}</span>
                    <span className="block text-[10px] font-bold text-emerald-500/70 uppercase tracking-widest mt-1">{deal.expiry}</span>
                  </div>
                  <a href={deal.url || 'https://trehouse.com/'} target="_blank" rel="noopener noreferrer" className="bg-emerald-100/30 dark:bg-emerald-950/30 hover:bg-emerald-500 text-emerald-600 dark:text-emerald-400 hover:text-white dark:text-[#050605] px-5 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center gap-2 border border-emerald-500/30 hover:border-emerald-500">
                    Get Deal <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EducationPage = () => {
  const [activeArticle, setActiveArticle] = useState(null);

  const scienceArticles = [
    {
      id: 'thc-cbd-synergy',
      title: "Understanding THC vs CBD Synergy",
      type: "Article",
      time: "5 min read",
      icon: <FlaskConical className="text-purple-400" />,
      content: `The Entourage Effect: Why THC and CBD Work Better Together
      
It's a common misconception that CBD is the "medical" part of cannabis while THC is only for recreation. The truth is much more complex and fascinating. 

When THC and CBD are consumed together, they create what scientists call "The Entourage Effect." This phenomenon means that the combined effect of the varied cannabis compounds is greater than the sum of their individual effects.

CBD actually acts as a modulator for THC. It binds to different receptors in the endocannabinoid system, which can powerfully alter how THC interacts with your body. For example, a high-THC product might induce anxiety in some patients, but when accompanied by a robust dose of CBD, those anxious side effects are often mitigated, allowing for profound pain relief without the overwhelming psychotropic intensity.

For optimal therapeutic relief, many patients find "1:1" ratios (equal parts THC and CBD) provide the perfect balance of comfort, clarity, and symptom management.`
    },
    {
      id: 'coa-guide',
      title: "How to read a COA Lab Report",
      type: "Article",
      time: "6 min read",
      icon: <FlaskConical className="text-emerald-500" />,
      content: `Decoding Your Medicine: A Comprehensive Guide to Certificates of Analysis (COA)
      
In the unregulated or loosely regulated cannabis market, a Certificate of Analysis (COA) is the only legitimate proof you have of your product's purity, potency, and safety. A COA is a verified document from an accredited, independent third-party laboratory that details precisely what is—and isn't—in your medicine.

Step 1: Verify the Lab and Batch
Always check the header of the COA. It should list the name of an ISO-accredited testing facility. Furthermore, cross-reference the batch number on the product you bought with the batch number on the COA. If they don't match, the report is useless to you.

Step 2: Check the Cannabinoid Profile (Potency)
This section tells you the concentration of cannabinoids like THC, CBD, CBG, and CBN. If a product claims to have 1000mg of CBD, this section should reflect a number very close to that. It also proves the product is legally compliant (e.g., Delta-9 THC levels are below 0.3% by dry weight if applicable).

Step 3: Analyze the Terpene Profile
Terpenes dictate the aroma and flavor of the cannabis, but they also contribute heavily to the medicinal benefits (the entourage effect). Knowing the dominant terpenes (like myrcene for relaxation or limonene for mood elevation) helps you predict the effects of the product.

Step 4: The Crucial Safety Screenings
Scroll down to the safety sections to look for "Pass" or "ND" (Non-Detectable) on the following:
• Heavy Metals: Lead, arsenic, mercury.
• Pesticides: Harmful agricultural chemicals.
• Residual Solvents: Leftover chemicals from the extraction process (like butane or ethanol).
• Microbials: Mold, yeast, salmonella, and E. coli.

At TXTHC, we mandate full-panel COAs for every product we curate because your safety and healing are our top priorities.`
    },
    {
      id: 'tcu-2024',
      title: "Texas Compassionate Use 2024",
      type: "Article",
      time: "8 min read",
      icon: <FlaskConical className="text-blue-400" />,
      content: `Navigating the Texas Compassionate Use Program (TCUP) in 2024
      
The landscape of medical cannabis in Texas is slowly evolving. The Texas Compassionate Use Program (TCUP) is the state's official channel for patients to access regulated, low-THC medical cannabis. While the law remains restrictive compared to other states, understanding its 2024 parameters is crucial for patients seeking alternative relief.

Who Qualifies for TCUP?
As of 2024, the state allows physicians to prescribe low-THC cannabis for patients diagnosed with specific conditions, including but not limited to:
• Epilepsy and seizure disorders
• Multiple Sclerosis (MS)
• Spasticity
• Amyotrophic lateral sclerosis (ALS)
• Autism
• Terminal cancer
• Incurable neurodegenerative diseases (like Alzheimer's or Parkinson's)
• Post-Traumatic Stress Disorder (PTSD)

The Limits of "Low-THC"
Under current Texas law, "low-THC" cannabis is defined as containing no more than 1% Delta-9 THC by weight. While this limit is frustrating for advocates who argue patients need stronger therapeutic dosages, the synergy of 1% THC combined with high CBD can still provide powerful relief for inflammation, neurological issues, and chronic pain.

How to Register
Unlike other states, there is no physical "medical marijuana card" in Texas. Instead, the process works through a digital registry:
1. Find a registered TCUP physician.
2. Have a consultation (often available via telehealth).
3. If approved, the doctor enters your prescription into the Compassionate Use Registry of Texas (CURT).
4. You can then fulfill that prescription at an official licensed statewide dispensary.

The Future of Texas Cannabis
Advocacy groups are continually working with the state legislature to expand the list of qualifying conditions (such as adding chronic pain) and remove the restrictive 1% THC cap. Until then, we at TXTHC are committed to helping our community navigate these legal avenues while providing the highest quality, federally compliant hemp-derived alternatives available on the market.`
    }
  ];

  if (activeArticle) {
    return (
      <section className="pt-32 pb-24 px-6 min-h-screen relative z-10">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setActiveArticle(null)}
            className="mb-8 flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest text-xs hover:text-emerald-500 transition-colors"
          >
            <ArrowRight size={16} className="rotate-180" /> Back to Medicine Lab
          </button>

          <div className="bg-emerald-100/30 dark:bg-[#080a08] border border-emerald-300/30 dark:border-emerald-900/30 rounded-[2.5rem] p-8 md:p-12 shadow-xl animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-[#050605] border border-emerald-300/40 dark:border-emerald-900/40 flex items-center justify-center shrink-0">
                {activeArticle.icon}
              </div>
              <div>
                <div className="inline-block px-3 py-1 bg-blue-900/40 text-blue-400 rounded-md text-[10px] font-black uppercase tracking-widest mb-2">{activeArticle.type}</div>
                <p className="text-[10px] uppercase tracking-widest text-emerald-900/40 dark:text-emerald-100/40 font-bold">{activeArticle.time}</p>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-8">{activeArticle.title}</h1>

            <div className="prose prose-emerald dark:prose-invert max-w-none">
              {activeArticle.content.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-emerald-900/80 dark:text-emerald-100/80 leading-relaxed font-medium mb-6 text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-32 pb-24 px-6 min-h-screen relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
          <div className="flex items-center gap-4 animate-in fade-in">
            <div className="w-16 h-16 bg-blue-900/20 rounded-2xl flex items-center justify-center border border-blue-500/20">
              <BookOpen className="text-blue-400" size={32} />
            </div>
            <div>
              <h2 className="text-5xl font-black uppercase italic tracking-tighter">Medicine Lab</h2>
              <p className="text-emerald-900/50 dark:text-emerald-100/50 text-sm font-bold tracking-widest uppercase mt-2">Science-backed news & community guidance</p>
            </div>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-900/30 dark:text-emerald-100/30" size={18} />
            <input
              type="text"
              placeholder="Search knowledge base..."
              className="w-full bg-emerald-50 dark:bg-[#050605] border border-emerald-300/40 dark:border-emerald-900/40 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-emerald-500/60 transition-colors text-emerald-950 dark:text-emerald-50 placeholder-emerald-100/30"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Featured Video Player */}
          <div className="lg:col-span-8 bg-emerald-100/30 dark:bg-[#080a08] border border-emerald-300/30 dark:border-emerald-900/30 rounded-[2.5rem] overflow-hidden shadow-xl flex flex-col">
            <div className="aspect-video relative bg-[#030403] w-full isolate">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/qBRaI0ZeAf8?start=108"
                title="Featured Medical Video: The Endocannabinoid System"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-8">
              <div className="inline-block px-3 py-1 bg-blue-900/40 text-blue-400 rounded-md text-[10px] font-black uppercase tracking-widest mb-4">Featured Module</div>
              <h3 className="text-3xl font-black uppercase tracking-tight mb-3">The Endocannabinoid System Explained</h3>
              <p className="text-emerald-900/60 dark:text-emerald-100/60 leading-relaxed max-w-2xl font-medium">A deep dive into how cannabinoids interact with your body to promote homeostasis, reduce inflammation, and manage chronic pain.</p>
            </div>
          </div>

          {/* Science Feed */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-500/80 mb-2 flex items-center gap-2">
              <Newspaper size={14} /> Science Feed
            </h4>

            {scienceArticles.map((article) => (
              <div
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="bg-emerald-100/30 dark:bg-[#080a08] border border-emerald-300/30 dark:border-emerald-900/30 rounded-3xl p-6 hover:border-emerald-500/40 transition-all cursor-pointer group flex gap-4 items-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-[#050605] border border-emerald-300/40 dark:border-emerald-900/40 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  {article.icon}
                </div>
                <div>
                  <h5 className="font-bold text-sm leading-tight mb-1 group-hover:text-emerald-300 transition-colors">{article.title}</h5>
                  <p className="text-[10px] uppercase tracking-widest text-emerald-900/40 dark:text-emerald-100/40 font-bold">{article.type} • {article.time}</p>
                </div>
              </div>
            ))}

            <button className="w-full mt-auto bg-emerald-100/20 dark:bg-emerald-950/20 border border-emerald-300/50 dark:border-emerald-900/50 hover:bg-emerald-200/40 dark:bg-emerald-900/40 hover:border-emerald-500/50 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all text-emerald-600 dark:text-emerald-400">
              View All Resources
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const FunPage = () => {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [items, setItems] = useState([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const playAreaRef = useRef(null);

  // High Score Init
  useEffect(() => {
    const saved = localStorage.getItem('txthc_gummy_score');
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  // Update High Score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('txthc_gummy_score', score.toString());
    }
  }, [score, highScore]);

  // Game Loop
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setItems(prev => [...prev, { id: Date.now(), x: 10 + Math.random() * 80, y: -10, type: Math.random() > 0.8 ? 'gold' : 'normal' }]);
    }, 800);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    const moveInterval = setInterval(() => {
      setItems(prev => prev.map(item => ({ ...item, y: item.y + 1.5 })).filter(item => item.y < 110));
    }, 30);
    return () => clearInterval(moveInterval);
  }, [isPlaying]);

  const catchItem = (id, type) => {
    setScore(s => s + (type === 'gold' ? 30 : 10));
    setItems(prev => prev.filter(i => i.id !== id));
    // Visual sound effect indicator could go here if implemented
  };

  return (
    <section className="pt-32 pb-24 px-6 min-h-screen relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        {/* Radio Widget - Corner positioned on desktop */}
        <div className="w-full max-w-4xl flex justify-center md:justify-end mb-8 relative z-30">
          <div className="md:absolute md:-top-16 md:-right-8 bg-emerald-100/80 dark:bg-[#080a08]/80 border border-emerald-400/50 rounded-full px-6 py-3 flex items-center gap-6 shadow-[0_0_20px_rgba(16,185,129,0.2)] backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${musicPlaying ? 'bg-emerald-500 animate-pulse' : 'bg-emerald-900'}`}></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Radio TXTHC</span>
            </div>
            <div className="h-4 w-[1px] bg-emerald-200/50 dark:bg-emerald-900/50"></div>
            <div className="flex items-center gap-4 text-emerald-900/50 dark:text-emerald-100/50">
              <button onClick={() => setMusicPlaying(!musicPlaying)} className="hover:text-emerald-600 dark:text-emerald-400 transition-colors">
                {musicPlaying ? <PauseCircle size={20} /> : <PlayCircle size={20} />}
              </button>
              <button className="hover:text-emerald-600 dark:text-emerald-400 transition-colors">
                <SkipForward size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8">
          {/* Game Area */}
          <div className="flex-1 bg-emerald-100/30 dark:bg-[#080a08] border-2 border-emerald-300/40 dark:border-emerald-900/40 rounded-[2.5rem] h-[500px] md:h-[600px] relative overflow-hidden shadow-2xl flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-emerald-300/30 dark:border-emerald-900/30 bg-emerald-50 dark:bg-[#050605]/50 z-20">
              <div className="flex items-center gap-2">
                <Trophy className="text-yellow-500" size={20} />
                <span className="font-black italic text-lg tracking-tight">HARVEST</span>
              </div>
              <div className="flex gap-6 items-center">
                <div className="text-right">
                  <div className="text-[9px] uppercase tracking-widest text-emerald-900/40 dark:text-emerald-100/40 font-bold mb-0.5">High Score</div>
                  <div className="font-black text-emerald-500 leading-none">{highScore}</div>
                </div>
                <button onClick={() => setSoundEnabled(!soundEnabled)} className="text-emerald-900/40 dark:text-emerald-100/40 hover:text-emerald-600 dark:text-emerald-400 transition-colors">
                  {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden" ref={playAreaRef} style={{ touchAction: isPlaying ? 'none' : 'auto' }}>
              {/* Background styling */}
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/20 to-[#050605] pointer-events-none"></div>

              {!isPlaying ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
                  <div className="w-24 h-24 bg-emerald-200/30 dark:bg-emerald-900/30 rounded-3xl mb-6 flex items-center justify-center border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
                    <Leaf className="text-emerald-600 dark:text-emerald-400" size={48} />
                  </div>
                  <h3 className="text-4xl font-black mb-4 uppercase italic tracking-tighter">Gummy Harvest</h3>
                  <p className="text-sm text-emerald-900/60 dark:text-emerald-100/60 mb-8 max-w-sm font-medium">Test your reflexes. Tap the falling medicine to earn community points and compete with others.</p>
                  <button
                    onClick={() => { setIsPlaying(true); setScore(0); }}
                    className="bg-emerald-500 text-white dark:text-[#050605] font-black px-12 py-4 rounded-xl uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                  >
                    Start Harvesting
                  </button>
                </div>
              ) : (
                <>
                  <div className="absolute top-4 left-6 z-10 flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-emerald-900/50 dark:text-emerald-100/50 tracking-widest">Score</span>
                    <span className="font-black text-4xl leading-none text-emerald-950 dark:text-emerald-50">{score}</span>
                  </div>
                  <button
                    onClick={() => setIsPlaying(false)}
                    className="absolute top-4 right-6 z-10 bg-emerald-50 dark:bg-[#050605]/80 backdrop-blur-sm border border-red-500/30 text-red-400 px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-red-500/20 transition-colors"
                  >
                    End Run
                  </button>

                  {items.map(item => (
                    <div
                      key={item.id}
                      onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); catchItem(item.id, item.type); }}
                      className="absolute cursor-pointer animate-in zoom-in duration-300 transform -translate-x-1/2 -translate-y-1/2 touch-none select-none"
                      style={{ left: `${item.x}%`, top: `${item.y}%` }}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-90 ${item.type === 'gold' ? 'bg-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.6)]' : 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]'}`}>
                        <Leaf size={24} className={item.type === 'gold' ? 'text-yellow-900' : 'text-white dark:text-[#050605]'} />
                      </div>
                    </div>
                  ))}

                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-[10px] font-bold text-emerald-900/20 dark:text-emerald-100/20 uppercase tracking-[0.3em] pointer-events-none w-full">
                    Tap medicine before it falls
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Leaderboard Sidebar */}
          <div className="md:w-72 bg-emerald-50 dark:bg-[#050605] border border-emerald-300/30 dark:border-emerald-900/30 rounded-[2.5rem] p-6 flex flex-col">
            <h4 className="font-black uppercase tracking-tight text-lg mb-6 flex items-center gap-2 border-b border-emerald-300/30 dark:border-emerald-900/30 pb-4">
              <Users size={18} className="text-emerald-600 dark:text-emerald-400" /> Top Harvesters
            </h4>
            <div className="flex flex-col gap-4 flex-1">
              {[
                { rank: 1, name: "AustinWellness", score: 4250 },
                { rank: 2, name: "LoneStar99", score: 3800 },
                { rank: 3, name: "You (PB)", score: highScore, isYou: true },
                { rank: 4, name: "GreenRelief", score: 2100 }
              ].sort((a, b) => b.score - a.score).map((user, i) => (
                <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${user.isYou ? 'bg-emerald-200/20 dark:bg-emerald-900/20 border-emerald-500/50' : 'bg-transparent border-emerald-300/20 dark:border-emerald-900/20'}`}>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-black ${i === 0 ? 'text-yellow-400' : 'text-emerald-900/40 dark:text-emerald-100/40'}`}>#{i + 1}</span>
                    <span className={`text-sm font-bold ${user.isYou ? 'text-emerald-600 dark:text-emerald-400' : 'text-emerald-50'}`}>{user.name}</span>
                  </div>
                  <span className="font-black text-sm">{user.score}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default App;
