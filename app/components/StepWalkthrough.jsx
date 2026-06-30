'use client';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StepWalkthrough = ({ result }) => {
  const [openStep, setOpenStep] = useState(0);

  const n = result?.n || 'n';
  const s = result?.hidden_string || 's';

  const STEPS = [
    {
      id: "after_h1",
      title: "1. State Initialization & Superposition",
      content: `The algorithm begins by preparing two quantum registers, each with ${n} qubits, initialized to the |0⟩ state. We then apply a Hadamard gate to every qubit in the first register. This creates a massive equal superposition of all possible $2^{${n}}$ input combinations, allowing the quantum computer to evaluate all inputs simultaneously.`,
      math: `|ψ₁⟩ = (1 / √2${n === 'n' ? 'ⁿ' : '^' + n}) Σ |x⟩|0⟩`
    },
    {
      id: "after_oracle",
      title: "2. The Quantum Oracle (Black Box)",
      content: `We apply the Oracle function U_f to both registers. The Oracle evaluates the function f(x) for all inputs in our superposition at once, and stores the result in the second register. This entangles the two registers: each input |x⟩ is now linked to its specific output |f(x)⟩. Because this function hides the secret string s${s !== 's' ? ` (${s})` : ''}, inputs x and x ⊕ s map to the same output.`,
      math: `|ψ₂⟩ = (1 / √2${n === 'n' ? 'ⁿ' : '^' + n}) Σ |x⟩|f(x)⟩`
    },
    {
      id: "after_h2",
      title: "3. Quantum Interference",
      content: `We apply a second set of Hadamard gates to the first register. Here is where the magic of quantum interference happens: the amplitudes of the states perfectly cancel each other out (destructive interference) EXCEPT for the states |y⟩ where the dot product y · s is even (y · s = 0 mod 2). Only these valid states survive.`,
      math: `|ψ₃⟩ = (1 / √2${n === 'n' ? 'ⁿ⁻¹' : '^{' + (n-1) + '}'}) Σ (-1)^(x·y) |y⟩`
    },
    {
      id: "measurement",
      title: "4. Measurement & Classical Post-Processing",
      content: `We measure the first register and obtain a random bitstring y. Because of the interference in the previous step, we are guaranteed that y · s = 0 (mod 2). By running this quantum circuit roughly O(${n}) times, we collect a system of linear equations. We then use standard classical Gaussian Elimination to solve this system and find the hidden string s!`,
      math: `y₁·s = 0, y₂·s = 0, ..., y_n·s = 0`
    }
  ];

  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl w-full">
      <h2 className="text-xl font-semibold mb-6">Algorithm Steps</h2>
      
      <div className="space-y-4">
        {STEPS.map((step, idx) => (
          <div key={idx} className="border border-white/10 rounded-xl overflow-hidden bg-black/20">
            <button 
              onClick={() => setOpenStep(openStep === idx ? -1 : idx)}
              className="w-full px-4 py-3 flex justify-between items-center hover:bg-white/5 transition-colors text-left"
            >
              <span className="font-medium text-gray-200">{step.title}</span>
              {openStep === idx ? <ChevronUp size={18} className="text-gray-400"/> : <ChevronDown size={18} className="text-gray-400"/>}
            </button>
            
            <AnimatePresence>
              {openStep === idx && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 border-t border-white/10 text-sm text-gray-300">
                    <p className="mb-3">{step.content}</p>
                    <div className="bg-black/40 p-2 rounded border border-white/5 font-mono text-purple-400 text-xs text-center mb-3">
                      {step.math}
                    </div>
                    {result?.statevectors && result.statevectors[step.id] && (
                      <div className="mt-2 p-3 bg-black/60 rounded border border-white/10 overflow-x-auto custom-scrollbar">
                        <p className="text-xs text-gray-500 mb-2 uppercase font-semibold">Actual Statevector (Non-zero amplitudes)</p>
                        <div className="font-mono text-sm text-blue-300 whitespace-pre-wrap leading-relaxed">
                          |ψ⟩ = {result.statevectors[step.id].map((sv, i) => {
                            const sign = sv.amplitude.real < 0 ? ' - ' : (i > 0 ? ' + ' : '');
                            const amp = Math.abs(sv.amplitude.real);
                            const displayAmp = amp === 1 ? '' : (amp.toFixed(3) === "0.707" ? "1/√2 " : (amp.toFixed(3) === "0.500" ? "1/2 " : amp.toFixed(3) + " "));
                            return (
                              <span key={i}>
                                <span className="text-gray-400">{sign}</span>
                                <span>{displayAmp}{sv.state}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepWalkthrough;

