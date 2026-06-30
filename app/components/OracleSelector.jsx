'use client';
import CustomOracleBuilder from './CustomOracleBuilder';

const OracleSelector = ({ oracles, selectedOracle, setSelectedOracle, customTruthTable, setCustomTruthTable, n, setN, validateOracle }) => {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-400 mb-2">Select Oracle Function</label>
      <div className="space-y-2">
        {oracles.map((oracle) => (
          <label 
            key={oracle.id} 
            className={`block p-3 rounded-xl border cursor-pointer transition-all ${selectedOracle === oracle.id ? 'border-accent bg-accent/10' : 'border-white/10 hover:border-white/20 hover:bg-white/5'}`}
          >
            <div className="flex items-center gap-3">
              <input 
                type="radio" 
                name="oracle" 
                value={oracle.id} 
                checked={selectedOracle === oracle.id}
                onChange={() => setSelectedOracle(oracle.id)}
                className="w-4 h-4 text-accent border-gray-600 bg-gray-700"
              />
              <div>
                <div className="font-medium">{oracle.label}</div>
                <div className="text-xs text-gray-400">{oracle.description}</div>
              </div>
            </div>
          </label>
        ))}
      </div>
      
      {selectedOracle === 'custom' && (
        <CustomOracleBuilder 
          n={n} setN={setN}
          customTruthTable={customTruthTable} setCustomTruthTable={setCustomTruthTable}
          validateOracle={validateOracle}
        />
      )}
    </div>
  );
};

export default OracleSelector;

