# Patriarca Barbearia — site conceito vivo

Projeto de prospecção criado para apresentar uma experiência digital completa para a
Patriarca Barbearia, de Estância Velha/RS. Não é um HTML estático: é uma aplicação
React com estado, lógica de horários em tempo real e agendamento interativo que monta
a mensagem final para o WhatsApp da barbearia.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Motion (Framer Motion)
- Lucide React

## Experiência

- Status ao vivo de funcionamento no fuso `America/Sao_Paulo`
- Hero editorial com parallax de mouse e scroll
- Serviços selecionáveis com estado compartilhado
- Explorador animado de estilos
- Agendamento em etapas: serviço, dia, horário e nome opcional
- Resumo em formato de ticket e mensagem pronta para o WhatsApp
- Menu mobile animado, botão flutuante e micro-interações
- Suporte a `prefers-reduced-motion`

## Conteúdo e limites do conceito

Os dados públicos usados foram verificados em 14/12/2026: mais de 8 anos de casa,
nota 5,0 no Google com 35 avaliações, horários, serviços, Instagram, WhatsApp e a
loja Use Patriarca.

Preços não são exibidos porque não estavam publicados. O número do endereço também
não é afirmado porque as fontes públicas divergiam. Os horários escolhidos no site
são preferências do cliente; a disponibilidade final precisa ser confirmada pela
barbearia no WhatsApp.

## Rodar localmente

```bash
npm install
npm run dev
```

## Validar

```bash
npm run lint
npm run typecheck
npm run build
```

## Autoria e remoção (nota do autor)

Projeto de autoria de **Lucas Bohrer** — esboço conceito de prospecção.
Uso comercial somente mediante contrato (ver `LICENSE`).

Camadas de identificação de autoria, para remover quando o cliente fechar:

1. **Canvas diagonal + selo fixo** — `components/SurfaceFinish.tsx`
   (importado em `app/layout.tsx`). Remover o componente e o import.
2. **Meta tags de autor/copyright** — campo `authors`/`creator`/`other`
   em `app/layout.tsx`.
3. **Assinatura no console** — `console.log` dentro de
   `components/SurfaceFinish.tsx` (some junto com o item 1).
4. **Atributo discreto** — `data-conceito="lucas-bohrer"` no `<body>`
   em `app/layout.tsx`.
5. **Comentários de autoria** — topo de `app/layout.tsx`, `app/page.tsx`,
   `components/Experience.tsx`, `components/Hero.tsx`, `data/site.ts`
   e `lib/hours.ts`.
6. **LICENSE** — arquivo na raiz do repo; substituir pela licença do
   contrato fechado.
