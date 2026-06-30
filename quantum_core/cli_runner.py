import sys
import json
import math
from oracle import build_oracle
from circuit import build_simon_circuit
from simulator import run_simulation
from solver import solve_simon

PREBUILT_ORACLES = [
    {"id": "identity_2", "label": "Identity (s=00)", "n": 2, "s": "00", "description": "One-to-one, trivial"},
    {"id": "simon_2bit", "label": "2-Qubit Example (s=11)", "n": 2, "s": "11", "description": "Classic 2-qubit example"},
    {"id": "simon_3bit_a", "label": "3-Qubit (s=110)", "n": 3, "s": "110", "description": "3-qubit, s = 110"},
    {"id": "simon_3bit_b", "label": "3-Qubit (s=101)", "n": 3, "s": "101", "description": "3-qubit, s = 101"},
    {"id": "custom", "label": "Custom Oracle", "n": 2, "s": None, "description": "From truth table input"}
]

def run_algorithm(req):
    oracle_id = req.get("oracle_id")
    oracle_info = next((o for o in PREBUILT_ORACLES if o["id"] == oracle_id), None)
    if not oracle_info:
        return {"error": "Oracle not found"}
        
    n = req.get("n") if oracle_id == "custom" and req.get("n") else oracle_info["n"]
    if not n:
        return {"error": "Number of qubits (n) required for custom oracle"}
        
    try:
        oracle_qc = build_oracle(oracle_id, n, s=oracle_info["s"], truth_table=req.get("custom_truth_table"))
    except ValueError as e:
        return {"error": str(e)}
        
    circuit, b64_diagram, oracle_b64_diagram, statevectors = build_simon_circuit(oracle_qc, n)
    
    sim_result = run_simulation(circuit, shots=req.get("shots", 1024), noise=req.get("noise", False))
    counts = sim_result["counts"]
    
    formatted_counts = {}
    for bitstr, count in counts.items():
        rev_str = bitstr[::-1]
        formatted_counts[rev_str] = count

    equations = list(formatted_counts.keys())
    s_found, steps = solve_simon(equations, n)
    
    return {
        "n": n,
        "hidden_string": s_found,
        "counts": formatted_counts,
        "circuit_diagram_b64": b64_diagram,
        "oracle_diagram_b64": oracle_b64_diagram,
        "statevectors": statevectors,
        "elimination_steps": steps,
        "equations": equations,
        "shots_used": req.get("shots", 1024),
        "classical_queries_needed": int(math.pow(2, n - 1) + 1),
        "quantum_queries_used": n,
        "noise_enabled": req.get("noise", False)
    }

def validate_oracle(req):
    tt = req.get("truth_table")
    n = req.get("n")
    
    expected_inputs = [bin(i)[2:].zfill(n) for i in range(2**n)]
    for x in expected_inputs:
        if x not in tt:
            return {"valid": False, "error": f"Missing input {x} in truth table"}
            
    outputs = list(tt.values())
    unique_outputs = set(outputs)
    
    if len(unique_outputs) == 2**n:
        return {"valid": True, "hidden_string": "0" * n}
        
    if len(unique_outputs) != 2**(n-1):
        return {"valid": False, "error": "Function is neither 1-to-1 nor 2-to-1"}
        
    first_out = outputs[0]
    preimages = [x for x, y in tt.items() if y == first_out]
    if len(preimages) != 2:
        return {"valid": False, "error": "Function is not exactly 2-to-1 everywhere"}
        
    s_val = ""
    for b1, b2 in zip(preimages[0], preimages[1]):
        s_val += "0" if b1 == b2 else "1"
        
    for x in expected_inputs:
        x_xor_s = "".join("0" if x[i] == s_val[i] else "1" for i in range(n))
        if tt[x] != tt[x_xor_s]:
            return {"valid": False, "error": f"f({x}) != f({x_xor_s}), not a valid Simon function"}
            
    return {"valid": True, "hidden_string": s_val}

def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No input provided"}))
        return

    try:
        req = json.loads(sys.argv[1])
    except Exception as e:
        print(json.dumps({"error": f"Invalid JSON input: {e}"}))
        return

    op = req.get("operation")
    if op == "run":
        res = run_algorithm(req)
    elif op == "validate":
        res = validate_oracle(req)
    else:
        res = {"error": "Unknown operation"}

    print(json.dumps(res))

if __name__ == "__main__":
    main()
