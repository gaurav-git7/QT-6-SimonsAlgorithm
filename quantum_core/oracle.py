from qiskit import QuantumCircuit

def _build_linear_oracle(n: int, equations: list[list[int]]) -> QuantumCircuit:
    """Build a linear oracle based on A * x = y"""
    qc = QuantumCircuit(2 * n)
    for row_idx, row in enumerate(equations):
        for col_idx, val in enumerate(row):
            if val == 1:
                qc.cx(col_idx, n + row_idx)
    return qc

def _build_custom_oracle(n: int, truth_table: dict[str, str]) -> QuantumCircuit:
    """
    Builds an oracle from a truth table using X and MCX gates.
    truth_table maps n-bit string to n-bit string.
    """
    qc = QuantumCircuit(2 * n)
    for x_str, y_str in truth_table.items():
        # We want to flip output bits where y_str has '1' conditionally on x_str
        # First, apply X to input qubits that are '0' in x_str
        for i, bit in enumerate(x_str):
            if bit == '0':
                qc.x(i)
        
        # Then, for each '1' in y_str, apply MCX
        for j, bit in enumerate(y_str):
            if bit == '1':
                if n == 1:
                    qc.cx(0, n + j)
                elif n == 2:
                    qc.ccx(0, 1, n + j)
                else:
                    qc.mcx(list(range(n)), n + j)
        
        # Undo X gates on input qubits
        for i, bit in enumerate(x_str):
            if bit == '0':
                qc.x(i)
                
    return qc

def build_oracle(oracle_id: str, n: int, s: str = None, truth_table: dict = None) -> QuantumCircuit:
    if oracle_id == "identity_2":
        return _build_linear_oracle(2, [[1, 0], [0, 1]])
    elif oracle_id == "simon_2bit":
        # s = 11, equations A=[1, 1]
        return _build_linear_oracle(2, [[1, 1], [0, 0]])
    elif oracle_id == "simon_3bit_a":
        # s = 110, equations A=[1, 1, 0], [0, 0, 1]
        return _build_linear_oracle(3, [[1, 1, 0], [0, 0, 1], [0, 0, 0]])
    elif oracle_id == "simon_3bit_b":
        # s = 101, equations A=[1, 0, 1], [0, 1, 0]
        return _build_linear_oracle(3, [[1, 0, 1], [0, 1, 0], [0, 0, 0]])
    elif oracle_id == "custom":
        if not truth_table:
            raise ValueError("Truth table required for custom oracle")
        return _build_custom_oracle(n, truth_table)
    else:
        raise ValueError(f"Unknown oracle_id: {oracle_id}")
