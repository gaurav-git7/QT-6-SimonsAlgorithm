from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector
import base64
import io

def _get_b64_diagram(qc: QuantumCircuit) -> str:
    try:
        fig = qc.draw(output='mpl')
        buf = io.BytesIO()
        fig.savefig(buf, format='png', bbox_inches='tight')
        buf.seek(0)
        return base64.b64encode(buf.read()).decode('utf-8')
    except Exception:
        return ""

def _extract_statevector(qc: QuantumCircuit, n: int) -> list:
    try:
        # Statevector can only be extracted from circuits without measurement
        sv = Statevector(qc)
        res = []
        tol = 1e-5
        for bitstr, amp in sv.to_dict().items():
            if abs(amp) > tol:
                # Qiskit bitstring order is q_{2n-1} ... q_0
                rev = bitstr[::-1]
                input_reg = rev[:n]
                output_reg = rev[n:]
                res.append({
                    "state": f"|{input_reg}⟩|{output_reg}⟩",
                    "amplitude": {"real": round(amp.real, 5), "imag": round(amp.imag, 5)}
                })
        return res
    except Exception as e:
        return []

def build_simon_circuit(oracle: QuantumCircuit, n: int) -> tuple[QuantumCircuit, str, str, dict]:
    statevectors = {}
    qc = QuantumCircuit(2 * n, n)
    
    # 0. Initial
    statevectors["initial"] = _extract_statevector(qc, n)
    
    # 1. Apply Hadamard to all input qubits
    for i in range(n):
        qc.h(i)
    
    statevectors["after_h1"] = _extract_statevector(qc, n)
        
    qc.barrier()
    
    # 2. Apply the oracle
    qc.compose(oracle, inplace=True)
    
    statevectors["after_oracle"] = _extract_statevector(qc, n)
    
    qc.barrier()
    
    # 3. Apply Hadamard again to all input qubits
    for i in range(n):
        qc.h(i)
        
    statevectors["after_h2"] = _extract_statevector(qc, n)
        
    qc.barrier()
    
    # 4. Measure only the input register (qubits 0 to n-1)
    for i in range(n):
        qc.measure(i, i)
        
    # Generate base64 diagrams
    b64_str = _get_b64_diagram(qc)
    oracle_b64_str = _get_b64_diagram(oracle)
        
    return qc, b64_str, oracle_b64_str, statevectors
