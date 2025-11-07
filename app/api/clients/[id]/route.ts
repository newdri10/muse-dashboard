import { NextRequest, NextResponse } from 'next/server';
import { clientDB } from '@/lib/db';
import { blockUser, unblockUser, regenerateAccessCode } from '@/lib/auth';

// GET - Obter cliente específico
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const client = clientDB.getById(id);

    if (!client) {
      return NextResponse.json(
        { error: 'Cliente não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({ client });
  } catch (error) {
    console.error('Get client error:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar cliente' },
      { status: 500 }
    );
  }
}

// PATCH - Atualizar cliente
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { action, ...updates } = body;

    // Ações especiais
    if (action === 'block') {
      blockUser(id, 'client');
      return NextResponse.json({ success: true, message: 'Cliente bloqueado' });
    }

    if (action === 'unblock') {
      unblockUser(id, 'client');
      return NextResponse.json({ success: true, message: 'Cliente desbloqueado' });
    }

    if (action === 'regenerate-code') {
      const newCode = regenerateAccessCode(id, 'client');
      return NextResponse.json({ success: true, accessCode: newCode });
    }

    // Atualização normal
    const updatedClient = clientDB.update(id, updates);

    if (!updatedClient) {
      return NextResponse.json(
        { error: 'Cliente não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, client: updatedClient });
  } catch (error) {
    console.error('Update client error:', error);
    return NextResponse.json(
      { error: 'Erro ao atualizar cliente' },
      { status: 500 }
    );
  }
}
