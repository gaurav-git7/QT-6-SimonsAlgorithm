import { NextResponse } from 'next/server';
import { runPythonCli } from '../pythonBridge';

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = { ...body, operation: 'run' };
    
    const result = await runPythonCli(payload);
    
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error in /api/run:", error);
    return NextResponse.json({ error: "Internal Server Error", details: error.message }, { status: 500 });
  }
}
