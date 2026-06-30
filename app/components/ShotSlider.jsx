'use client';
const ShotSlider = ({ shots, setShots }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <label className="text-sm font-medium text-gray-400">Simulation Shots</label>
        <span className="text-sm font-mono text-accent bg-accent/10 px-2 py-0.5 rounded">{shots}</span>
      </div>
      <input 
        type="range" 
        min="128" 
        max="8192" 
        step="128"
        value={shots} 
        onChange={(e) => setShots(parseInt(e.target.value))}
        className="w-full accent-accent bg-white/10 rounded-lg appearance-none h-2"
      />
      <div className="flex justify-between mt-1 text-xs text-gray-500 font-mono">
        <span>128</span>
        <span>8192</span>
      </div>
    </div>
  );
};

export default ShotSlider;

