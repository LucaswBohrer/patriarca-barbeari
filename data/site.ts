/**
 * Autoria: Lucas Bohrer (2026) — esboço conceito de prospecção.
 * Uso comercial somente mediante contrato com o autor.
 */
export const business = {
  name: "Patriarca Barbearia",
  city: "Estância Velha",
  state: "RS",
  instagram: "https://www.instagram.com/patriarcabarbeariaoficial/",
  instagramHandle: "@patriarcabarbeariaoficial",
  storeInstagram: "https://www.instagram.com/usepatriarca/",
  storeHandle: "@usepatriarca",
  whatsappNumber: "5551996986499",
  whatsappDisplay: "(51) 99698-6499",
} as const;

export type Service = {
  id: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  detail: string;
};

export const services: Service[] = [
  {
    id: "corte",
    code: "01",
    name: "Corte e degradê",
    shortName: "Corte / degradê",
    description: "Low, mid, high ou taper — a altura do degradê entra na conversa antes da máquina.",
    detail: "Do clássico ao fade marcado, com acabamento na régua.",
  },
  {
    id: "barba",
    code: "02",
    name: "Barba alinhada",
    shortName: "Barba",
    description: "Desenho limpo e barba esculpida para acompanhar o formato do rosto.",
    detail: "Alinhamento, volume e acabamento sem perder a identidade.",
  },
  {
    id: "combo",
    code: "03",
    name: "Combo cabelo + barba",
    shortName: "Combo cabelo + barba",
    description: "O ritual completo numa sentada só: corte, degradê e barba no mesmo padrão.",
    detail: "Para sair da cadeira com tudo resolvido.",
  },
  {
    id: "freestyle",
    code: "04",
    name: "Freestyle",
    shortName: "Freestyle",
    description: "Desenho e personalidade para quem não quer passar despercebido.",
    detail: "A ideia nasce na conversa e ganha forma no corte.",
  },
  {
    id: "infantil",
    code: "05",
    name: "Corte infantil",
    shortName: "Corte infantil",
    description: "A nova geração também tem lugar na cadeira da Patriarca.",
    detail: "Estilo desde cedo, no ritmo de cada criança.",
  },
];

export type HairStyle = {
  id: string;
  name: string;
  family: string;
  description: string;
  signal: string;
  fade: number;
  transition: string;
  maintenance: string;
  bestFor: string;
};

export const hairStyles: HairStyle[] = [
  {
    id: "low-fade",
    name: "Low fade",
    family: "Degradê baixo",
    description: "A transição começa perto da nuca e das costeletas. Discreto de longe, preciso de perto.",
    signal: "Presença sem exagero",
    fade: 24,
    transition: "Baixa, perto da nuca",
    maintenance: "A cada 2–3 semanas",
    bestFor: "Quem quer discrição com acabamento limpo",
  },
  {
    id: "mid-fade",
    name: "Mid fade",
    family: "Degradê médio",
    description: "O equilíbrio da casa: contraste visível, topo com liberdade e leitura limpa de qualquer ângulo.",
    signal: "O clássico contemporâneo",
    fade: 46,
    transition: "Média, na altura das têmporas",
    maintenance: "A cada 2 semanas",
    bestFor: "Quase todo formato de rosto",
  },
  {
    id: "high-fade",
    name: "High fade",
    family: "Degradê alto",
    description: "Laterais bem altas e topo em evidência. É o corte que entra na sala antes de você falar.",
    signal: "Contraste máximo",
    fade: 70,
    transition: "Alta, acima das têmporas",
    maintenance: "A cada 1–2 semanas",
    bestFor: "Quem quer contraste e topo em evidência",
  },
  {
    id: "taper",
    name: "Taper fade",
    family: "Acabamento natural",
    description: "Só as bordas recebem o degradê. O restante mantém volume, textura e movimento natural.",
    signal: "Limpo sem parecer forçado",
    fade: 18,
    transition: "Só nas bordas e costeletas",
    maintenance: "A cada 3–4 semanas",
    bestFor: "Quem mantém volume e textura natural",
  },
  {
    id: "flat-top",
    name: "Flat top",
    family: "Geometria",
    description: "Topo reto, laterais firmes e uma silhueta que não aceita meio-termo.",
    signal: "Arquitetura na cabeça",
    fade: 58,
    transition: "Laterais firmes, topo reto",
    maintenance: "A cada 2 semanas",
    bestFor: "Quem gosta de geometria e presença",
  },
  {
    id: "mullet",
    name: "Mullet",
    family: "Comprimento atrás",
    description: "Frente controlada, nuca com presença. Um clássico que voltou sabendo exatamente o que quer.",
    signal: "Atitude com memória",
    fade: 34,
    transition: "Frente controlada, nuca longa",
    maintenance: "A cada 3 semanas",
    bestFor: "Quem quer atitude com referência clássica",
  },
  {
    id: "moicano",
    name: "Moicano",
    family: "Crista central",
    description: "Laterais enxutas e uma linha central que conduz o olhar. Direto, forte, sem ruído.",
    signal: "Uma linha. Nenhuma dúvida.",
    fade: 82,
    transition: "Laterais enxutas, crista central",
    maintenance: "A cada 1–2 semanas",
    bestFor: "Quem quer uma linha forte e direta",
  },
];

export const storeItems = [
  "Camisetas",
  "Óculos",
  "Colares",
  "Pulseiras",
  "Acessórios",
] as const;
