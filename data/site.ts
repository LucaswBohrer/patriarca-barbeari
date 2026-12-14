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
  silhouette: string;
  fade: number;
};

export const hairStyles: HairStyle[] = [
  {
    id: "low-fade",
    name: "Low fade",
    family: "Degradê baixo",
    description: "A transição começa perto da nuca e das costeletas. Discreto de longe, preciso de perto.",
    signal: "Presença sem exagero",
    silhouette: "M74 188 C66 112 96 48 166 42 C238 48 270 104 258 188 L232 188 C238 132 224 92 166 88 C110 92 96 132 102 188 Z",
    fade: 24,
  },
  {
    id: "mid-fade",
    name: "Mid fade",
    family: "Degradê médio",
    description: "O equilíbrio da casa: contraste visível, topo com liberdade e leitura limpa de qualquer ângulo.",
    signal: "O clássico contemporâneo",
    silhouette: "M72 190 C62 96 98 38 168 36 C240 40 272 96 260 190 L230 190 C238 116 222 76 166 74 C112 76 96 118 104 190 Z",
    fade: 46,
  },
  {
    id: "high-fade",
    name: "High fade",
    family: "Degradê alto",
    description: "Laterais bem altas e topo em evidência. É o corte que entra na sala antes de você falar.",
    signal: "Contraste máximo",
    silhouette: "M78 190 C72 82 104 28 168 28 C234 30 264 82 256 190 L226 190 C232 100 218 58 166 58 C116 60 102 104 108 190 Z",
    fade: 70,
  },
  {
    id: "taper",
    name: "Taper fade",
    family: "Acabamento natural",
    description: "Só as bordas recebem o degradê. O restante mantém volume, textura e movimento natural.",
    signal: "Limpo sem parecer forçado",
    silhouette: "M70 190 C58 104 92 42 166 40 C242 44 274 104 262 190 L234 190 C240 140 226 102 166 100 C108 102 94 142 100 190 Z",
    fade: 18,
  },
  {
    id: "flat-top",
    name: "Flat top",
    family: "Geometria",
    description: "Topo reto, laterais firmes e uma silhueta que não aceita meio-termo.",
    signal: "Arquitetura na cabeça",
    silhouette: "M82 190 L94 62 L238 62 L252 190 L224 190 L218 96 L114 96 L108 190 Z",
    fade: 58,
  },
  {
    id: "mullet",
    name: "Mullet",
    family: "Comprimento atrás",
    description: "Frente controlada, nuca com presença. Um clássico que voltou sabendo exatamente o que quer.",
    signal: "Atitude com memória",
    silhouette: "M72 218 C58 104 94 40 166 38 C240 42 272 102 260 218 L226 218 C236 128 220 82 166 80 C112 82 96 130 106 218 Z",
    fade: 34,
  },
  {
    id: "moicano",
    name: "Moicano",
    family: "Crista central",
    description: "Laterais enxutas e uma linha central que conduz o olhar. Direto, forte, sem ruído.",
    signal: "Uma linha. Nenhuma dúvida.",
    silhouette: "M104 190 C112 92 132 24 166 18 C202 26 222 94 230 190 L202 190 C198 116 188 72 166 68 C144 72 134 118 132 190 Z",
    fade: 82,
  },
];

export const storeItems = [
  "Camisetas",
  "Óculos",
  "Colares",
  "Pulseiras",
  "Acessórios",
] as const;
