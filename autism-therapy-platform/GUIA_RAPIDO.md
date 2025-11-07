# 🚀 Guia Rápido de Início

## Instalação em 3 Passos

### 1️⃣ Instalar Dependências
```bash
npm install
```

### 2️⃣ Criar Diretórios
```bash
mkdir -p data public/uploads/{videos,audios,pdfs,images}
```

### 3️⃣ Iniciar Aplicação
```bash
npm run dev
```

**Acesse:** http://localhost:3000

---

## 🎯 Como Testar (Modo Desenvolvimento)

### Opção 1: Com Dados de Teste

Execute o script para criar contas de demonstração:

```bash
npx ts-node scripts/seed-data.ts
```

O script criará:
- 1 terapeuta
- 3 clientes
- Conteúdos de exemplo
- Relatórios de exemplo
- Notícias de exemplo

**Anote os códigos de acesso exibidos no terminal!**

### Opção 2: Criar Manualmente

#### Como Terapeuta:

1. Não há página de cadastro (por segurança)
2. Use o console do Node.js para criar a primeira conta:

```javascript
// Abra: node
import { createTherapistAccount } from './lib/auth/index.ts';

const { therapist, accessCode } = createTherapistAccount({
  name: 'Seu Nome',
  email: 'seu@email.com',
  specialty: 'Fonoaudiologia'
});

console.log('Código de Acesso:', accessCode);
```

3. Ou modifique o script `seed-data.ts` com seus dados

---

## 🔑 Fluxo de Uso

### 1. Login do Terapeuta
- Acesse http://localhost:3000
- Digite o código do terapeuta
- Você será redirecionado para `/therapist/dashboard`

### 2. Adicionar Cliente
- No dashboard, clique em "Novo Cliente"
- Preencha: nome do responsável, nome da criança, idade
- **Copie o código gerado** e compartilhe com o responsável

### 3. Upload de Conteúdo
- Clique em "Upload Conteúdo"
- Selecione o tipo (vídeo/áudio/PDF)
- Escolha o arquivo
- Preencha informações
- Selecione o cliente
- Clique em "Upload"

### 4. Login do Cliente
- Cliente acessa http://localhost:3000
- Digite o código recebido do terapeuta
- Você será redirecionado para `/client/dashboard`

### 5. Visualizar Conteúdo
- Cliente vê conteúdo personalizado
- Pode assistir vídeos, ouvir áudios, ler PDFs
- Progresso é registrado automaticamente

---

## 📊 Recursos Disponíveis

### Para Terapeuta
✅ Dashboard com métricas
✅ Gerenciar clientes (adicionar, editar, bloquear)
✅ Upload de conteúdo
✅ Ver progresso de cada cliente
✅ Criar relatórios
✅ Gerar novos códigos de acesso

### Para Cliente
✅ Dashboard personalizado
✅ Biblioteca de conteúdo
✅ Visualizar vídeos/áudios/PDFs
✅ Ver estatísticas de progresso
✅ Ler relatórios do terapeuta

---

## 🎨 Personalizando

### Mudar Cores
Edite `app/globals.css` ou use classes Tailwind

### Adicionar Logo
Coloque seu logo em `public/logo.png`
Edite `app/page.tsx` para usar

### Textos e Mensagens
Todos os textos estão nos componentes React
Busque e edite conforme necessário

---

## 🐛 Solução de Problemas

### Erro: "Cannot find module"
```bash
npm install
```

### Erro: "ENOENT: no such file or directory"
```bash
mkdir -p data public/uploads/{videos,audios,pdfs,images}
```

### Erro: "Port 3000 already in use"
```bash
# Pare o processo na porta 3000
kill -9 $(lsof -ti:3000)

# Ou use outra porta
PORT=3001 npm run dev
```

### Banco de Dados não atualiza
Delete a pasta `data` e execute o seed novamente:
```bash
rm -rf data
npx ts-node scripts/seed-data.ts
```

---

## 🚢 Deploy em Produção

### Vercel (Recomendado - Gratuito)

1. Crie conta em https://vercel.com
2. Conecte seu repositório GitHub
3. Configure:
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Deploy!

**IMPORTANTE:** Em produção, migre para um banco real (Supabase)

### Outras Opções
- Netlify
- Railway
- Render
- AWS Amplify

---

## 💡 Dicas

### Performance
- Otimize imagens antes do upload
- Use vídeos em MP4 (melhor compatibilidade)
- Limite tamanho de PDFs (max 50MB)

### Segurança
- Use HTTPS em produção (Vercel fornece)
- Não compartilhe códigos publicamente
- Faça backup regular da pasta `data`

### Experiência do Usuário
- Teste em dispositivos móveis
- Use nomes descritivos para conteúdos
- Organize por categorias claras
- Crie relatórios semanalmente

---

## 📞 Precisa de Ajuda?

- 📖 Leia o README.md completo
- 🔍 Verifique a estrutura do projeto
- 💬 Consulte a documentação do Next.js
- 🐛 Verifique os logs do terminal

---

**Bom trabalho! 🎉**

Este é um MVP pronto para testes. Adicione funcionalidades conforme necessário.
