import React from 'react';
import { Brand } from '../types';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface BrandCardProps {
  brand: Brand;
  index: number;
}

export const BrandCard: React.FC<BrandCardProps> = ({ brand, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative h-[500px] w-full overflow-hidden border-2 border-white/10 bg-zinc-900">
        {/* Image */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.img
            whileHover={{ scale: 1.1, rotate: 1 }}
            transition={{ duration: 0.6 }}
            src={brand.image}
            alt={brand.name}
            className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-80 group-hover:opacity-100"
          />
        </div>

        {/* Overlay Content */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 transition-opacity duration-300" />

        <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex items-start justify-between">
            <div>
               <h3 className="font-display text-4xl font-bold text-white mb-2 uppercase tracking-tighter shadow-black drop-shadow-lg">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 group-hover:from-neon-lime group-hover:to-white transition-all duration-300">
                  {brand.name}
                </span>
              </h3>
              <p className="text-gray-300 text-sm max-w-[90%] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 font-light leading-relaxed">
                {brand.description}
              </p>
            </div>
            <div className="bg-neon-lime p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
              <ArrowUpRight className="text-black h-6 w-6" />
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
            {brand.tags.map(tag => (
              <span key={tag} className="text-xs font-bold bg-white/10 backdrop-blur-sm border border-white/20 px-2 py-1 text-neon-lime uppercase">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative corners */}
      <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-neon-lime opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-neon-lime opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
};