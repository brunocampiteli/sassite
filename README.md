# Landing Page SaaS - Completo

SaaS completa para criação automática de landing pages usando IA (OpenAI GPT-4) com autenticação, banco de dados e gerenciamento de sites.

## 🚀 Funcionalidades

### ✅ Implementadas
- ✅ Formulário completo para dados do negócio
- ✅ Geração de landing page com IA (OpenAI GPT-4)
- ✅ Preview em tempo real do site gerado
- ✅ Download do HTML completo
- ✅ Design responsivo e moderno
- ✅ **Autenticação completa (Email/Senha + Google OAuth)**
- ✅ **Banco de dados PostgreSQL (Supabase)**
- ✅ **Dashboard para gerenciar sites**
- ✅ **Sistema de salvamento automático**
- ✅ **CRUD completo de sites**

### 🔜 Próximas Features
- 🔜 Editor visual drag-and-drop
- 🔜 Sistema de pagamentos (Stripe)
- 🔜 Domínios personalizados
- 🔜 Analytics e métricas
- 🔜 Templates pré-definidos

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Conta na OpenAI com API Key
- Conta no Supabase (gratuita)

## 🔧 Instalação Rápida

### 1. Instale o Node.js
Baixe em: https://nodejs.org/ (versão 18 ou superior)

### 2. Clone/Baixe o projeto e instale dependências
```bash
npm install
```

### 3. Configure o Supabase (Banco de Dados)

**📖 Siga o guia completo:** [SUPABASE.md](./SUPABASE.md)

**Resumo rápido:**
1. Acesse https://supabase.com e crie um projeto
2. Copie a Connection String (Database URL)
3. Adicione no arquivo `.env.local`

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# OpenAI (obtenha em: https://platform.openai.com/api-keys)
OPENAI_API_KEY=sk-sua-chave-aqui

# Supabase Database (veja SUPABASE.md)
DATABASE_URL=postgresql://postgres:senha@db.xxx.supabase.co:5432/postgres

# NextAuth (gere com: openssl rand -base64 32)
NEXTAUTH_SECRET=string_aleatoria_segura
NEXTAUTH_URL=http://localhost:3000

# Google OAuth (opcional)
GOOGLE_CLIENT_ID=seu_google_client_id
GOOGLE_CLIENT_SECRET=seu_google_client_secret
```

### 5. Criar as tabelas no banco

```bash
npx prisma generate
npx prisma db push
```

### 6. Rodar o projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

## 📚 Guias Detalhados

- **[SUPABASE.md](./SUPABASE.md)** - Como configurar o banco de dados
- **[DEPLOY.md](./DEPLOY.md)** - Como fazer deploy na Vercel

## 🌐 Deploy na Vercel

**📖 Guia completo:** [DEPLOY.md](./DEPLOY.md)

**Resumo:**
1. Suba o código para o GitHub
2. Conecte o repositório na Vercel
3. Configure as variáveis de ambiente
4. Deploy automático! 🎉

## 🏃 Como Executar

### Desenvolvimento Local

```bash
npm run dev
```

Acesse: http://localhost:3000

### Build para Produção

```bash
npm run build
npm start
```

## 🌐 Deploy na Vercel

1. **Instale a Vercel CLI**:
```bash
npm install -g vercel
```

2. **Faça login na Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

4. **Configure a variável de ambiente na Vercel**:
   - Acesse: https://vercel.com/dashboard
   - Vá em Settings > Environment Variables
   - Adicione: `OPENAI_API_KEY` com sua chave

5. **Deploy em produção**:
```bash
vercel --prod
```

## 💰 Modelo de Negócio Sugerido

- **Setup Inicial**: R$ 97 - R$ 297
- **Hospedagem Mensal**: R$ 29 - R$ 79/mês
- **Domínio Próprio**: +R$ 20 - R$ 40/mês

## 🛠️ Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **OpenAI GPT-4** - Geração de conteúdo
- **React Icons** - Ícones
- **Vercel** - Hospedagem

## 📝 Próximos Passos

- [ ] Sistema de autenticação de usuários
- [ ] Banco de dados para salvar sites gerados
- [ ] Editor visual drag-and-drop
- [ ] Sistema de pagamentos (Stripe/Mercado Pago)
- [ ] Gerenciamento de domínios personalizados
- [ ] Dashboard de analytics
- [ ] Templates pré-definidos
- [ ] Exportação para WordPress/Webflow

## 📄 Licença

MIT
