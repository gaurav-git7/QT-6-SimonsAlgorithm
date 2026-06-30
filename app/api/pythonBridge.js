import { spawn } from 'child_process';
import path from 'path';

export function runPythonCli(payload) {
  return new Promise((resolve, reject) => {
    // Assuming python executable is in quantum_core/venv/Scripts/python on Windows
    // and quantum_core/venv/bin/python on Unix
    const isWin = process.platform === 'win32';
    const venvPath = path.join(process.cwd(), 'quantum_core', 'venv', isWin ? 'Scripts' : 'bin', 'python');
    const scriptPath = path.join(process.cwd(), 'quantum_core', 'cli_runner.py');
    
    const payloadStr = JSON.stringify(payload);
    
    const pyProcess = spawn(venvPath, [scriptPath, payloadStr]);
    
    let output = '';
    let errorOutput = '';
    
    pyProcess.stdout.on('data', (data) => {
      output += data.toString();
    });
    
    pyProcess.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });
    
    pyProcess.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`Python script exited with code ${code}: ${errorOutput}`));
        return;
      }
      try {
        const result = JSON.parse(output);
        resolve(result);
      } catch (e) {
        reject(new Error(`Failed to parse python output: ${output} | Error: ${e.message}`));
      }
    });
  });
}
