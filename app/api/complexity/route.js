import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const nParam = searchParams.get('n');
  
  if (!nParam) {
    return NextResponse.json({ error: "n is required" }, { status: 400 });
  }
  
  const n = parseInt(nParam, 10);
  if (isNaN(n) || n < 2 || n > 5) {
    return NextResponse.json({ error: "n must be between 2 and 5" }, { status: 400 });
  }

  return NextResponse.json({
    n: n,
    classical_worst_case: Math.pow(2, n - 1) + 1,
    quantum_queries: n
  });
}
