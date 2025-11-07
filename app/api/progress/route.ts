import { NextRequest, NextResponse } from 'next/server';
import { progressDB } from '@/lib/db';
import { updateContentProgress } from '@/lib/utils/statistics';

// GET - Obter progresso
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const clientId = searchParams.get('clientId');
    const contentId = searchParams.get('contentId');

    if (clientId && contentId) {
      const progress = progressDB.getByClientAndContent(clientId, contentId);
      return NextResponse.json({ progress });
    }

    if (clientId) {
      const progress = progressDB.getByClient(clientId);
      return NextResponse.json({ progress });
    }

    if (contentId) {
      const progress = progressDB.getByContent(contentId);
      return NextResponse.json({ progress });
    }

    return NextResponse.json(
      { error: 'clientId ou contentId é obrigatório' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Get progress error:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar progresso' },
      { status: 500 }
    );
  }
}

// POST - Atualizar progresso
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { clientId, contentId, progressPercentage, completed } = body;

    if (!clientId || !contentId) {
      return NextResponse.json(
        { error: 'clientId e contentId são obrigatórios' },
        { status: 400 }
      );
    }

    const progress = updateContentProgress(clientId, contentId, {
      progressPercentage,
      completed
    });

    return NextResponse.json({ success: true, progress });
  } catch (error) {
    console.error('Update progress error:', error);
    return NextResponse.json(
      { error: 'Erro ao atualizar progresso' },
      { status: 500 }
    );
  }
}
