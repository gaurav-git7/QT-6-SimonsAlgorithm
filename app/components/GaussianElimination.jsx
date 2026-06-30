'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calculator } from 'lucide-react';

const GaussianElimination = ({ result }) => {
  const [stepIndex, setStepIndex] = useState(0);
  
  if (!result || !result.elimination_steps || result.elimination_steps.length === 0) return null;

  const steps = result.elimination_steps;
  const currentStep = steps[stepIndex];
  
  const handleNext = () => {
    if (stepIndex < steps.length - 1) setStepIndex(stepIndex + 1);
  };
  
  const handlePrev = () => {
    if (stepIndex > 0) setStepIndex(stepIndex - 1);
  };

  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-200 flex items-center gap-2">
          <Calculator className="text-quantum" size={20} />
          Classical Post-Processing (GF(2))
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={handlePrev} 
            disabled={stepIndex === 0}
            className="p-1.5 rounded bg-white/10 hover:bg-white/20 disabled:opacity-30 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="text-sm text-gray-400 w-16 text-center py-1">
            {stepIndex + 1} / {steps.length}
          </div>
          <button 
            onClick={handleNext} 
            disabled={stepIndex === steps.length - 1}
            className="p-1.5 rounded bg-white/10 hover:bg-white/20 disabled:opacity-30 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="bg-black/40 p-6 rounded-xl border border-white/5 flex-grow overflow-x-auto custom-scrollbar">
          <div className="inline-block relative">
            {/* Matrix Brackets */}
            <div className="absolute top-0 bottom-0 left-0 w-2 border-l-2 border-y-2 border-gray-500 rounded-l"></div>
            <div className="absolute top-0 bottom-0 right-0 w-2 border-r-2 border-y-2 border-gray-500 rounded-r"></div>
            
            <div className="px-4 py-2 font-mono text-lg tracking-[0.5em]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stepIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  {currentStep.matrix.map((row, i) => (
                    <div key={i} className="flex whitespace-nowrap mb-1 last:mb-0">
                      {row.map((val, j) => (
                        <span key={j} className={val === 1 ? 'text-accent' : 'text-gray-500'}>
                          {val}
                        </span>
                      ))}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        
        <div className="md:w-64 shrink-0">
          <div className="text-sm font-medium text-quantum mb-2">Operation</div>
          <div className="text-gray-300 text-sm bg-white/5 p-4 rounded-xl border border-white/10 h-24 flex items-center">
            {currentStep.operation}
          </div>
          
          {stepIndex === steps.length - 1 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-success/10 border border-success/30 rounded-xl"
            >
              <div className="text-xs text-success mb-1">Derived Solution</div>
              <div className="font-mono font-bold text-white">s = {result.hidden_string}</div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GaussianElimination;

