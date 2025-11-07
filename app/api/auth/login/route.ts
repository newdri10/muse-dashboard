import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { accessCode } = body;

    if (!accessCode) {
      return NextResponse.json(
        { error: 'Código de acesso é obrigatório' },
        { status: 400 }
      );
    }

    const { user, type } = await authenticateUser(accessCode);

    if (!user || !type) {
      return NextResponse.json(
        { error: 'Código de acesso inválido ou inativo' },
        { status: 401 }
      );
    }

    // Em produção, usar JWT ou sessions apropriados
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        type,
        name: 'name' in user ? user.name : user.childName,
        accessCode: user.accessCode
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Erro ao fazer login' },
      { status: 500 }
    );
  }
}
