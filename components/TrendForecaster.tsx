import React, { useState } from 'react';
import { getTrendForecast } from '../services/geminiService';
import { AI_PROMPTS } from '../constants';
import { Button } from './Button';
import { Sparkles, Bot, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export const TrendForecaster: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResponse(null);
    const result = await getTrendForecast(query);
    setResponse(result);
    setLoading(false);
  };

  return (
    <section id="ai-lab" className="py-20 bg-zinc-900/50 border-t border-b border-white/5 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-neon-purple/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-lime/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1 rounded-full mb-4">
             <Sparkles className="w-4 h-4 text-neon-lime" />
             <span className="text-sm font-mono text-neon-lime">POWERED BY GEMINI AI</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-bold uppercase mb-4">
            AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-blue-500">LAB</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Спроси нейросеть о будущем уличной моды. Получи персональный прогноз трендов на 2025 год.
          </p>
        </div>

        <div className="bg-black/80 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-xl shadow-2xl">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative group">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Спроси о трендах, цветах или стилях..."
                className="w-full bg-zinc-900 border border-zinc-700 text-white p-4 pl-12 rounded-lg focus:outline-none focus:border-neon-lime transition-colors font-mono"
                onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
              />
              <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-neon-lime transition-colors" />
            </div>
            <Button onClick={handleAskAI} disabled={loading} className="md:w-auto w-full">
              {loading ? 'АНАЛИЗ...' : 'GENERATE'}
            </Button>
          </div>

          {/* Quick Prompts */}
          {!response && !loading && (
            <div className="mb-6">
              <p className="text-xs text-gray-500 mb-2 font-mono uppercase">Быстрые запросы:</p>
              <div className="flex flex-wrap gap-2">
                {AI_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuery(prompt)}
                    className="text-xs bg-white/5 hover:bg-white/10 border border-white/5 hover:border-neon-lime/50 text-gray-300 px-3 py-2 rounded transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Response Area */}
          <div className="min-h-[150px] bg-zinc-950 rounded-lg p-6 border border-zinc-800 font-mono text-sm leading-relaxed relative overflow-hidden">
             {loading && (
               <div className="flex items-center justify-center h-full gap-2 text-neon-lime animate-pulse">
                 <Bot className="w-6 h-6" />
                 <span>AI ДУМАЕТ...</span>
               </div>
             )}
             
             {response && !loading && (
               <motion.div
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="relative z-10"
               >
                 <div className="flex items-start gap-3">
                   <Bot className="w-6 h-6 text-neon-purple mt-1 flex-shrink-0" />
                   <div className="text-gray-200 whitespace-pre-wrap">
                     {response}
                   </div>
                 </div>
               </motion.div>
             )}

             {!response && !loading && (
               <div className="flex items-center justify-center h-full text-gray-700">
                 <span className="text-center">Результат появится здесь... // WAITING FOR INPUT</span>
               </div>
             )}
             
             {/* Scanline effect */}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-1 w-full animate-[scan_2s_linear_infinite] pointer-events-none opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
};