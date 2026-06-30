import { NextResponse } from 'next/server';

const PREBUILT_ORACLES = [
  { id: "identity_2", label: "Identity (s=00)", n: 2, s: "00", description: "One-to-one, trivial" },
  { id: "simon_2bit", label: "2-Qubit Example (s=11)", n: 2, s: "11", description: "Classic 2-qubit example" },
  { id: "simon_3bit_a", label: "3-Qubit (s=110)", n: 3, s: "110", description: "3-qubit, s = 110" },
  { id: "simon_3bit_b", label: "3-Qubit (s=101)", n: 3, s: "101", description: "3-qubit, s = 101" },
  { id: "custom", label: "Custom Oracle", n: 2, s: null, description: "From truth table input" }
];

export async function GET() {
  return NextResponse.json(PREBUILT_ORACLES);
}
