import copy

def get_elimination_steps(matrix: list[list[int]]) -> list[dict]:
    # Alias to solve_simon logic, but solve_simon already returns steps.
    pass

def solve_simon(equations: list[str], n: int) -> tuple[str, list[dict]]:
    """
    Solves for the hidden string s using Gaussian elimination over GF(2).
    Returns (s, steps).
    """
    if not equations:
        return "0" * n, []
        
    matrix = []
    for eq in equations:
        matrix.append([int(b) for b in eq])
        
    steps = []
    steps.append({
        "step": 0,
        "matrix": copy.deepcopy(matrix),
        "operation": "Initial matrix"
    })
    
    rows = len(matrix)
    cols = n
    
    # Forward elimination
    r = 0
    step_num = 1
    pivot_cols = []
    
    for c in range(cols):
        if r >= rows:
            break
            
        # Find pivot
        pivot = r
        while pivot < rows and matrix[pivot][c] == 0:
            pivot += 1
            
        if pivot == rows:
            continue # No pivot in this column
            
        # Swap rows if needed
        if pivot != r:
            matrix[r], matrix[pivot] = matrix[pivot], matrix[r]
            steps.append({
                "step": step_num,
                "matrix": copy.deepcopy(matrix),
                "operation": f"Swap row {r+1} and {pivot+1}"
            })
            step_num += 1
            
        pivot_cols.append(c)
        
        # Eliminate below
        for i in range(r + 1, rows):
            if matrix[i][c] == 1:
                # Add row r to row i (XOR)
                for j in range(cols):
                    matrix[i][j] ^= matrix[r][j]
                steps.append({
                    "step": step_num,
                    "matrix": copy.deepcopy(matrix),
                    "operation": f"Add row {r+1} to row {i+1} (mod 2)"
                })
                step_num += 1
                
        r += 1
        
    # Backward substitution (make it RREF)
    for i in range(r - 1, -1, -1):
        # find the pivot column for this row
        p_col = -1
        for j in range(cols):
            if matrix[i][j] == 1:
                p_col = j
                break
        if p_col == -1: continue
        
        # Eliminate above
        for k in range(i - 1, -1, -1):
            if matrix[k][p_col] == 1:
                for j in range(cols):
                    matrix[k][j] ^= matrix[i][j]
                steps.append({
                    "step": step_num,
                    "matrix": copy.deepcopy(matrix),
                    "operation": f"Add row {i+1} to row {k+1} (mod 2) for RREF"
                })
                step_num += 1

    # Extract solution s
    if r == n:
        return "0" * n, steps
        
    # Free variables are columns that are not pivot columns
    free_cols = [c for c in range(cols) if c not in pivot_cols]
    
    s = [0] * n
    if free_cols:
        f = free_cols[0]
        s[f] = 1
        for i in range(r):
            p_col = -1
            for j in range(cols):
                if matrix[i][j] == 1:
                    p_col = j
                    break
            if p_col != -1:
                s[p_col] = matrix[i][f]
                
    return "".join(map(str, s)), steps
