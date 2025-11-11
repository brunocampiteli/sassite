# 🚀 Como Subir para o GitHub e Deploy na Vercel

## Passo 1: Inicializar Git e Subir para GitHub

```bash
# Inicializar repositório Git
git init

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "Initial commit: Landing Page SaaS completa"

# Criar repositório no GitHub (vá em github.com e crie um novo repositório)
# Depois conecte o repositório local com o remoto:
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git

# Enviar código para o GitHub
git branch -M main
git push -u origin main
```

## Passo 2: Deploy na Vercel

### Opção A: Via Interface Web (Mais Fácil)

1. Acesse https://vercel.com
2. Faça login com sua conta GitHub
3. Clique em "Add New Project"
4. Selecione seu repositório
5. Configure as variáveis de ambiente:
   - `OPENAI_API_KEY` = sua chave da OpenAI
   - `NEXTAUTH_SECRET` = string aleatória (gere com: `openssl rand -base64 32`)
   - `NEXTAUTH_URL` = https://seu-projeto.vercel.app
   - `DATABASE_URL` = (será configurado no próximo passo)
6. Clique em "Deploy"

### Opção B: Via CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Login na Vercel
vercel login

# Deploy
vercel

# Seguir as instruções no terminal
```

## Passo 3: Configurar Banco de Dados (Vercel Postgres)

1. No dashboard da Vercel, vá em "Storage"
2. Clique em "Create Database"
3. Selecione "Postgres"
4. Escolha a região mais próxima
5. Clique em "Create"
6. Copie a variável `POSTGRES_PRISMA_URL`
7. Vá em "Settings" > "Environment Variables"
8. Adicione/Atualize:
   - `DATABASE_URL` = valor copiado do Postgres

## Passo 4: Executar Migrations no Banco

```bash
# Conectar ao banco da Vercel
vercel env pull .env.local

# Executar migrations
npx prisma db push

# Ou se preferir usar migrations:
npx prisma migrate deploy
```

## Passo 5: Configurar Google OAuth (Opcional)

1. Acesse https://console.cloud.google.com/
2. Crie um novo projeto
3. Ative a "Google+ API"
4. Vá em "Credentials" > "Create Credentials" > "OAuth 2.0 Client ID"
5. Configure:
   - Application type: Web application
   - Authorized redirect URIs: `https://seu-projeto.vercel.app/api/auth/callback/google`
6. Copie Client ID e Client Secret
7. Adicione nas variáveis de ambiente da Vercel:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`

## Passo 6: Testar o Deploy

1. Acesse sua URL da Vercel
2. Teste criar uma conta
3. Teste gerar uma landing page
4. Verifique o dashboard

## 🔄 Atualizações Futuras

Sempre que fizer mudanças no código:

```bash
git add .
git commit -m "Descrição das mudanças"
git push
```

A Vercel fará deploy automático! 🎉

## 📝 Checklist Final

- [ ] Código no GitHub
- [ ] Deploy na Vercel funcionando
- [ ] Banco de dados configurado
- [ ] Variáveis de ambiente configuradas
- [ ] OpenAI API Key funcionando
- [ ] Autenticação funcionando
- [ ] Sites sendo salvos no banco
- [ ] Dashboard acessível

## 🆘 Problemas Comuns

**Deploy falhou:**
- Verifique os logs na Vercel
- Certifique-se que todas as variáveis de ambiente estão configuradas

**Banco de dados não conecta:**
- Verifique se executou `npx prisma db push`
- Confirme que a `DATABASE_URL` está correta

**OpenAI não funciona:**
- Verifique se tem créditos na conta OpenAI
- Confirme que a API Key está correta

**Autenticação não funciona:**
- Verifique se `NEXTAUTH_URL` está correto
- Confirme que `NEXTAUTH_SECRET` está configurado
