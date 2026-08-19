import { ResumeData } from '../types/resume';

export interface CurriculumChecklistItem {
  key: string;
  title: string;
  sectionKey:
    | 'pessoais'
    | 'objetivo'
    | 'resumo'
    | 'experiencias'
    | 'formacao'
    | 'cursos'
    | 'habilidades'
    | 'idiomas';
  isCompleted: boolean;
  label: string;
  advice?: string;
  weight: number;
}

export interface QualityNotice {
  id: string;
  tipo: 'info' | 'aviso';
  mensagem: string;
  sectionKey?:
    | 'pessoais'
    | 'objetivo'
    | 'resumo'
    | 'experiencias'
    | 'formacao'
    | 'cursos'
    | 'habilidades'
    | 'idiomas';
}

export interface CurriculumAnalysis {
  percent: number;
  statusLabel: string;
  headline: string;
  subtitle: string;
  checklist: CurriculumChecklistItem[];
  sugestoes: string[];
  avisosQualidade: QualityNotice[];
  verbosAcao: {
    categoria: string;
    verbos: string[];
  }[];
}

export interface ResumeHelperInput {
  cargoProfissao?: string;
  anosExperiencia?: string;
  principaisHabilidades?: string;
  areaAtuacao?: string;
  objetivoProfissional?: string;
  diferencial?: string;
}

export interface ObjectiveHelperInput {
  cargoOuArea?: string;
  habilidades?: string;
  focoPrincipal?: string;
}

/**
 * Action verbs organized by domain for resume phrasing.
 */
export const ACTION_VERBS_CATEGORIES = [
  {
    categoria: 'Realização & Criação',
    verbos: ['Desenvolvi', 'Criei', 'Implementei', 'Elaborei', 'Estruturei', 'Produzi', 'Projetei'],
  },
  {
    categoria: 'Gestão & Liderança',
    verbos: ['Gerenciei', 'Coordenei', 'Liderou', 'Supervisionei', 'Planejei', 'Direcionei'],
  },
  {
    categoria: 'Organização & Operação',
    verbos: ['Organizei', 'Otimizei', 'Atendi', 'Controlei', 'Executei', 'Padronizei', 'Apoiei'],
  },
  {
    categoria: 'Análise & Estratégia',
    verbos: ['Analisei', 'Negociei', 'Mapeei', 'Avaliei', 'Diagnostiquei', 'Monitorei'],
  },
];

export const GENERIC_EXPERIENCE_EXAMPLES = [
  'Atendimento ao cliente presencial e remoto',
  'Organização de documentos e relatórios administrativos',
  'Controle de estoque e conferência de mercadorias',
  'Desenvolvimento de sistemas e manutenção de código',
  'Elaboração de planilhas financeiras e fluxo de caixa',
  'Suporte técnico e resolução de chamados de usuários',
  'Prospecção de clientes e negociação comercial',
];

/**
 * Local curriculum analysis engine.
 * Evaluates structural completeness and generates quality suggestions without external APIs.
 * Privacy: 100% on-device.
 */
export function analyzeCurriculumLocally(data: ResumeData): CurriculumAnalysis {
  let score = 0;
  const checklist: CurriculumChecklistItem[] = [];
  const sugestoes: string[] = [];
  const avisosQualidade: QualityNotice[] = [];

  // 1. Informações Pessoais (Nome: 10%, Cargo: 10%, Email/Tel: 10%, Cidade: 5%)
  const hasNome = data.dadosPessoais.nomeCompleto.trim().length >= 3;
  const hasCargo = data.dadosPessoais.cargoProfissao.trim().length >= 2;
  const hasEmail = data.dadosPessoais.email.trim().includes('@');
  const hasTelefone =
    data.dadosPessoais.telefone.trim().length >= 8 || data.dadosPessoais.whatsapp.trim().length >= 8;
  const hasCidade = data.dadosPessoais.cidade.trim().length >= 2;

  const pessoalCompleted = hasNome && hasCargo && (hasEmail || hasTelefone);
  let pessoalScore = 0;
  if (hasNome) pessoalScore += 10;
  if (hasCargo) pessoalScore += 10;
  if (hasEmail && hasTelefone) pessoalScore += 10;
  else if (hasEmail || hasTelefone) pessoalScore += 6;
  if (hasCidade) pessoalScore += 5;

  score += pessoalScore;

  checklist.push({
    key: 'pessoais',
    title: 'Informações pessoais e contato',
    sectionKey: 'pessoais',
    isCompleted: pessoalCompleted,
    label: pessoalCompleted ? 'Informações pessoais preenchidas' : 'Preencher dados pessoais e contato',
    advice: !hasNome
      ? 'Adicione seu nome completo.'
      : !hasEmail && !hasTelefone
      ? 'Adicione e-mail e telefone para os recrutadores entrarem em contato.'
      : !hasCargo
      ? 'Especifique seu cargo ou área de atuação.'
      : undefined,
    weight: 35,
  });

  // Avisos de contato
  if (!hasEmail && !hasTelefone) {
    avisosQualidade.push({
      id: 'aviso-sem-contato',
      tipo: 'aviso',
      mensagem: 'Seu currículo está sem informações de contato (e-mail ou telefone).',
      sectionKey: 'pessoais',
    });
  }

  // 2. Resumo Profissional (15%)
  const hasResumo = data.resumoProfissional.trim().length >= 25;
  if (hasResumo) {
    score += 15;
  }
  checklist.push({
    key: 'resumo',
    title: 'Resumo profissional',
    sectionKey: 'resumo',
    isCompleted: hasResumo,
    label: hasResumo ? 'Resumo profissional incluído' : 'Adicionar resumo profissional',
    advice: 'Uma breve síntese que destaca seus anos de atuação, principais qualificações e diferenciais.',
    weight: 15,
  });

  if (!hasResumo) {
    sugestoes.push('Adicione um resumo profissional para apresentar rapidamente sua experiência.');
  }

  // 3. Experiência Profissional (20%)
  const hasExperiencias = data.experiencias.length > 0;
  const validExp = data.experiencias.some(
    (exp) => exp.empresa.trim().length > 0 && exp.cargo.trim().length > 0
  );
  const expWithoutDesc = data.experiencias.some(
    (exp) => exp.cargo.trim().length > 0 && (!exp.descricao || exp.descricao.trim().length < 10)
  );
  const shortExperienceOnly =
    data.experiencias.length === 1 &&
    data.experiencias[0].descricao &&
    data.experiencias[0].descricao.trim().length < 40;

  if (validExp) {
    score += 20;
  }

  checklist.push({
    key: 'experiencias',
    title: 'Experiência profissional',
    sectionKey: 'experiencias',
    isCompleted: validExp,
    label: validExp ? 'Experiência profissional adicionada' : 'Adicionar experiência profissional',
    advice: 'Descreva cargos anteriores, estágios ou projetos com atividades e conquistas.',
    weight: 20,
  });

  if (hasExperiencias && expWithoutDesc) {
    sugestoes.push('Adicione uma descrição das suas principais atividades na experiência profissional.');
    avisosQualidade.push({
      id: 'aviso-exp-sem-desc',
      tipo: 'info',
      mensagem: 'Você adicionou experiência profissional, mas ainda pode descrever melhor suas atividades.',
      sectionKey: 'experiencias',
    });
  } else if (shortExperienceOnly) {
    sugestoes.push('Sua experiência pode ficar mais clara adicionando resultados ou responsabilidades.');
  } else if (!hasExperiencias) {
    sugestoes.push('Adicione suas experiências profissionais ou projetos relevantes.');
  }

  // 4. Formação Acadêmica (10%)
  const hasFormacao = data.formacao.some(
    (f) => f.instituicao.trim().length > 0 && f.curso.trim().length > 0
  );
  if (hasFormacao) {
    score += 10;
  }

  checklist.push({
    key: 'formacao',
    title: 'Formação acadêmica',
    sectionKey: 'formacao',
    isCompleted: hasFormacao,
    label: hasFormacao ? 'Formação acadêmica informada' : 'Adicionar formação acadêmica',
    advice: 'Graduação, ensino médio, cursos técnicos ou pós-graduação.',
    weight: 10,
  });

  if (!hasFormacao) {
    sugestoes.push('Adicione sua escolaridade ou formação acadêmica.');
  }

  // 5. Habilidades (10%)
  const hasHabilidades = data.habilidades.length >= 2;
  if (hasHabilidades) {
    score += 10;
  } else if (data.habilidades.length === 1) {
    score += 5;
  }

  checklist.push({
    key: 'habilidades',
    title: 'Habilidades e competências',
    sectionKey: 'habilidades',
    isCompleted: hasHabilidades,
    label: hasHabilidades ? 'Habilidades cadastradas' : 'Adicionar habilidades',
    advice: 'Competências técnicas, ferramentas e qualidades profissionais.',
    weight: 10,
  });

  if (!hasHabilidades) {
    sugestoes.push('Adicione habilidades relacionadas à sua área profissional para valorizar seu perfil.');
  }

  // 6. Cursos e Certificações (5%)
  const hasCursos = data.cursos.length > 0;
  if (hasCursos) {
    score += 5;
  }

  checklist.push({
    key: 'cursos',
    title: 'Cursos e certificações',
    sectionKey: 'cursos',
    isCompleted: hasCursos,
    label: hasCursos ? 'Cursos adicionados' : 'Adicionar cursos e certificações',
    advice: 'Workshops, especializações e certificados complementares.',
    weight: 5,
  });

  // 7. Idiomas (5%)
  const hasIdiomas = data.idiomas.length > 0;
  if (hasIdiomas) {
    score += 5;
  }

  checklist.push({
    key: 'idiomas',
    title: 'Idiomas',
    sectionKey: 'idiomas',
    isCompleted: hasIdiomas,
    label: hasIdiomas ? 'Idiomas informados' : 'Adicionar idiomas',
    advice: 'Línguas estrangeiras e níveis de conversação.',
    weight: 5,
  });

  // Final calculation
  const finalPercent = Math.min(100, Math.max(0, score));

  let headline = 'Comece a preencher seu currículo';
  let subtitle = 'Adicione informações básicas para gerar um documento completo e profissional.';

  if (finalPercent >= 90) {
    headline = 'Excelente completude estrutural!';
    subtitle = 'Seu currículo contém todas as seções essenciais bem detalhadas.';
  } else if (finalPercent >= 75) {
    headline = 'Seu currículo está quase completo!';
    subtitle = 'Faltam poucos detalhes para atingir a completude máxima recomendada.';
  } else if (finalPercent >= 50) {
    headline = 'Seu currículo está ganhando forma';
    subtitle = 'Adicione mais detalhes às experiências e habilidades para valorizar seu histórico.';
  } else if (finalPercent > 20) {
    headline = 'Bom começo!';
    subtitle = 'Continue preenchendo as seções pendentes no checklist abaixo.';
  }

  // Notice for blank curriculum
  if (finalPercent < 30) {
    avisosQualidade.push({
      id: 'aviso-campos-em-branco',
      tipo: 'info',
      mensagem: 'Seu currículo possui muitas seções em branco. Preencha-as para obter um resultado rico.',
    });
  }

  return {
    percent: finalPercent,
    statusLabel: `Seu currículo está ${finalPercent}% completo.`,
    headline,
    subtitle,
    checklist,
    sugestoes,
    avisosQualidade,
    verbosAcao: ACTION_VERBS_CATEGORIES,
  };
}

/**
 * Local helper to generate natural summary suggestions without external AI API.
 * Uses structured templates without inventing false facts.
 */
export function generateLocalSummarySuggestion(input: ResumeHelperInput): string {
  const cargo = input.cargoProfissao?.trim() || 'Profissional dedicado';
  const tempo = input.anosExperiencia?.trim() || '';
  const area = input.areaAtuacao?.trim() || '';
  const habilidades = input.principaisHabilidades?.trim() || '';
  const objetivo = input.objetivoProfissional?.trim() || '';
  const diferencial = input.diferencial?.trim() || '';

  const partes: string[] = [];

  // Introdução
  if (tempo && area) {
    partes.push(`Profissional com ${tempo} de atuação na área de ${area}, atuando como ${cargo}.`);
  } else if (tempo) {
    partes.push(`Profissional com ${tempo} de vivência como ${cargo}.`);
  } else if (area) {
    partes.push(`Profissional capacitado para atuar na área de ${area} como ${cargo}.`);
  } else {
    partes.push(`Profissional qualificado na função de ${cargo}.`);
  }

  // Habilidades e competências
  if (habilidades) {
    partes.push(`Possui sólidos conhecimentos em ${habilidades}, com foco em produtividade, organização e atendimento aos padrões de qualidade.`);
  } else {
    partes.push('Reconhecido pela responsabilidade, facilidade de aprendizado e comprometimento com o trabalho em equipe.');
  }

  // Diferencial / Objetivo
  if (diferencial) {
    partes.push(`Destaque para ${diferencial}.`);
  }

  if (objetivo) {
    partes.push(`Busca aplicar suas competências para ${objetivo}, contribuindo para os resultados e o crescimento contínuo da organização.`);
  } else {
    partes.push('Busca novas oportunidades para colaborar com dedicação e alcançar os objetivos da empresa.');
  }

  return partes.join(' ');
}

/**
 * Local helper to generate objective suggestions based on profession or area.
 */
export function generateLocalObjectiveSuggestions(cargoOuArea?: string, habilidades?: string): string[] {
  const area = cargoOuArea?.trim() || 'minha área profissional';
  const habs = habilidades?.trim() || 'minhas qualificações e competências';

  return [
    `Busco uma oportunidade na área de ${area}, onde possa aplicar minhas habilidades em ${habs} e contribuir para os objetivos e crescimento da empresa.`,
    `Atuar como ${area}, colaborando com dedicação, organização e foco em resultados para agregar valor à equipe e aos processos da organização.`,
    `Integrar a equipe de ${area}, buscando constante desenvolvimento profissional e aplicando conhecimentos em ${habs} para superar metas estabelecidas.`,
    `Contribuir para o desenvolvimento da área de ${area}, oferecendo atendimento de excelência, pontualidade e resolução proativa de demandas.`,
  ];
}

/**
 * AI Service Contract / Interface
 * Prepared for future AI integration (Gemini / interactions API).
 * In this step, all methods use the local on-device logic without external network calls.
 */
export const aiService = {
  /**
   * Analyzes curriculum completeness and quality locally.
   */
  async analisarCurriculo(dados: ResumeData): Promise<CurriculumAnalysis> {
    // Purely local execution
    return analyzeCurriculumLocally(dados);
  },

  /**
   * Generates a structured summary suggestion based on user input.
   */
  async gerarResumoEstruturado(input: ResumeHelperInput): Promise<string> {
    return generateLocalSummarySuggestion(input);
  },

  /**
   * Refines or creates alternative professional summary options.
   */
  async melhorarResumo(resumoAtual: string, contexto?: ResumeHelperInput): Promise<string> {
    if (contexto) {
      return generateLocalSummarySuggestion(contexto);
    }
    if (resumoAtual.trim()) {
      return `Profissional experiente e comprometido. ${resumoAtual.trim()} Focado em agregar valor e trabalhar em equipe com excelência.`;
    }
    return 'Profissional dedicado com vivência prática, proatividade e foco no alcance de resultados e desenvolvimento contínuo.';
  },

  /**
   * Generates objective suggestions for the candidate.
   */
  async gerarObjetivoEstruturado(input: ObjectiveHelperInput): Promise<string[]> {
    return generateLocalObjectiveSuggestions(input.cargoOuArea, input.habilidades);
  },

  /**
   * Suggests skills according to profession / role.
   */
  async sugerirHabilidades(cargoOuArea: string): Promise<string[]> {
    const term = cargoOuArea.toLowerCase();
    if (term.includes('admin') || term.includes('escrit') || term.includes('assist')) {
      return ['Rotinas Administrativas', 'Pacote Office', 'Atendimento ao Cliente', 'Organização de Documentos', 'Controle de Arquivos', 'Comunicação'];
    }
    if (term.includes('vend') || term.includes('comerc')) {
      return ['Negociação', 'Atendimento ao Cliente', 'Prospecção de Clientes', 'Pós-venda', 'Metas Comerciais', 'Comunicação Persuasiva'];
    }
    if (term.includes('dev') || term.includes('prog') || term.includes('soft') || term.includes('front') || term.includes('web')) {
      return ['JavaScript / TypeScript', 'React', 'HTML & CSS', 'Git & GitHub', 'Resolução de Problemas', 'Metodologias Ágeis'];
    }
    if (term.includes('log') || term.includes('estoq') || term.includes('almox')) {
      return ['Controle de Estoque', 'Conferência de Notas Fiscais', 'Logística de Armazenagem', 'Organização e Inventário', 'Agilidade'];
    }
    return ['Trabalho em Equipe', 'Pontualidade', 'Organização', 'Comunicação Eficaz', 'Proatividade', 'Resolução de Problemas'];
  },

  /**
   * Refines experience description with action verbs guidance.
   */
  async melhorarExperiencia(descricao: string, cargo?: string): Promise<string> {
    if (!descricao.trim()) {
      return `Atuação como ${cargo || 'profissional'}, desempenhando atividades operacionais, controle de processos e suporte à equipe com foco em organização e qualidade.`;
    }
    return descricao.trim();
  },
};
