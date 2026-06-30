'use client';

import { useSimon } from '../hooks/useSimon';
import OracleSelector from '../components/OracleSelector';
import CircuitDiagram from '../components/CircuitDiagram';
import StepWalkthrough from '../components/StepWalkthrough';
import MeasurementChart from '../components/MeasurementChart';
import GaussianElimination from '../components/GaussianElimination';
import ResultBanner from '../components/ResultBanner';
import ShotSlider from '../components/ShotSlider';
import NoiseToggle from '../components/NoiseToggle';
import ClassicalComparison from '../components/ClassicalComparison';

export default function Explorer() {
  const simonState = useSimon();
  const { result, loading, error } = simonState;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column: Controls */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-8 h-fit">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4 text-white">Configuration</h2>
            <OracleSelector {...simonState} />
            <ShotSlider {...simonState} />
            <NoiseToggle {...simonState} />
            
            <button 
              onClick={simonState.runSimulation}
              disabled={loading}
              className="w-full mt-6 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-colors flex justify-center items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Simulating...
                </>
              ) : "Run Quantum Algorithm"}
            </button>
            
            {error && (
              <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 text-sm break-words">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Results & Walkthrough */}
        <div className="lg:col-span-8 space-y-6">
          <StepWalkthrough result={result} />
          {!result && !loading && (
            <div className="h-full min-h-[400px] flex items-center justify-center border-2 border-dashed border-white/10 rounded-2xl text-gray-500">
              Configure and run the algorithm to see results.
            </div>
          )}
          
          {loading && (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center border border-white/10 rounded-2xl bg-white/5">
              <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4" />
              <p className="text-gray-400 animate-pulse">Running quantum simulation...</p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-6 text-white">
              <ResultBanner result={result} />
              
              <div className="grid md:grid-cols-2 gap-6">
                <MeasurementChart result={result} />
                <ClassicalComparison result={result} />
              </div>
              
              <GaussianElimination result={result} />
              <CircuitDiagram result={result} />
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
