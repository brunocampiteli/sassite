# Landing Page SaaS - Completo

SaaS para criação automática de landing pages usando IA (OpenAI GPT-4).

## 🚀 Funcionalidades

- ✅ Formulário completo para dados do negócio
- ✅ Geração de landing page com IA (OpenAI GPT-4)
- ✅ Preview em tempo real do site gerado
- ✅ Download do HTML completo
- ✅ Design responsivo e moderno
- ✅ Suporte a múltiplas categorias de negócio
- ✅ Integração com redes sociais e contatos

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Conta na OpenAI com API Key

## 🔧 Instalação

1. **Instale o Node.js** (se ainda não tiver):
   - Baixe em: https://nodejs.org/
   - Versão recomendada: 18.x ou superior

2. **Instale as dependências**:
```bash
npm install
```

3. **Configure a API Key da OpenAI**:
   - Crie um arquivo `.env.local` na raiz do projeto
   - Adicione sua chave da OpenAI:
```
OPENAI_API_KEY=sk-sua-chave-aqui
```

   - Para obter sua chave: https://platform.openai.com/api-keys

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
