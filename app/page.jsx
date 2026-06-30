'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap, Cpu } from 'lucide-react';
import ClassicalComparison from './components/ClassicalComparison';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16 flex flex-col items-center text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Simon's <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Algorithm</span>
        </h1>
        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
          An interactive explorer for one of the most foundational algorithms in quantum computing.
          Experience exponential speedup in action.
        </p>
        
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-12 text-left">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Zap className="text-blue-500" /> What is Simon's Problem?
          </h2>
          <p className="text-gray-300 mb-4">
            Imagine a black-box function `f` that is either one-to-one, or two-to-one with a secret pattern (a hidden string `s` such that `f(x) = f(x ⊕ s)`). Your goal is to find `s`.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white/5 p-6 rounded-xl border border-red-500/20">
              <h3 className="font-semibold text-red-400 mb-2 flex items-center gap-2">
                <Cpu size={18} /> Classical Approach
              </h3>
              <p className="text-sm text-gray-400">
                You must guess and check. In the worst case, this takes an exponential number of queries: O(2^(n/2)).
              </p>
            </div>
            <div className="bg-white/5 p-6 rounded-xl border border-purple-500/30">
              <h3 className="font-semibold text-purple-400 mb-2 flex items-center gap-2">
                <Zap size={18} /> Quantum Approach
              </h3>
              <p className="text-sm text-gray-400">
                By utilizing quantum superposition and interference, we can find the hidden string in just O(n) queries!
              </p>
            </div>
          </div>
        </div>

        <Link 
          href="/explorer"
          className="group bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-2 mx-auto w-fit transition-all transform hover:scale-105"
        >
          Try It Yourself 
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  );
}
