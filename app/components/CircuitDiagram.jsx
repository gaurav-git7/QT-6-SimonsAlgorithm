'use client';
import { useState } from 'react';
import { Download, Cpu, Zap } from 'lucide-react';

const CircuitDiagram = ({ result }) => {
  const [activeTab, setActiveTab] = useState('simon');

  if (!result || !result.circuit_diagram_b64) return null;

  const handleDownload = (b64, filename) => {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${b64}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const currentB64 = activeTab === 'simon' ? result.circuit_diagram_b64 : result.oracle_diagram_b64;
  const currentFilename = activeTab === 'simon' ? `simon_circuit_n${result.n}.png` : `oracle_circuit_n${result.n}.png`;

  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-200">Quantum Circuit</h3>
        <button 
          onClick={() => handleDownload(currentB64, currentFilename)}
          className="flex items-center gap-2 text-sm bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded transition-colors"
        >
          <Download size={16} /> Download
        </button>
      </div>

      <div className="flex gap-2 mb-4 border-b border-white/10 pb-2">
        <button
          onClick={() => setActiveTab('simon')}
          className={`px-4 py-2 rounded-t-lg font-medium transition-colors flex items-center gap-2 ${activeTab === 'simon' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'}`}
        >
          <Zap size={16} /> Full Simon Circuit
        </button>
        {result.oracle_diagram_b64 && (
          <button
            onClick={() => setActiveTab('oracle')}
            className={`px-4 py-2 rounded-t-lg font-medium transition-colors flex items-center gap-2 ${activeTab === 'oracle' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'}`}
          >
            <Cpu size={16} /> Isolated Oracle
          </button>
        )}
      </div>
      
      <div className="bg-white p-4 rounded-xl overflow-x-auto custom-scrollbar flex justify-center min-h-[200px]">
        {currentB64 ? (
          <img 
            src={`data:image/png;base64,${currentB64}`} 
            alt={`${activeTab === 'simon' ? 'Simon' : 'Oracle'} Circuit Diagram`} 
            className="max-w-none transition-opacity duration-300"
            style={{ filter: 'invert(1) hue-rotate(180deg)' }}
          />
        ) : (
          <div className="text-gray-500 py-8 flex items-center justify-center">Circuit diagram unavailable</div>
        )}
      </div>
    </div>
  );
};

export default CircuitDiagram;

