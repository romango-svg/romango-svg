import React, { Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandCard } from './components/BrandCard';
import { TrendForecaster } from './components/TrendForecaster';
import { BRANDS_DATA } from './constants';
import { ArrowUp } from 'lucide-react';

const App: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-dark-void min-h-screen text-white selection:bg-neon-lime selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Brands Section */}
        <section id="brands" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
            <div>
              <h2 className="font-display text-5xl md:text-6xl font-bold uppercase">
                ТОП <span className="text-neon-lime">БРЕНДЫ</span>
              </h2>
              <p className="text-gray-400 mt-2 text-xl">Выбор редакции на сезон 2025</p>
            </div>
            <div className="hidden md:block text-right">
              <span className="font-mono text-neon-lime">01 /// 04</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {BRANDS_DATA.map((brand, index) => (
              <BrandCard key={brand.id} brand={brand} index={index} />
            ))}
          </div>
        </section>

        <TrendForecaster />
      </main>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 text-center md:text-left">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
               <h3 className="font-display text-3xl font-bold mb-4">STREET.VIS</h3>
               <p className="text-gray-500 max-w-sm">
                 Портфолио проект для демонстрации навыков Frontend разработки. 
                 React, Tailwind, Framer Motion, Gemini AI.
               </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-neon-lime">MENU</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#hero" className="hover:text-white transition-colors">Главная</a></li>
                <li><a href="#brands" className="hover:text-white transition-colors">Бренды</a></li>
                <li><a href="#ai-lab" className="hover:text-white transition-colors">AI Лаборатория</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-neon-lime">CONTACT</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Instagram</li>
                <li>Telegram</li>
                <li>Behance</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-900 text-sm text-gray-600 font-mono">
            <p>© 2025 STREET VISION. All rights reserved.</p>
            <p>DESIGNED & DEVELOPED BY PRO</p>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      <button 
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-50 bg-white text-black p-3 rounded-full hover:bg-neon-lime transition-colors duration-300 shadow-lg shadow-neon-lime/20"
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};

export default App;