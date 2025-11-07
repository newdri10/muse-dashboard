import { NextRequest, NextResponse } from 'next/server';
import { contentDB } from '@/lib/db';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Listar conteúdo
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const clientId = searchParams.get('clientId');
    const therapistId = searchParams.get('therapistId');

    let contents;
    if (clientId) {
      contents = contentDB.getByClient(clientId);
    } else if (therapistId) {
      contents = contentDB.getByTherapist(therapistId);
    } else {
      contents = contentDB.getAll();
    }

    return NextResponse.json({ contents });
  } catch (error) {
    console.error('Get content error:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar conteúdo' },
      { status: 500 }
    );
  }
}

// POST - Upload de conteúdo
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const type = formData.get('type') as string;
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const clientId = formData.get('clientId') as string;
    const therapistId = formData.get('therapistId') as string;
    const category = formData.get('category') as string;
    const tags = JSON.parse(formData.get('tags') as string || '[]');

    if (!file || !type || !title || !clientId || !therapistId) {
      return NextResponse.json(
        { error: 'Campos obrigatórios faltando' },
        { status: 400 }
      );
    }

    // Salvar arquivo
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads', `${type}s`);
    await mkdir(uploadsDir, { recursive: true });

    const filename = `${Date.now()}-${file.name}`;
    const filepath = path.join(uploadsDir, filename);
    await writeFile(filepath, buffer);

    const url = `/uploads/${type}s/${filename}`;

    // Criar registro no banco
    const content = contentDB.create({
      type: type as 'video' | 'audio' | 'pdf' | 'interactive',
      title,
      description,
      url,
      uploadedBy: therapistId,
      clientId,
      category,
      tags
    });

    return NextResponse.json({ success: true, content });
  } catch (error) {
    console.error('Upload content error:', error);
    return NextResponse.json(
      { error: 'Erro ao fazer upload' },
      { status: 500 }
    );
  }
}

// DELETE - Remover conteúdo
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'ID é obrigatório' },
        { status: 400 }
      );
    }

    const success = contentDB.delete(id);

    if (!success) {
      return NextResponse.json(
        { error: 'Conteúdo não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete content error:', error);
    return NextResponse.json(
      { error: 'Erro ao deletar conteúdo' },
      { status: 500 }
    );
  }
}
