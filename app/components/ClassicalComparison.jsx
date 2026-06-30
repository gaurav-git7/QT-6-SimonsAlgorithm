'use client';
import { motion } from 'framer-motion';
import { Cpu, Zap } from 'lucide-react';

const ClassicalComparison = ({ result }) => {
  if (!result) return null;

  const classical = result.classical_queries_needed;
  const quantum = result.quantum_queries_used;
  const speedup = (classical / quantum).toFixed(1);

  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col justify-between">
      <h3 className="text-lg font-semibold mb-4 text-gray-200">Query Complexity</h3>
      
      <div className="space-y-6">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="flex items-center gap-1 text-red-400"><Cpu size={14}/> Classical Worst-case</span>
            <span className="font-mono">{classical} queries</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-red-500 rounded-full"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="flex items-center gap-1 text-quantum"><Zap size={14}/> Simon's Algorithm</span>
            <span className="font-mono">{quantum} queries</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(quantum / classical) * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              className="h-full bg-quantum rounded-full"
            />
          </div>
        </div>
      </div>
      
      <div className="mt-6 pt-4 border-t border-white/10 text-center">
        <div className="text-sm text-gray-400 mb-1">Exponential Speedup Factor</div>
        <div className="text-3xl font-bold text-accent">{speedup}x</div>
      </div>
    </div>
  );
};

export default ClassicalComparison;

