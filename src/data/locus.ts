export const brand = {
  name: 'Kondar',
  product: 'Locus',
  tagline: 'Seja encontrado. Seja escolhido.',
  productLine: 'Locus — presença e performance local',
} as const;

export const contact = {
  email: 'contato@kondar.com.br',
  phoneDisplay: '(71) 99125-2935',
} as const;

export const waMessages = {
  diagnostico: 'Olá! Quero um diagnóstico do meu perfil no Google (Locus Score).',
  estruturar: 'Olá! Quero estruturar o perfil da minha empresa no Google.',
  start: 'Olá! Tenho interesse no plano Locus Start.',
  performance: 'Olá! Tenho interesse no plano Locus Performance.',
  authority: 'Olá! Tenho interesse no plano Locus Authority.',
  setup: 'Olá! Quero saber mais sobre a implantação (Locus Setup).',
  services: 'Olá! Quero saber mais sobre os serviços complementares da Kondar.',
  cases: 'Olá! Quero ver cases da metodologia Locus.',
  specialist: 'Olá! Quero falar com um especialista da Kondar.',
} as const;

export const navLinks = [
  { label: 'Locus', href: '#locus' },
  { label: 'Diagnóstico', href: '#diagnostico' },
  { label: 'Planos', href: '#planos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const footerNavLinks = [
  { label: 'Locus', href: '#locus' },
  { label: 'Diagnóstico', href: '#diagnostico' },
  { label: 'Planos', href: '#planos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Cases', href: '#cases' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
] as const;

export const hero = {
  titleLine1: 'Seu cliente está procurando no Google.',
  titleLine2: 'Sua empresa está pronta para ser escolhida?',
  subtitle:
    'A Kondar é especialista em Google Business Profile, presença local e performance digital. Estruturamos sua presença no Google para aumentar visibilidade, fortalecer reputação e transformar pesquisas em contatos, ligações, rotas e oportunidades comerciais.',
  primaryCta: 'Quero um diagnóstico do meu perfil',
  secondaryCta: 'Conhecer a Locus',
  microcopy:
    'Diagnóstico estratégico de presença local para empresas, comércios e operações B2B.',
  context:
    'Google Business Profile · SEO Local · Gestão de avaliações · Google Ads e Meta Ads',
} as const;

export const problem = {
  title: 'Não basta ter um perfil no Google. Ele precisa trabalhar pelo seu negócio.',
  paragraphs: [
    'Muitas empresas já possuem um Perfil da Empresa no Google, mas continuam perdendo oportunidades por falta de estrutura, atualização, avaliações, conteúdo e acompanhamento.',
    'Quando alguém pesquisa pelo seu serviço, compara empresas e decide com quem entrar em contato, seu perfil pode ser o primeiro — ou o último — ponto de contato com sua marca.',
  ],
  label: 'Problemas mais comuns',
  closing: 'É exatamente nesse ponto que entra a Locus.',
} as const;

export const problems = [
  'Informações desatualizadas',
  'Categorias incorretas',
  'Poucos serviços cadastrados',
  'Descrição genérica',
  'Fotos antigas',
  'Avaliações sem resposta',
  'Baixa frequência de novas avaliações',
  'Ausência de publicações',
  'Canais de contato pouco eficientes',
  'Falta de acompanhamento dos resultados',
] as const;

export const method = {
  eyebrow: 'Metodologia Kondar',
  title: 'Locus — presença e performance local',
  tagline: 'Seja encontrado. Seja escolhido.',
  paragraphs: [
    'A Locus é a metodologia da Kondar especializada em Google Business Profile, reputação digital, SEO Local e performance para negócios locais.',
    'Analisamos, estruturamos e gerenciamos os principais elementos que influenciam a forma como sua empresa é apresentada no Google e no Google Maps.',
    'Nosso objetivo não é apenas melhorar a aparência do perfil. É transformar sua presença local em um ativo comercial.',
  ],
  cta: 'Descobrir meu Locus Score',
} as const;

export const score = {
  title: 'Qual é o nível de maturidade da sua presença no Google?',
  text: 'Criamos o Locus Score, uma metodologia de diagnóstico que avalia o perfil da empresa em uma escala de 0 a 100 pontos.',
  criteriaLabel: 'O que analisamos',
  classificationLabel: 'Classificação',
  cta: 'Receber meu diagnóstico',
} as const;

export const scoreCriteria = [
  'identidade e posicionamento',
  'completude das informações',
  'categorias',
  'serviços e produtos',
  'fotos e vídeos',
  'reputação',
  'gestão de avaliações',
  'conteúdo local',
  'conversão',
  'autoridade',
  'evolução contínua',
] as const;

export type ScoreLevel = {
  range: string;
  name: string;
  description: string;
  highlight: boolean;
};

export const scoreLevels: ScoreLevel[] = [
  {
    range: '0–39',
    name: 'Crítico',
    description: 'Perfil com falhas estruturais relevantes.',
    highlight: false,
  },
  {
    range: '40–59',
    name: 'Básico',
    description: 'Perfil funcional, mas com grande perda de oportunidades.',
    highlight: false,
  },
  {
    range: '60–79',
    name: 'Competitivo',
    description: 'Boa estrutura, com potencial significativo de evolução.',
    highlight: false,
  },
  {
    range: '80–94',
    name: 'Avançado',
    description: 'Presença local sólida e profissional.',
    highlight: false,
  },
  {
    range: '95–100',
    name: 'Referência Locus',
    description: 'Perfil altamente estruturado e gerenciado.',
    highlight: true,
  },
];

export type Benefit = {
  number: string;
  title: string;
  description: string;
};

export const benefits: Benefit[] = [
  {
    number: '01',
    title: 'Mais visibilidade',
    description:
      'Informações completas e coerentes ajudam o Google a compreender melhor o negócio e relacioná-lo a pesquisas relevantes.',
  },
  {
    number: '02',
    title: 'Mais confiança',
    description:
      'Fotos, informações profissionais e avaliações bem administradas aumentam a percepção de credibilidade.',
  },
  {
    number: '03',
    title: 'Mais oportunidades',
    description:
      'Organizamos os canais de contato para transformar pesquisas em ligações, acessos, mensagens, rotas e solicitações comerciais.',
  },
  {
    number: '04',
    title: 'Mais reputação',
    description:
      'Criamos processos para geração legítima de avaliações e respostas profissionais.',
  },
  {
    number: '05',
    title: 'Mais inteligência',
    description:
      'Acompanhamos indicadores e identificamos oportunidades de melhoria ao longo do tempo.',
  },
  {
    number: '06',
    title: 'Mais consistência',
    description:
      'Sua presença permanece atualizada, mesmo quando horários, serviços, equipes ou condições comerciais mudam.',
  },
];

export const howItWorks = {
  title: 'Da auditoria à performance',
  deliverablesLabel: 'O que a Locus entrega',
  cta: 'Quero estruturar meu perfil',
} as const;

export type Step = {
  number: number;
  name: string;
  description: string;
};

export const steps: Step[] = [
  {
    number: 1,
    name: 'Locus Audit',
    description: 'Realizamos uma auditoria completa do perfil e dos principais concorrentes.',
  },
  {
    number: 2,
    name: 'Locus Score',
    description: 'Atribuímos uma pontuação de maturidade e identificamos prioridades.',
  },
  {
    number: 3,
    name: 'Locus Setup',
    description:
      'Corrigimos informações, categorias, descrição, serviços, fotos, links e estrutura de conversão.',
  },
  {
    number: 4,
    name: 'Gestão recorrente',
    description: 'Monitoramos avaliações, publicações, fotos, informações e indicadores.',
  },
  {
    number: 5,
    name: 'Evolução',
    description:
      'Comparamos períodos, revisamos prioridades e buscamos melhorar continuamente a maturidade do perfil.',
  },
];

export type Deliverable = {
  title: string;
  description: string;
};

export const deliverables: Deliverable[] = [
  {
    title: 'Diagnóstico estratégico',
    description: 'Auditoria completa da presença local.',
  },
  {
    title: 'Locus Score',
    description: 'Pontuação de maturidade entre 0 e 100.',
  },
  {
    title: 'Otimização do perfil',
    description: 'Categorias, descrição, informações, horários e atributos.',
  },
  {
    title: 'Cadastro de serviços',
    description: 'Organização estratégica dos principais serviços e soluções.',
  },
  {
    title: 'Gestão de reputação',
    description: 'Monitoramento e respostas às avaliações.',
  },
  {
    title: 'Estratégia de avaliações',
    description: 'Link, QR Code, abordagem e processo de solicitação.',
  },
  {
    title: 'Conteúdo',
    description: 'Publicações recorrentes para manter o perfil atualizado.',
  },
  {
    title: 'Fotos e vídeos',
    description: 'Organização e atualização dos ativos visuais.',
  },
  {
    title: 'Conversão',
    description: 'Configuração de site, WhatsApp, telefone, formulários e rastreamento.',
  },
  {
    title: 'Concorrência',
    description: 'Monitoramento dos principais competidores.',
  },
  {
    title: 'Relatórios',
    description: 'Indicadores, recomendações e evolução do Locus Score.',
  },
];

export type Plan = {
  id: 'start' | 'performance' | 'authority';
  name: string;
  summary: string;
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
    summary: 'Presença local organizada e profissional.',
    indication:
      'Indicado para pequenos negócios que precisam manter o perfil atualizado e bem apresentado.',
    price: '690',
    recommended: false,
    includes: [
      'Monitoramento do perfil',
      'Atualizações essenciais',
      '2 publicações por mês',
      'Até 4 fotos publicadas',
      'Resposta a até 15 avaliações',
      'Atualização de serviços',
      'Relatório simplificado',
      'Locus Score trimestral',
    ],
    cta: 'Quero o Start',
    waMessage: waMessages.start,
  },
  {
    id: 'performance',
    name: 'Locus Performance',
    summary: 'Transforme presença local em oportunidades comerciais.',
    indication:
      'Indicado para empresas que dependem do Google para gerar contatos, ligações, rotas, mensagens e visitas.',
    price: '1.190',
    recommended: true,
    includes: [
      'Gestão completa do perfil',
      '4 publicações mensais',
      'Até 8 fotos',
      'Resposta a até 40 avaliações',
      'Campanha de geração de avaliações',
      'Atualização de serviços e produtos',
      'Análise de concorrentes',
      'Relatório estratégico',
      'Locus Score mensal',
      'Reunião mensal',
      'Suporte consultivo',
    ],
    cta: 'Escolher Performance',
    waMessage: waMessages.performance,
  },
  {
    id: 'authority',
    name: 'Locus Authority',
    summary: 'Reputação, autoridade e inteligência local.',
    indication:
      'Para empresas em mercados competitivos ou com grande volume de avaliações.',
    price: '1.890',
    recommended: false,
    includes: [
      '8 publicações mensais',
      'Até 15 fotos',
      'Resposta a até 100 avaliações',
      'Gestão avançada de reputação',
      'Classificação das avaliações',
      'Análise de até 5 concorrentes',
      'Dashboard executivo',
      'Locus Score mensal',
      'Reunião estratégica',
      'Suporte prioritário',
    ],
    cta: 'Conhecer o Authority',
    waMessage: waMessages.authority,
  },
];

export const setup = {
  title: 'Antes de gerenciar, é preciso estruturar.',
  text: 'Todo novo cliente passa por uma fase de implantação, o Locus Setup: diagnóstico inicial, Locus Score, revisão completa, categorias, descrição, serviços, produtos, imagens, avaliações, links, UTM, análise de concorrência e plano de ação.',
  price: 'A partir de R$ 1.490 por perfil',
  cta: 'Solicitar implantação',
} as const;

export const servicesIntro = {
  title: 'Presença local é o começo. Performance digital completa o resultado.',
  text: 'Quando identificamos oportunidades além do Google Business Profile, a Kondar possui uma estrutura completa para ampliar a performance da sua empresa.',
  cta: 'Falar sobre serviços complementares',
} as const;

export type Service = {
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    title: 'Landing pages',
    description:
      'Páginas desenvolvidas para campanhas de aquisição e geração de leads, integradas a Google Ads, Meta Ads, WhatsApp e formulários.',
  },
  {
    title: 'Google Ads',
    description:
      'Campanhas para alcançar pessoas que já estão pesquisando seus produtos ou serviços no Google, com planejamento, palavras-chave, gestão e otimização de conversões.',
  },
  {
    title: 'Meta Ads',
    description:
      'Campanhas no Instagram e Facebook para geração de demanda, leads, reconhecimento e remarketing.',
  },
  {
    title: 'Branding e posicionamento',
    description:
      'Estratégia, identidade e posicionamento para empresas que precisam construir marcas mais fortes e competitivas.',
  },
  {
    title: 'Ensaio fotográfico profissional',
    description:
      'Imagens profissionais de fachada, equipe, ambiente, produtos e operação para Google, site e redes sociais.',
  },
  {
    title: 'Produção audiovisual',
    description:
      'Vídeos institucionais, comerciais, Reels, bastidores, cases e conteúdos estratégicos para aumentar autoridade e percepção de marca.',
  },
];

export const proof = {
  title: 'Não somos apenas execução. Pensamos negócio, marca e performance.',
  text: 'A Kondar atua de forma estratégica, conectando presença digital, mídia, conteúdo, tecnologia e conversão. Cada projeto começa pelo entendimento do negócio. Depois definimos os canais, ferramentas e ações que realmente fazem sentido para o objetivo da empresa.',
  caseEyebrow: 'Evolução do Locus Score',
  caseFrom: '58',
  caseTo: '88',
  caseText:
    'Veja como uma empresa transformou um perfil já conhecido em um canal estruturado de reputação e geração de oportunidades.',
  caseCta: 'Ver case completo',
} as const;

export const differentials = [
  'Atuação consultiva',
  'Estratégias personalizadas',
  'Integração entre Google, mídia e conteúdo',
  'Metodologia própria',
  'Análise de dados',
  'Atendimento próximo',
  'Experiência multissetorial',
  'Produção criativa e tecnológica integrada',
] as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    question: 'O que é Google Business Profile?',
    answer:
      'É a ferramenta utilizada pelas empresas para gerenciar como suas informações aparecem na Pesquisa Google e no Google Maps.',
  },
  {
    question: 'Google Business Profile é o mesmo que Google Meu Negócio?',
    answer:
      'Sim. Google Meu Negócio é o nome pelo qual a ferramenta ficou conhecida no Brasil. Atualmente, o nome oficial é Google Business Profile ou Perfil da Empresa no Google.',
  },
  {
    question: 'A Locus consegue colocar minha empresa em primeiro lugar no Google?',
    answer:
      'Não existe garantia legítima de primeira posição. A estratégia trabalha fatores de relevância, autoridade, qualidade das informações, reputação, conteúdo e experiência digital.',
  },
  {
    question: 'Quanto tempo leva para melhorar um perfil?',
    answer:
      'A implantação normalmente ocorre nas primeiras semanas. A evolução de reputação, autoridade e performance é contínua.',
  },
  {
    question: 'Vocês respondem às avaliações?',
    answer: 'Sim. A quantidade de respostas depende do plano contratado.',
  },
  {
    question: 'Vocês conseguem remover avaliações negativas?',
    answer:
      'Podemos analisar e denunciar avaliações que violem as políticas da plataforma, mas a remoção depende exclusivamente do Google.',
  },
  {
    question: 'Vocês criam o perfil do zero?',
    answer: 'Sim. A Locus pode apoiar criação, reivindicação, verificação e implantação.',
  },
  {
    question: 'A Kondar atende empresas fora de Salvador?',
    answer: 'Sim. A gestão pode ser realizada remotamente em diferentes regiões.',
  },
  {
    question: 'Vocês também fazem anúncios?',
    answer: 'Sim. Trabalhamos com Google Ads e Meta Ads como serviços complementares.',
  },
  {
    question: 'Vocês produzem fotos e vídeos?',
    answer: 'Sim. A Kondar possui produção audiovisual e ensaios fotográficos profissionais.',
  },
];

export const finalCta = {
  title: 'Seu próximo cliente pode estar pesquisando agora.',
  subtitle:
    'Descubra como sua empresa aparece no Google e quais oportunidades estão sendo deixadas para os concorrentes.',
  primaryCta: 'Receber meu Locus Score',
  secondaryCta: 'Falar com um especialista',
  microcopy: 'Diagnóstico estratégico de presença local e Google Business Profile.',
} as const;

export const localSeo = {
  title: 'Agência especializada em Google Meu Negócio em Salvador',
  paragraphs: [
    'A Kondar é uma agência de marketing digital em Salvador especializada em Google Business Profile, Google Meu Negócio, SEO Local, gestão de avaliações, Google Ads, Meta Ads, criação de landing pages e produção audiovisual.',
    'Atendemos empresas de Salvador, Região Metropolitana e negócios de diferentes regiões do Brasil que desejam melhorar sua presença no Google e gerar novas oportunidades através do ambiente digital.',
  ],
  cta: 'Falar com a Kondar',
} as const;

export const footer = {
  servicesLine:
    'Estratégia digital · Google Business Profile · SEO Local · Google Ads · Meta Ads · Landing pages · Branding · Produção audiovisual',
} as const;

export function splitColumns<T>(items: readonly T[], columns: number): T[][] {
  const size = Math.ceil(items.length / columns);
  return Array.from({ length: columns }, (_, index) =>
    items.slice(index * size, (index + 1) * size)
  ) as T[][];
}
