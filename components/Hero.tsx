import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      {/* Background Images with Parallax */}
      <div className="absolute inset-0 z-0 opacity-40">
        <motion.div style={{ y: y1 }} className="absolute top-0 right-0 w-[60vw] h-[60vh]">
          <img src="https://picsum.photos/seed/streethero1/1200/800" className="w-full h-full object-cover filter contrast-125 grayscale mix-blend-overlay" alt="bg1" />
        </motion.div>
        <motion.div style={{ y: y2 }} className="absolute bottom-0 left-0 w-[50vw] h-[70vh]">
          <img src="https://picsum.photos/seed/streethero2/1000/1000" className="w-full h-full object-cover filter brightness-50 mix-blend-screen" alt="bg2" />
        </motion.div>
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] z-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-neon-lime font-mono text-xl md:text-2xl mb-4 tracking-[0.5em] uppercase">
            Freelance Portfolio 2025
          </h2>
          <h1 className="font-display text-7xl md:text-9xl font-bold leading-none tracking-tighter text-white mb-6 mix-blend-difference">
            STREET<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-800">CULTURE</span>
          </h1>
          <p className="font-sans text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Мы создаем цифровой стиль. Обзор топовых брендов, аутфиты будущего и интеграция искусственного интеллекта.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" onClick={() => document.getElementById('brands')?.scrollIntoView({ behavior: 'smooth'})}>
              Смотреть бренды
            </Button>
            <Button variant="outline" onClick={() => document.getElementById('ai-lab')?.scrollIntoView({ behavior: 'smooth'})}>
              AI Прогноз
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Infinite Marquee */}
      <div className="absolute bottom-10 left-0 w-full overflow-hidden whitespace-nowrap z-20 opacity-80 rotate-[-2deg] bg-neon-lime text-black py-2">
         <motion.div 
           animate={{ x: [0, -1000] }}
           transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
           className="font-display font-bold text-4xl inline-block"
         >
           NEW COLLECTION /// STREET STYLE 2025 /// TOKYO /// NEW YORK /// LONDON /// MOSCOW /// FUTURE IS NOW /// 
           NEW COLLECTION /// STREET STYLE 2025 /// TOKYO /// NEW YORK /// LONDON /// MOSCOW /// FUTURE IS NOW ///
         </motion.div>
      </div>
    </section>
  );
};