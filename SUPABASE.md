# 🐘 Configuração do Supabase (PostgreSQL)

## Passo 1: Criar Projeto no Supabase

1. **Acesse https://supabase.com**
2. **Clique em "Start your project"**
3. **Faça login** (pode usar GitHub)
4. **Clique em "New Project"**
5. **Preencha:**
   - Name: `landing-page-saas`
   - Database Password: (crie uma senha forte e **SALVE**)
   - Region: escolha a mais próxima (ex: South America - São Paulo)
6. **Clique em "Create new project"**
7. **Aguarde 2-3 minutos** enquanto o banco é criado

## Passo 2: Obter a Connection String

1. No dashboard do Supabase, vá em **Settings** (ícone de engrenagem)
2. Clique em **Database**
3. Role até **Connection string**
4. Selecione a aba **URI**
5. Copie a string que começa com `postgresql://postgres:[YOUR-PASSWORD]@...`
6. **IMPORTANTE:** Substitua `[YOUR-PASSWORD]` pela senha que você criou

Exemplo:
```
postgresql://postgres:SuaSenhaAqui@db.abcdefghijk.supabase.co:5432/postgres
```

## Passo 3: Configurar no Projeto

1. **Abra o arquivo `.env.local`** (ou crie se não existir)
2. **Adicione a connection string:**

```env
DATABASE_URL=postgresql://postgres:SuaSenhaAqui@db.abcdefghijk.supabase.co:5432/postgres
```

## Passo 4: Criar as Tabelas no Banco

Execute no terminal:

```bash
# Gerar Prisma Client
npx prisma generate

# Criar as tabelas no Supabase
npx prisma db push
```

Você verá algo como:
```
✔ Generated Prisma Client
Your database is now in sync with your Prisma schema.
✔ Created 6 tables
```

## Passo 5: (Opcional) Visualizar o Banco

### Opção A: Supabase Table Editor
1. No dashboard do Supabase
2. Clique em **Table Editor**
3. Veja todas as tabelas criadas

### Opção B: Prisma Studio
```bash
npx prisma studio
```
Abre em http://localhost:5555

## ✅ Pronto!

Agora seu projeto está conectado ao Supabase! 🎉

## 🔄 Para Deploy na Vercel

Quando fizer deploy na Vercel, adicione a variável de ambiente:

1. Dashboard Vercel > Seu Projeto > Settings > Environment Variables
2. Adicione:
   - **Key:** `DATABASE_URL`
   - **Value:** sua connection string do Supabase
3. Redeploy o projeto

## 🆘 Problemas Comuns

**Erro: "Can't reach database server"**
- Verifique se a senha está correta na connection string
- Certifique-se que não há espaços extras

**Erro: "SSL connection required"**
- Adicione `?sslmode=require` no final da URL:
```
DATABASE_URL=postgresql://postgres:senha@db.xxx.supabase.co:5432/postgres?sslmode=require
```

**Erro: "Prisma Client not generated"**
- Execute: `npx prisma generate`

## 📊 Limites do Plano Gratuito Supabase

- ✅ 500 MB de banco de dados
- ✅ 1 GB de storage
- ✅ 2 GB de transferência
- ✅ 50.000 usuários ativos mensais
- ✅ Mais que suficiente para começar!

## 🚀 Próximos Passos

Depois de configurar o Supabase:

1. Execute `npm install` (se ainda não executou)
2. Execute `npx prisma db push`
3. Execute `npm run dev`
4. Acesse http://localhost:3000
5. Crie uma conta e teste!
