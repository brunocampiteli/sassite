import { BusinessData } from '@/types';

export function generatePrompt(data: BusinessData): string {
  return `Você é um expert em web design e desenvolvimento. Crie uma landing page moderna, profissional e responsiva para o seguinte negócio:

INFORMAÇÕES DO NEGÓCIO:
- Nome: ${data.name}
- Ramo: ${data.category}
${data.description ? `- Descrição: ${data.description}` : ''}
${data.email ? `- Email: ${data.email}` : ''}
${data.phone ? `- Telefone: ${data.phone}` : ''}
${data.whatsapp ? `- WhatsApp: ${data.whatsapp}` : ''}
${data.address ? `- Endereço: ${data.address}` : ''}
${data.instagram ? `- Instagram: ${data.instagram}` : ''}
${data.facebook ? `- Facebook: ${data.facebook}` : ''}
${data.linkedin ? `- LinkedIn: ${data.linkedin}` : ''}

REQUISITOS:
1. Design moderno e profissional com gradientes e sombras suaves
2. Totalmente responsivo (mobile-first)
3. Seções: Hero, Sobre, Serviços/Produtos, Contato
4. Botão de WhatsApp flutuante (se fornecido)
5. Cores que combinem com o ramo de atividade
6. Ícones e elementos visuais relevantes
7. Call-to-actions claros
8. Footer com informações de contato e redes sociais

IMPORTANTE:
- Use apenas HTML e CSS inline (sem JavaScript)
- Use fontes do Google Fonts
- Use ícones SVG ou Unicode
- Cores harmoniosas e profissionais
- Espaçamentos generosos
- Animações CSS sutis

Retorne APENAS um objeto JSON no seguinte formato (sem markdown, sem explicações):
{
  "html": "código HTML completo aqui",
  "css": "código CSS completo aqui"
}`;
}
