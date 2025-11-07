# 🧠 Plataforma de Terapia ABA Digital

Uma plataforma revolucionária para fonoaudiólogos e pais de crianças com autismo, facilitando o acompanhamento terapêutico através de conteúdo digital personalizado.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Instalação](#instalação)
- [Uso](#uso)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Roadmap](#roadmap)

## 🎯 Visão Geral

Esta plataforma permite que terapeutas:
- Gerenciem múltiplos clientes (até 100+ clientes)
- Façam upload de vídeos, áudios, PDFs e materiais interativos
- Acompanhem o progresso de cada criança
- Criem relatórios personalizados
- Compartilhem notícias traduzidas sobre autismo e fonoaudiologia

Os pais/responsáveis podem:
- Acessar conteúdo personalizado para seu filho
- Visualizar relatórios do terapeuta
- Acompanhar o próprio progresso
- Receber notícias atualizadas sobre autismo

## ✨ Funcionalidades

### Para Terapeutas 👨‍⚕️
- ✅ **Dashboard completo** com métricas de todos os clientes
- ✅ **Gerenciamento de clientes** (adicionar, editar, bloquear, gerar novos códigos)
- ✅ **Upload de conteúdo** (vídeos, áudios, PDFs, materiais interativos)
- ✅ **Sistema de relatórios** personalizados por cliente
- ✅ **Analytics detalhado** de cada cliente
- ✅ **Controle de acesso** com códigos alfanuméricos únicos
- 🔄 **Pagamentos via PayPal** (em desenvolvimento)
- 🔄 **Feed de notícias** automatizado com tradução

### Para Clientes/Pais 👨‍👩‍👧
- ✅ **Dashboard personalizado** com progresso da criança
- ✅ **Biblioteca de conteúdo** organizada por tipo
- ✅ **Player de vídeo e áudio** integrado
- ✅ **Visualização de PDFs** no navegador
- ✅ **Relatórios do terapeuta** com evolução da criança
- ✅ **Estatísticas de uso** (tempo estudado, conteúdos vistos)
- 🔄 **Exercícios interativos** (em desenvolvimento)
- 🔄 **Feed de notícias** sobre autismo e fonoaudiologia

### Recursos Técnicos 🔧
- ✅ Autenticação simplificada (código alfanumérico)
- ✅ Armazenamento local de arquivos
- ✅ Banco de dados JSON (protótipo)
- ✅ API RESTful completa
- ✅ Design responsivo (mobile-first)
- ✅ Interface moderna e intuitiva

## 🛠️ Tecnologias

### Frontend
- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização moderna e responsiva
- **Lucide React** - Ícones elegantes

### Backend
- **Next.js API Routes** - API serverless
- **Node.js** - Runtime JavaScript
- **Sistema de arquivos** - Armazenamento de dados (JSON)

### Bibliotecas
- **date-fns** - Manipulação de datas
- **recharts** - Gráficos e visualizações
- **uuid** - Geração de IDs únicos

### Deploy (Recomendado)
- **Vercel** - Hospedagem gratuita para Next.js
- **Supabase** (futuro) - Banco de dados PostgreSQL gratuito

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Passo a Passo

1. **Navegue até o diretório do projeto**:
```bash
cd autism-therapy-platform
```

2. **Instale as dependências**:
```bash
npm install
```

3. **Crie os diretórios necessários**:
```bash
mkdir -p data public/uploads/{videos,audios,pdfs,images}
```

4. **Popule o banco com dados de teste** (opcional):
```bash
npx ts-node scripts/seed-data.ts
```

5. **Inicie o servidor de desenvolvimento**:
```bash
npm run dev
```

6. **Acesse a aplicação**:
```
http://localhost:3000
```

## 🚀 Uso

### Primeiro Acesso

#### Como Terapeuta:
1. Execute o script de dados de teste para criar uma conta
2. Use o código gerado (formato: `ABCD1234EF`)
3. Acesse o dashboard e comece a adicionar clientes

#### Como Cliente:
1. Receba o código de acesso do seu terapeuta
2. Digite o código na página inicial
3. Acesse seu conteúdo personalizado

### Adicionando Clientes

1. Faça login como terapeuta
2. Clique em "Novo Cliente"
3. Preencha os dados do responsável e da criança
4. Copie o código de acesso gerado
5. Compartilhe o código com o responsável

### Upload de Conteúdo

1. Acesse "Upload Conteúdo" no dashboard
2. Selecione o tipo (vídeo, áudio, PDF)
3. Escolha o arquivo
4. Preencha título, descrição e categoria
5. Selecione o cliente
6. Clique em "Upload"

### Gerando Relatórios

1. Acesse "Criar Relatório"
2. Selecione o cliente
3. Escreva o relatório (suporta Markdown)
4. Defina o período
5. Salve

## 📁 Estrutura do Projeto

```
autism-therapy-platform/
├── app/                          # Páginas Next.js (App Router)
│   ├── api/                      # API Routes
│   │   ├── auth/                 # Autenticação
│   │   ├── clients/              # Gerenciamento de clientes
│   │   ├── content/              # Upload e gerenciamento de conteúdo
│   │   ├── progress/             # Tracking de progresso
│   │   ├── reports/              # Relatórios
│   │   └── statistics/           # Analytics
│   ├── therapist/                # Área do terapeuta
│   │   ├── dashboard/            # Dashboard principal
│   │   └── clients/              # Gerenciamento de clientes
│   ├── client/                   # Área do cliente/pais
│   │   └── dashboard/            # Dashboard do cliente
│   └── page.tsx                  # Página de login
├── components/                   # Componentes React
│   └── shared/                   # Componentes compartilhados
├── lib/                          # Lógica de negócio
│   ├── db/                       # Camada de dados
│   ├── auth/                     # Autenticação
│   ├── utils/                    # Utilitários
│   └── types.ts                  # TypeScript types
├── data/                         # Banco de dados JSON
├── public/                       # Arquivos estáticos
├── scripts/                      # Scripts utilitários
└── README.md                     # Esta documentação
```

## 💰 Modelo de Negócio

### Monetização
- **Assinatura Mensal**: Pais pagam mensalidade ao terapeuta
- **PayPal Integration**: Pagamentos automatizados
- **Planos Flexíveis**: Terapeuta define o valor

### Escalabilidade
- **Gratuito**: Vercel + Supabase (até 500MB)
- **Crescimento**:
  - Supabase Pro ($25/mês) - 8GB de dados
  - AWS S3 para uploads grandes
- **Empresarial**: Servidor dedicado para 1000+ clientes

## 🔒 Segurança

- ✅ Códigos de acesso únicos por usuário
- ✅ Sem senhas para simplificar acesso dos pais
- ✅ Terapeuta pode bloquear/desbloquear clientes
- ✅ Terapeuta pode regenerar códigos de acesso
- 🔄 HTTPS obrigatório em produção (Vercel fornece)

## 🔄 Roadmap

### Fase 1 - MVP ✅ (CONCLUÍDO)
- [x] Sistema de autenticação
- [x] Dashboard terapeuta e cliente
- [x] Upload de conteúdo
- [x] Gerenciamento de clientes
- [x] Relatórios básicos
- [x] Analytics básico

### Fase 2 - Melhorias 🔄 (PRÓXIMA)
- [ ] Feed de notícias automatizado
- [ ] Integração PayPal
- [ ] Exercícios interativos
- [ ] Player de vídeo avançado
- [ ] Notificações push
- [ ] App mobile (React Native)

### Fase 3 - Expansão 📅 (PLANEJADO)
- [ ] Migração para Supabase
- [ ] Integração com Google Drive
- [ ] Videochamadas integradas
- [ ] Comunidade de pais
- [ ] Marketplace de conteúdo
- [ ] IA para recomendações personalizadas

### Fase 4 - Especialização 🎯 (FUTURO)
- [ ] Módulo para gagueira
- [ ] Módulo para atraso na fala
- [ ] Módulo para disfagia
- [ ] Gamificação
- [ ] Certificados de conclusão

---

## 🚀 Quick Start para Testes

```bash
# Instalar dependências
npm install

# Criar dados de teste
npx ts-node scripts/seed-data.ts

# Iniciar servidor
npm run dev

# Acessar http://localhost:3000
# Use os códigos gerados pelo script
```

---

**Desenvolvido com ❤️ para ajudar famílias e terapeutas**
