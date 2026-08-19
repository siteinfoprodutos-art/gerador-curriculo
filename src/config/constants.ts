export const APP_NAME = 'AL Studio Tech — Currículo';
export const APP_SHORT_NAME = 'AL Currículo';
export const APP_VERSION = '1.0.0';

export interface AccentColorOption {
  id: string;
  name: string;
  hex: string;
  lightBg: string;
  borderClass: string;
  badgeBg: string;
}

export const ACCENT_COLORS: AccentColorOption[] = [
  {
    id: 'blue',
    name: 'Azul',
    hex: '#2563eb',
    lightBg: 'bg-blue-50',
    borderClass: 'border-blue-600',
    badgeBg: 'bg-blue-100 text-blue-900',
  },
  {
    id: 'purple',
    name: 'Roxo',
    hex: '#7c3aed',
    lightBg: 'bg-purple-50',
    borderClass: 'border-purple-600',
    badgeBg: 'bg-purple-100 text-purple-900',
  },
  {
    id: 'green',
    name: 'Verde',
    hex: '#059669',
    lightBg: 'bg-emerald-50',
    borderClass: 'border-emerald-600',
    badgeBg: 'bg-emerald-100 text-emerald-900',
  },
  {
    id: 'orange',
    name: 'Laranja',
    hex: '#ea580c',
    lightBg: 'bg-orange-50',
    borderClass: 'border-orange-600',
    badgeBg: 'bg-orange-100 text-orange-900',
  },
  {
    id: 'red',
    name: 'Vermelho',
    hex: '#dc2626',
    lightBg: 'bg-red-50',
    borderClass: 'border-red-600',
    badgeBg: 'bg-red-100 text-red-900',
  },
  {
    id: 'black',
    name: 'Preto',
    hex: '#0f172a',
    lightBg: 'bg-slate-100',
    borderClass: 'border-slate-900',
    badgeBg: 'bg-slate-200 text-slate-900',
  },
  {
    id: 'indigo',
    name: 'Índigo',
    hex: '#4f46e5',
    lightBg: 'bg-indigo-50',
    borderClass: 'border-indigo-600',
    badgeBg: 'bg-indigo-100 text-indigo-900',
  },
];

export interface TemplateDefinition {
  id: 'classico' | 'moderno' | 'minimalista' | 'executivo';
  name: string;
  subtitle: string;
  description: string;
  isReady: boolean;
  tag: string;
  features: string[];
}

export const TEMPLATES: TemplateDefinition[] = [
  {
    id: 'classico',
    name: 'Modelo 1 — Clássico',
    subtitle: 'Profissional e Tradicional',
    description: 'Fundo branco, tipografia elegante, hierarquia clara e poucos elementos decorativos.',
    isReady: true,
    tag: 'Clássico',
    features: ['Tipografia limpa', 'Divisórias sóbrias', 'Para todas as áreas'],
  },
  {
    id: 'moderno',
    name: 'Modelo 2 — Moderno',
    subtitle: 'Contemporâneo e Dinâmico',
    description: 'Cabeçalho destacado com cor de destaque, seções modernas e layout dinâmico.',
    isReady: true,
    tag: 'Moderno',
    features: ['Header colorido', 'Layout em 2 colunas', 'Tecnologia e Marketing'],
  },
  {
    id: 'minimalista',
    name: 'Modelo 3 — Minimalista',
    subtitle: 'Extremamente Limpo e Arejado',
    description: 'Poucas linhas, amplo espaço em branco e tipografia refinada como elemento central.',
    isReady: true,
    tag: 'Minimalista',
    features: ['Espaçamento editorial', 'Foco no conteúdo', 'Visual sofisticado'],
  },
  {
    id: 'executivo',
    name: 'Modelo 4 — Executivo',
    subtitle: 'Imponente e Corporativo',
    description: 'Hierarquia forte, cabeçalho imponente com monograma e seções bem organizadas.',
    isReady: true,
    tag: 'Executivo',
    features: ['Monograma executivo', 'Borda de acabamento', 'Cargos de Gestão e Liderança'],
  },
];

export const DEFAULT_SECTION_ORDER: Array<
  'objetivo' | 'resumo' | 'experiencias' | 'formacao' | 'cursos' | 'habilidades' | 'idiomas'
> = [
  'resumo',
  'objetivo',
  'experiencias',
  'formacao',
  'cursos',
  'habilidades',
  'idiomas',
];

export const SECTION_NAMES_MAP: Record<string, string> = {
  pessoais: 'Informações Pessoais',
  resumo: 'Resumo Profissional',
  objetivo: 'Objetivo Profissional',
  experiencias: 'Experiência Profissional',
  formacao: 'Formação Acadêmica',
  cursos: 'Cursos e Certificações',
  habilidades: 'Habilidades',
  idiomas: 'Idiomas',
};

export const EDUCATION_LEVELS = [
  'Ensino Fundamental',
  'Ensino Médio',
  'Ensino Técnico',
  'Graduação (Bacharelado)',
  'Graduação (Licenciatura)',
  'Graduação (Tecnólogo)',
  'Pós-Graduação / Especialização',
  'MBA',
  'Mestrado',
  'Doutorado',
  'Pós-Doutorado',
  'Outro',
];

export const LANGUAGE_LEVELS = [
  'Nativo',
  'Fluente',
  'Avançado',
  'Intermediário',
  'Básico',
];

export const SUGGESTED_SKILLS = [
  'Comunicação assertiva',
  'Trabalho em equipe',
  'Liderança',
  'Atendimento ao cliente',
  'Microsoft Excel',
  'Microsoft Word',
  'PowerPoint',
  'Gestão de tempo',
  'Organização',
  'Resolução de problemas',
  'Negociação',
  'Vendas',
  'Marketing Digital',
  'Gestão de Projetos',
  'Proatividade',
  'JavaScript',
  'Python',
  'Canva',
  'Adobe Photoshop',
  'Inglês',
];
