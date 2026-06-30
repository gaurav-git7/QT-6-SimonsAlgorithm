'use client';
import { AlertTriangle } from 'lucide-react';

const NoiseToggle = ({ noise, setNoise }) => {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-gray-400">Quantum Noise Simulator</label>
        <button 
          onClick={() => setNoise(!noise)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${noise ? 'bg-red-500' : 'bg-gray-600'}`}
        >
          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${noise ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      </div>
      {noise && (
        <div className="flex items-start gap-2 mt-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
          <AlertTriangle className="text-red-400 shrink-0 mt-0.5" size={16} />
          <p className="text-xs text-red-200">
            Depolarizing error enabled. This simulates real hardware imperfections and will introduce incorrect measurement results.
          </p>
        </div>
      )}
    </div>
  );
};

export default NoiseToggle;

