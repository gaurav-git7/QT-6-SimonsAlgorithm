'use client';
import { useState, useEffect } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const CustomOracleBuilder = ({ n, setN, customTruthTable, setCustomTruthTable, validateOracle }) => {
  const [localTable, setLocalTable] = useState({});
  const [validationResult, setValidationResult] = useState(null);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    // Initialize empty table when n changes
    const newTable = {};
    for (let i = 0; i < Math.pow(2, n); i++) {
      const key = i.toString(2).padStart(n, '0');
      newTable[key] = key; // Default identity mapping
    }
    setLocalTable(newTable);
    setValidationResult(null);
  }, [n]);

  const handleChange = (x, y) => {
    // Ensure y is n bits and valid binary
    const cleanY = y.replace(/[^01]/g, '').slice(0, n);
    setLocalTable({ ...localTable, [x]: cleanY });
    setValidationResult(null);
  };

  const handleValidate = async () => {
    setIsChecking(true);
    // Check if any value is less than n bits
    for (const v of Object.values(localTable)) {
      if (v.length < n) {
        setValidationResult({ valid: false, error: `All outputs must be exactly ${n} bits` });
        setIsChecking(false);
        return;
      }
    }
    
    const res = await validateOracle(localTable, n);
    setValidationResult(res);
    if (res.valid) {
      setCustomTruthTable(localTable);
    } else {
      setCustomTruthTable(null);
    }
    setIsChecking(false);
  };

  return (
    <div className="mt-4 p-4 bg-black/20 rounded-xl border border-white/5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium text-sm text-gray-300">Custom Truth Table</h3>
        <select 
          value={n} 
          onChange={(e) => setN(parseInt(e.target.value))}
          className="bg-dark border border-white/20 rounded px-2 py-1 text-sm outline-none focus:border-accent"
        >
          <option value={2}>2 Qubits</option>
          <option value={3}>3 Qubits</option>
        </select>
      </div>
      
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
        <div className="text-xs text-gray-400 font-mono">Input x</div>
        <div className="text-xs text-gray-400 font-mono">Output f(x)</div>
        {Object.keys(localTable).sort().map(x => (
          <div key={x} className="contents">
            <div className="flex items-center text-sm font-mono text-gray-300">{x}</div>
            <input 
              type="text" 
              value={localTable[x]} 
              onChange={(e) => handleChange(x, e.target.value)}
              className="bg-white/5 border border-white/10 rounded px-2 py-1 text-sm font-mono focus:border-accent outline-none"
              placeholder={'0'.repeat(n)}
            />
          </div>
        ))}
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <button 
          onClick={handleValidate}
          disabled={isChecking}
          className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded text-sm transition-colors"
        >
          {isChecking ? 'Validating...' : 'Validate Oracle'}
        </button>
        
        {validationResult && (
          <div className="flex items-center gap-2 text-sm">
            {validationResult.valid ? (
              <span className="text-success flex items-center gap-1"><CheckCircle2 size={16} /> Valid (s={validationResult.hidden_string})</span>
            ) : (
              <span className="text-red-400 flex items-center gap-1"><XCircle size={16} /> {validationResult.error}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomOracleBuilder;

