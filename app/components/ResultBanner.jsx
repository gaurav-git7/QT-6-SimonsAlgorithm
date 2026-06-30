'use client';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const ResultBanner = ({ result }) => {
  useEffect(() => {
    if (result) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#8b5cf6', '#22c55e']
      });
    }
  }, [result]);

  if (!result) return null;

  const isOneToOne = result.hidden_string === '0'.repeat(result.n);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-r from-accent/20 to-quantum/20 border border-accent/30 rounded-2xl p-8 text-center relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-50">
        <CheckCircle className="text-success w-16 h-16" />
      </div>
      
      <h2 className="text-xl text-gray-300 font-medium mb-2">Hidden String Found</h2>
      <div className="text-5xl md:text-6xl font-mono font-bold text-white mb-4 tracking-wider">
        s = {result.hidden_string}
      </div>
      
      <div className="flex justify-center items-center gap-4 text-sm">
        <div className="bg-black/30 px-4 py-2 rounded-full border border-white/10">
          <span className="text-gray-400">Function type: </span>
          <span className="text-accent font-semibold">{isOneToOne ? 'One-to-One' : 'Two-to-One'}</span>
        </div>
        <div className="bg-success/20 px-4 py-2 rounded-full border border-success/30 text-success flex items-center gap-2">
          Verified ✅
        </div>
      </div>
    </motion.div>
  );
};

export default ResultBanner;

