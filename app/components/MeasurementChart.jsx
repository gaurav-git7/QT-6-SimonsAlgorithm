'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

const MeasurementChart = ({ result }) => {
  if (!result) return null;

  const data = Object.entries(result.counts).map(([bitstr, count]) => ({
    bitstr,
    count,
    // in Simon's algorithm, measured y must satisfy y * s = 0 mod 2.
    // If it does, we color it blue. If it doesn't (due to noise), we color it red.
    valid: bitstr.split('').reduce((acc, bit, i) => acc + parseInt(bit) * parseInt(result.hidden_string[i]), 0) % 2 === 0
  })).sort((a, b) => b.count - a.count);

  const totalShots = result.shots_used;
  const expectedProb = 1 / Math.pow(2, result.n - 1); // 2^(n-1) valid strings
  const expectedCount = totalShots * expectedProb;

  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
      <h3 className="text-lg font-semibold mb-1 text-gray-200">Measurement Results</h3>
      <p className="text-xs text-gray-400 mb-6">Distribution of {totalShots} shots</p>
      
      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
            <XAxis 
              dataKey="bitstr" 
              tick={{ fill: '#9ca3af', fontSize: 12, fontFamily: 'monospace' }} 
              axisLine={{ stroke: '#374151' }}
              tickLine={false}
              angle={-45}
              textAnchor="end"
            />
            <YAxis 
              tick={{ fill: '#9ca3af', fontSize: 12 }} 
              axisLine={{ stroke: '#374151' }}
              tickLine={false}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ color: '#fff', fontFamily: 'monospace' }}
            />
            <ReferenceLine y={expectedCount} stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />
            <Bar dataKey="count" radius={[4, 4, 0, 0]} animationDuration={1500}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.valid ? '#3b82f6' : '#ef4444'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex justify-center gap-4 mt-2 text-xs">
        <div className="flex items-center gap-1"><div className="w-3 h-3 bg-accent rounded-sm"></div> Valid (y · s = 0)</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded-sm"></div> Invalid (Noise)</div>
      </div>
    </div>
  );
};

export default MeasurementChart;

