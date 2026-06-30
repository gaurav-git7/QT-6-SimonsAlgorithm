from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator
from qiskit_aer.noise import NoiseModel, depolarizing_error
from qiskit import transpile

def run_simulation(circuit: QuantumCircuit, shots: int = 1024, noise: bool = False) -> dict:
    simulator = AerSimulator()
    
    if noise:
        noise_model = NoiseModel()
        # Add a depolarizing error on all single qubit gates (u1, u2, u3, h, x, etc.)
        error_1 = depolarizing_error(0.01, 1)
        noise_model.add_all_qubit_quantum_error(error_1, ['u1', 'u2', 'u3', 'h', 'x', 'rx', 'ry', 'rz'])
        
        compiled_circuit = transpile(circuit, simulator)
        job = simulator.run(compiled_circuit, shots=shots, noise_model=noise_model)
    else:
        compiled_circuit = transpile(circuit, simulator)
        job = simulator.run(compiled_circuit, shots=shots)
        
    result = job.result()
    counts = result.get_counts(compiled_circuit)
    
    return {
        "counts": counts,
        "raw_results": []
    }
