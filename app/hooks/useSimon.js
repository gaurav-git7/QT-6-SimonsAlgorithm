'use client';

import { useState, useEffect } from 'react';

export const useSimon = () => {
  const [oracles, setOracles] = useState([]);
  const [selectedOracle, setSelectedOracle] = useState(null);
  const [shots, setShots] = useState(1024);
  const [noise, setNoise] = useState(false);
  const [customTruthTable, setCustomTruthTable] = useState(null);
  const [n, setN] = useState(2);
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch oracles on load
    fetch('/api/oracles')
      .then(res => res.json())
      .then(data => {
        setOracles(data);
        if (data.length > 0) {
          setSelectedOracle(data[0].id);
        }
      })
      .catch(err => {
        setError('Failed to load oracles. Is backend running?');
      });
  }, []);

  const runSimulation = async () => {
    if (!selectedOracle) return;
    
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const res = await fetch('/api/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          oracle_id: selectedOracle,
          shots,
          noise,
          custom_truth_table: selectedOracle === 'custom' ? customTruthTable : null,
          n: selectedOracle === 'custom' ? n : null
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to run simulation');
      }
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const validateOracle = async (truthTable, numQubits) => {
    try {
      const res = await fetch('/api/validate-oracle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          truth_table: truthTable,
          n: numQubits
        })
      });
      const data = await res.json();
      if (!res.ok) {
        return { valid: false, error: data.error || 'Validation failed' };
      }
      return data;
    } catch (err) {
      return { valid: false, error: err.message };
    }
  };

  const resetResult = () => setResult(null);

  return {
    oracles,
    selectedOracle,
    setSelectedOracle,
    shots,
    setShots,
    noise,
    setNoise,
    customTruthTable,
    setCustomTruthTable,
    n,
    setN,
    result,
    loading,
    error,
    runSimulation,
    resetResult,
    validateOracle
  };
};
