export const brand = {
  name: 'Kondar',
  tagline: 'Seja encontrado. Seja escolhido.',
  productLine: 'Locus — presença e performance local',
} as const;

export const contact = {
  email: 'contato@kondar.com.br',
  phoneDisplay: '(71) 99125-2935',
} as const;

export const waMessages = {
  diagnostico: 'Olá! Quero um diagnóstico do meu perfil no Google (Locus Score).',
  start: 'Olá! Tenho interesse no plano Locus Start.',
  performance: 'Olá! Tenho interesse no plano Locus Performance.',
  authority: 'Olá! Tenho interesse no plano Locus Authority.',
  setup: 'Olá! Quero saber mais sobre a implantação (Locus Setup).',
  specialist: 'Olá! Quero falar com um especialista da Kondar.',
} as const;

export const navLinks = [
  { label: 'Locus', href: '#diagnostico-locus' },
  { label: 'Diagnóstico', href: '#score' },
  { label: 'Planos', href: '#planos' },
  { label: 'Dúvidas', href: '#faq' },
] as const;

export const footerNavLinks = [
  { label: 'Locus', href: '#diagnostico-locus' },
  { label: 'Diagnóstico', href: '#score' },
  { label: 'Planos', href: '#planos' },
  { label: 'Dúvidas', href: '#faq' },
  { label: 'Contato', href: '#contato' },
] as const;

export const hero = {
  titleLine1: 'Seu cliente está procurando no Google.',
  titleLine2: 'Sua empresa está pronta para ser escolhida?',
  subtitle:
    'A Kondar estrutura sua presença no Google para transformar pesquisas em ligações, rotas e contatos. Sem promessa de primeiro lugar: com método, diagnóstico e acompanhamento.',
  primaryCta: 'Quero meu diagnóstico',
  secondaryCta: 'Como funciona a Locus',
} as const;

export const diagnosis = {
  eyebrow: 'Metodologia Kondar',
  title: 'Ter um perfil no Google não é o mesmo que ser escolhido',
  support:
    'A Locus é a metodologia da Kondar para presença e performance local. Seja encontrado. Seja escolhido.',
  paragraph:
    'Muitas empresas já têm um Perfil da Empresa no Google e mesmo assim perdem oportunidades — porque o perfil está desatualizado, mal estruturado e sem acompanhamento.',
  label: 'O que costuma travar o resultado',
  blockers: [
    'Categorias e serviços mal cadastrados',
    'Descrição genérica e fotos antigas',
    'Avaliações sem resposta e sem processo de geração',
    'Nenhum acompanhamento de resultados',
  ],
  closing:
    'A Locus corrige a estrutura e transforma o perfil em canal comercial: mais visibilidade, mais confiança e mais oportunidades.',
} as const;

export const score = {
  eyebrow: 'Locus Score',
  title: 'Qual é o nível de maturidade da sua presença no Google?',
  text: 'O Locus Score avalia o perfil da sua empresa de 0\u00a0a\u00a0100 pontos em critérios de estrutura, reputação, conteúdo e conversão — e mostra exatamente onde estão as perdas.',
  criteriaLine:
    'Avaliamos informações, categorias, serviços, fotos, reputação, conteúdo local e conversão.',
  cta: 'Receber meu diagnóstico',
} as const;

type ScoreLevel = {
  range: string;
  name: string;
  highlight: boolean;
};

export const scoreLevels: ScoreLevel[] = [
  { range: '0–39', name: 'Crítico', highlight: false },
  { range: '40–59', name: 'Básico', highlight: false },
  { range: '60–79', name: 'Competitivo', highlight: false },
  { range: '80–94', name: 'Avançado', highlight: false },
  { range: '95–100', name: 'Referência Locus', highlight: true },
];

export const scoreMarkers = [0, 39, 59, 79, 94, 100] as const;

export const scoreSegments = [
  { grow: 39, tone: 'bg-scale-1' },
  { grow: 20, tone: 'bg-scale-2' },
  { grow: 20, tone: 'bg-scale-3' },
  { grow: 15, tone: 'bg-scale-4' },
  { grow: 6, tone: 'bg-accent' },
] as const;

export const howItWorks = {
  eyebrow: 'Como funciona',
  title: 'Da auditoria à performance',
} as const;

type Step = {
  number: string;
  name: string;
  description: string;
};

export const steps: Step[] = [
  {
    number: '01',
    name: 'Locus Audit',
    description: 'Auditoria do seu perfil e dos concorrentes diretos.',
  },
  {
    number: '02',
    name: 'Locus Score',
    description: 'Pontuação de maturidade e definição de prioridades.',
  },
  {
    number: '03',
    name: 'Locus Setup',
    description: 'Correção de informações, categorias, serviços, fotos e conversão.',
  },
  {
    number: '04',
    name: 'Gestão recorrente',
    description: 'Avaliações, publicações, fotos e indicadores sob acompanhamento.',
  },
  {
    number: '05',
    name: 'Evolução',
    description: 'Comparação entre períodos e revisão contínua de prioridades.',
  },
];

type Plan = {
  id: 'start' | 'performance' | 'authority';
  name: string;
  indication: string;
  price: string;
  recommended: boolean;
  includes: string[];
  cta: string;
  waMessage: string;
};

export const plans: Plan[] = [
  {
    id: 'start',
    name: 'Locus Start',
    indication:
      'Indicado para pequenos negócios que precisam manter o perfil atualizado e bem apresentado.',
    price: '690',
    recommended: false,
    includes: [
      'Monitoramento do perfil',
      'Atualizações essenciais',
      '2 publicações por mês',
      'Até 4 fotos',
      'Resposta a até 15 avaliações',
      'Locus Score trimestral',
    ],
    cta: 'Quero o Start',
    waMessage: waMessages.start,
  },
  {
    id: 'performance',
    name: 'Locus Performance',
    indication:
      'Indicado para empresas que dependem do Google para gerar contatos, ligações, rotas, mensagens e visitas.',
    price: '1.190',
    recommended: true,
    includes: [
      'Gestão completa do perfil',
      '4 publicações por mês',
      'Resposta a até 40 avaliações',
      'Campanha de geração de avaliações',
      'Análise de concorrentes',
      'Locus Score e reunião mensais',
    ],
    cta: 'Escolher Performance',
    waMessage: waMessages.performance,
  },
  {
    id: 'authority',
    name: 'Locus Authority',
    indication:
      'Para empresas em mercados competitivos ou com grande volume de avaliações.',
    price: '1.890',
    recommended: false,
    includes: [
      '8 publicações por mês',
      'Resposta a até 100 avaliações',
      'Gestão avançada de reputação',
      'Análise de até 5 concorrentes',
      'Dashboard executivo',
      'Reunião estratégica',
    ],
    cta: 'Conhecer o Authority',
    waMessage: waMessages.authority,
  },
];

export const setup = {
  text: 'Todo novo cliente começa pelo Locus Setup: diagnóstico, Locus Score e reestruturação completa do perfil — a partir de R$\u00a01.490 por perfil.',
  cta: 'Solicitar implantação',
} as const;

export const beyond = {
  eyebrow: 'Kondar',
  title: 'Presença local é o começo',
  support:
    'Quando o Google já está estruturado, ampliamos o resultado com mídia, conteúdo e marca.',
  services: [
    'Google Ads',
    'Meta Ads',
    'Landing pages',
    'Branding e posicionamento',
    'Ensaio fotográfico',
    'Produção audiovisual',
  ],
  caseFrom: '58',
  caseTo: '88',
  caseText:
    'Evolução de um perfil já conhecido em um canal estruturado de reputação e oportunidades.',
  cta: 'Falar com a Kondar',
} as const;

type FaqItem = {
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    question: 'Google Business Profile é o mesmo que Google Meu Negócio?',
    answer:
      'Sim. Google Meu Negócio é o nome pelo qual a ferramenta ficou conhecida no Brasil; o nome oficial hoje é Google Business Profile.',
  },
  {
    question: 'Vocês garantem o primeiro lugar no Google?',
    answer:
      'Não existe garantia legítima de primeira posição. Trabalhamos os fatores que o Google considera: relevância, informações, reputação, conteúdo e experiência.',
  },
  {
    question: 'Quanto tempo leva para melhorar um perfil?',
    answer:
      'A implantação acontece nas primeiras semanas. A evolução de reputação e performance é contínua.',
  },
  {
    question: 'Vocês conseguem remover avaliações negativas?',
    answer:
      'Podemos analisar e denunciar avaliações que violem as políticas da plataforma, mas a remoção depende exclusivamente do Google.',
  },
  {
    question: 'A Kondar atende empresas fora de Salvador?',
    answer: 'Sim. A gestão é feita remotamente para empresas de qualquer região.',
  },
];

export const finalCta = {
  title: 'Seu próximo cliente pode estar pesquisando agora',
  subtitle:
    'Descubra como sua empresa aparece no Google e o que está sendo deixado para os concorrentes.',
  primaryCta: 'Receber meu Locus Score',
  secondaryCta: 'Falar com um especialista',
} as const;

export const footer = {
  seo: 'A Kondar é uma agência de marketing digital em Salvador especializada em Google Business Profile, Google Meu Negócio, SEO Local, gestão de avaliações, Google Ads, Meta Ads, criação de landing pages e produção audiovisual. Atendemos empresas de Salvador, Região Metropolitana e de outras regiões do Brasil.',
} as const;
