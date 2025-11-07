import { NextRequest, NextResponse } from 'next/server';
import { reportDB } from '@/lib/db';

// GET - Listar relatórios
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const clientId = searchParams.get('clientId');
    const therapistId = searchParams.get('therapistId');

    let reports;
    if (clientId) {
      reports = reportDB.getByClient(clientId);
    } else if (therapistId) {
      reports = reportDB.getByTherapist(therapistId);
    } else {
      return NextResponse.json(
        { error: 'clientId ou therapistId é obrigatório' },
        { status: 400 }
      );
    }

    return NextResponse.json({ reports });
  } catch (error) {
    console.error('Get reports error:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar relatórios' },
      { status: 500 }
    );
  }
}

// POST - Criar novo relatório
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { clientId, therapistId, title, content, period } = body;

    if (!clientId || !therapistId || !title || !content) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      );
    }

    const report = reportDB.create({
      clientId,
      therapistId,
      title,
      content,
      period: period || new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
    });

    return NextResponse.json({ success: true, report });
  } catch (error) {
    console.error('Create report error:', error);
    return NextResponse.json(
      { error: 'Erro ao criar relatório' },
      { status: 500 }
    );
  }
}

// PATCH - Atualizar relatório
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'ID é obrigatório' },
        { status: 400 }
      );
    }

    const report = reportDB.update(id, updates);

    if (!report) {
      return NextResponse.json(
        { error: 'Relatório não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, report });
  } catch (error) {
    console.error('Update report error:', error);
    return NextResponse.json(
      { error: 'Erro ao atualizar relatório' },
      { status: 500 }
    );
  }
}
