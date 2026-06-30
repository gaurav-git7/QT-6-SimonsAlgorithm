import { NextResponse } from 'next/server';
import { runPythonCli } from '../pythonBridge';

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = { ...body, operation: 'validate' };
    
    const result = await runPythonCli(payload);
    
    if (result.error) {
      // Validation errors don't necessarily mean a 400 bad request in the sense of HTTP,
      // it means the truth table is invalid for Simon's. We can just return it.
      return NextResponse.json(result); 
    }
    
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error in /api/validate-oracle:", error);
    return NextResponse.json({ error: "Internal Server Error", details: error.message }, { status: 500 });
  }
}
