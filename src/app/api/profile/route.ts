import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      full_name: 'Usuario de Prueba',
      balance: 5000,
      active_debt: 1200,
      credit_limit: 10000,
    }
  });
}
