// Script para popular o banco de dados com dados de teste
// Execute: npx ts-node scripts/seed-data.ts

import { therapistDB, clientDB, contentDB, reportDB, newsDB } from '../lib/db';
import { createTherapistAccount, createClientAccount } from '../lib/auth';

async function seedData() {
  console.log('🌱 Iniciando população do banco de dados...\n');

  try {
    // 1. Criar Terapeuta de Teste
    console.log('👨‍⚕️ Criando terapeuta de teste...');
    const { therapist, accessCode: therapistCode } = createTherapistAccount({
      name: 'Dra. Ana Paula Silva',
      email: 'ana.paula@clinic.com',
      specialty: 'Fonoaudiologia - Especialista em TEA'
    });

    console.log(`✅ Terapeuta criado!`);
    console.log(`   Nome: ${therapist.name}`);
    console.log(`   Código de Acesso: ${therapistCode}\n`);

    // 2. Criar 3 Clientes de Teste
    console.log('👨‍👩‍👧 Criando clientes de teste...\n');

    const client1 = createClientAccount({
      name: 'Maria Santos',
      childName: 'Pedro Santos',
      childAge: 5,
      therapistId: therapist.id
    });

    console.log(`✅ Cliente 1 criado!`);
    console.log(`   Criança: ${client1.client.childName}`);
    console.log(`   Responsável: ${client1.client.name}`);
    console.log(`   Código de Acesso: ${client1.accessCode}\n`);

    const client2 = createClientAccount({
      name: 'João Oliveira',
      childName: 'Lucas Oliveira',
      childAge: 7,
      therapistId: therapist.id
    });

    console.log(`✅ Cliente 2 criado!`);
    console.log(`   Criança: ${client2.client.childName}`);
    console.log(`   Responsável: ${client2.client.name}`);
    console.log(`   Código de Acesso: ${client2.accessCode}\n`);

    const client3 = createClientAccount({
      name: 'Carla Mendes',
      childName: 'Sofia Mendes',
      childAge: 4,
      therapistId: therapist.id
    });

    console.log(`✅ Cliente 3 criado!`);
    console.log(`   Criança: ${client3.client.childName}`);
    console.log(`   Responsável: ${client3.client.name}`);
    console.log(`   Código de Acesso: ${client3.accessCode}\n`);

    // 3. Criar Conteúdos de Exemplo
    console.log('📚 Criando conteúdos de exemplo...\n');

    const exampleContents = [
      {
        type: 'video' as const,
        title: 'Introdução ao Método ABA',
        description: 'Vídeo explicativo sobre os fundamentos da terapia ABA',
        url: '/uploads/videos/example1.mp4',
        clientId: client1.client.id,
        uploadedBy: therapist.id,
        category: 'Fundamentos',
        tags: ['ABA', 'Introdução', 'Terapia'],
        duration: 600
      },
      {
        type: 'video' as const,
        title: 'Exercícios de Comunicação',
        description: 'Atividades práticas para desenvolver a comunicação',
        url: '/uploads/videos/example2.mp4',
        clientId: client1.client.id,
        uploadedBy: therapist.id,
        category: 'Comunicação',
        tags: ['Comunicação', 'Exercícios', 'Prática'],
        duration: 900
      },
      {
        type: 'audio' as const,
        title: 'Sons e Palavras - Nível 1',
        description: 'Áudio com sons e palavras simples para praticar',
        url: '/uploads/audios/example1.mp3',
        clientId: client1.client.id,
        uploadedBy: therapist.id,
        category: 'Linguagem',
        tags: ['Sons', 'Palavras', 'Básico'],
        duration: 300
      },
      {
        type: 'pdf' as const,
        title: 'Guia de Atividades Diárias',
        description: 'PDF com atividades para realizar em casa',
        url: '/uploads/pdfs/example1.pdf',
        clientId: client1.client.id,
        uploadedBy: therapist.id,
        category: 'Rotina',
        tags: ['Atividades', 'Casa', 'Rotina']
      }
    ];

    exampleContents.forEach((content, index) => {
      contentDB.create(content);
      console.log(`✅ Conteúdo ${index + 1} criado: ${content.title}`);
    });

    console.log();

    // 4. Criar Relatório de Exemplo
    console.log('📝 Criando relatórios de exemplo...\n');

    reportDB.create({
      clientId: client1.client.id,
      therapistId: therapist.id,
      title: 'Relatório Mensal - Novembro 2024',
      content: `
# Relatório de Evolução - Pedro Santos

## Período: Novembro 2024

### Objetivos Trabalhados
- Comunicação verbal
- Interação social
- Atenção compartilhada

### Progressos Observados
Pedro demonstrou evolução significativa na comunicação verbal, aumentando seu vocabulário em aproximadamente 15 palavras novas. Tem se mostrado mais receptivo às atividades em grupo e demonstra interesse crescente em compartilhar experiências.

### Atividades Realizadas
1. Exercícios de nomeação de objetos
2. Jogos de interação social
3. Histórias com pictogramas
4. Música e ritmo

### Recomendações para Casa
- Continuar com os exercícios de comunicação diários
- Assistir aos vídeos disponibilizados na plataforma
- Praticar as atividades do PDF "Guia de Atividades Diárias"

### Próximos Passos
Focar em expandir frases de 2-3 palavras e iniciar trabalho com conceitos de cores e formas.
      `,
      period: 'Novembro 2024'
    });

    console.log('✅ Relatório criado!\n');

    // 5. Criar Notícias de Exemplo
    console.log('📰 Criando notícias de exemplo...\n');

    const exampleNews = [
      {
        title: 'New Research Shows Benefits of Early ABA Intervention',
        summary: 'Recent study demonstrates significant improvements in children who start ABA therapy before age 3',
        translatedTitle: 'Nova Pesquisa Mostra Benefícios da Intervenção ABA Precoce',
        translatedSummary: 'Estudo recente demonstra melhorias significativas em crianças que iniciam a terapia ABA antes dos 3 anos',
        sourceUrl: 'https://example.com/article1',
        publishedAt: new Date().toISOString(),
        category: 'aba-therapy' as const,
        imageUrl: '/images/news1.jpg'
      },
      {
        title: 'Understanding Speech Delays in Autism',
        summary: 'Expert guide on identifying and addressing speech delays in autistic children',
        translatedTitle: 'Entendendo Atrasos na Fala no Autismo',
        translatedSummary: 'Guia especializado sobre identificação e tratamento de atrasos na fala em crianças autistas',
        sourceUrl: 'https://example.com/article2',
        publishedAt: new Date(Date.now() - 86400000).toISOString(),
        category: 'speech-delay' as const,
        imageUrl: '/images/news2.jpg'
      }
    ];

    exampleNews.forEach((news, index) => {
      newsDB.create(news);
      console.log(`✅ Notícia ${index + 1} criada: ${news.translatedTitle}`);
    });

    console.log('\n✨ Banco de dados populado com sucesso!\n');

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📋 RESUMO - CÓDIGOS DE ACESSO');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    console.log('👨‍⚕️ TERAPEUTA:');
    console.log(`   Nome: ${therapist.name}`);
    console.log(`   Código: ${therapistCode}\n`);

    console.log('👨‍👩‍👧 CLIENTES:');
    console.log(`   1. ${client1.client.childName} (${client1.client.name})`);
    console.log(`      Código: ${client1.accessCode}\n`);
    console.log(`   2. ${client2.client.childName} (${client2.client.name})`);
    console.log(`      Código: ${client2.accessCode}\n`);
    console.log(`   3. ${client3.client.childName} (${client3.client.name})`);
    console.log(`      Código: ${client3.accessCode}\n`);

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  } catch (error) {
    console.error('❌ Erro ao popular banco de dados:', error);
    process.exit(1);
  }
}

// Executar o script
seedData();
