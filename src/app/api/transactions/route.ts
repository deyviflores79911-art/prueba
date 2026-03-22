import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: [
      {
        id: 1,
        description: 'Préstamo Inicial',
        amount: 2500,
        type: 'receipt',
        created_at: new Date().toISOString(),
      },
      {
        id: 2,
        description: 'Pago de Cuota',
        amount: 500,
        type: 'payment',
        created_at: new Date().toISOString(),
      }
    ]
  });
}
