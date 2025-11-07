import { NextRequest, NextResponse } from 'next/server';
import { clientDB } from '@/lib/db';
import { createClientAccount } from '@/lib/auth';

// GET - Listar clientes de um terapeuta
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const therapistId = searchParams.get('therapistId');

    if (!therapistId) {
      return NextResponse.json(
        { error: 'therapistId é obrigatório' },
        { status: 400 }
      );
    }

    const clients = clientDB.getByTherapist(therapistId);

    return NextResponse.json({ clients });
  } catch (error) {
    console.error('Get clients error:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar clientes' },
      { status: 500 }
    );
  }
}

// POST - Criar novo cliente
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, childName, childAge, therapistId } = body;

    if (!name || !childName || !childAge || !therapistId) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      );
    }

    const { client, accessCode } = createClientAccount({
      name,
      childName,
      childAge: parseInt(childAge),
      therapistId
    });

    return NextResponse.json({
      success: true,
      client,
      accessCode
    });
  } catch (error) {
    console.error('Create client error:', error);
    return NextResponse.json(
      { error: 'Erro ao criar cliente' },
      { status: 500 }
    );
  }
}
