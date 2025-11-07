import { NextRequest, NextResponse } from 'next/server';
import { calculateClientStatistics } from '@/lib/utils/statistics';

// GET - Obter estatísticas de um cliente
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const clientId = searchParams.get('clientId');

    if (!clientId) {
      return NextResponse.json(
        { error: 'clientId é obrigatório' },
        { status: 400 }
      );
    }

    const statistics = calculateClientStatistics(clientId);

    return NextResponse.json({ statistics });
  } catch (error) {
    console.error('Get statistics error:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar estatísticas' },
      { status: 500 }
    );
  }
}
