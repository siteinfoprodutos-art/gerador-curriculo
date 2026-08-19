export type ResumeTemplateId = 'classico' | 'moderno' | 'minimalista' | 'executivo';

export type FontSizeOption = 'pequeno' | 'normal' | 'grande';

export type PhotoStyleOption = 'sem_foto' | 'circular' | 'quadrada';

export type SectionKey =
  | 'objetivo'
  | 'resumo'
  | 'experiencias'
  | 'formacao'
  | 'cursos'
  | 'habilidades'
  | 'idiomas';

export interface VisibleSectionsConfig {
  objetivo?: boolean;
  resumo?: boolean;
  experiencias?: boolean;
  formacao?: boolean;
  cursos?: boolean;
  habilidades?: boolean;
  idiomas?: boolean;
}

export interface PersonalInfo {
  nomeCompleto: string;
  cargoProfissao: string;
  telefone: string;
  whatsapp: string;
  email: string;
  cep?: string;
  cidade: string;
  estado: string;
  endereco: string;
  linkedin: string;
  sitePortfolio: string;
  foto?: string; // Base64 data URL
}

export interface ExperienceItem {
  id: string;
  empresa: string;
  cargo: string;
  cidade: string;
  dataInicio: string;
  dataTermino: string;
  empregoAtual: boolean;
  descricao: string;
}

export interface EducationItem {
  id: string;
  instituicao: string;
  curso: string;
  nivel: string; // Ensino Médio, Técnico, Graduação, Pós-graduação, etc.
  cidade: string;
  dataInicio: string;
  dataConclusao: string;
}

export interface CourseItem {
  id: string;
  nome: string;
  instituicao: string;
  ano: string;
  descricao?: string;
}

export interface LanguageItem {
  id: string;
  idioma: string;
  nivel: 'Nativo' | 'Fluente' | 'Avançado' | 'Intermediário' | 'Básico' | string;
}

export interface ResumeData {
  id?: string;
  updatedAt: string;
  modeloEscolhido: ResumeTemplateId;
  corDestaque: string;
  tamanhoFonte?: FontSizeOption;
  estiloFoto?: PhotoStyleOption;
  secoesVisiveis?: VisibleSectionsConfig;
  ordemSecoes?: SectionKey[];
  dadosPessoais: PersonalInfo;
  objetivoProfissional: string;
  resumoProfissional: string;
  experiencias: ExperienceItem[];
  formacao: EducationItem[];
  cursos: CourseItem[];
  habilidades: string[];
  idiomas: LanguageItem[];
}
