import { ResumeData } from '../types/resume';

export interface ProgressBreakdown {
  percent: number;
  completedCount: number;
  totalCount: number;
  missingItems: string[];
}

export function calculateResumeProgress(data: ResumeData): ProgressBreakdown {
  let score = 0;
  const missingItems: string[] = [];
  let completedCount = 0;
  const totalCount = 7;

  // 1. Dados Pessoais Básicos (Nome Completo) - 15%
  if (data.dadosPessoais.nomeCompleto.trim().length >= 3) {
    score += 15;
    completedCount += 1;
  } else {
    missingItems.push('Nome completo');
  }

  // 2. Cargo / Profissão - 10%
  if (data.dadosPessoais.cargoProfissao.trim().length >= 2) {
    score += 10;
  } else {
    missingItems.push('Cargo ou profissão desejada');
  }

  // 3. Contatos (E-mail e Telefone ou WhatsApp) - 15%
  const hasEmail = data.dadosPessoais.email.trim().includes('@');
  const hasPhone = data.dadosPessoais.telefone.trim().length >= 8 || data.dadosPessoais.whatsapp.trim().length >= 8;
  if (hasEmail && hasPhone) {
    score += 15;
    completedCount += 1;
  } else {
    missingItems.push('Contatos (E-mail e Telefone)');
  }

  // 4. Localização (Cidade) - 5%
  if (data.dadosPessoais.cidade.trim().length >= 2) {
    score += 5;
  } else {
    missingItems.push('Cidade / Estado');
  }

  // 5. Resumo ou Objetivo Profissional - 15%
  const hasSummary = data.resumoProfissional.trim().length >= 15;
  const hasObjective = data.objetivoProfissional.trim().length >= 10;
  if (hasSummary || hasObjective) {
    score += 15;
    completedCount += 1;
  } else {
    missingItems.push('Resumo ou Objetivo Profissional');
  }

  // 6. Experiência Profissional - 20%
  const validExp = data.experiencias.some(
    (exp) => exp.empresa.trim().length > 0 && exp.cargo.trim().length > 0
  );
  if (validExp) {
    score += 20;
    completedCount += 1;
  } else {
    missingItems.push('Ao menos 1 experiência profissional');
  }

  // 7. Formação Acadêmica - 10%
  const validEdu = data.formacao.some(
    (edu) => edu.instituicao.trim().length > 0 && edu.curso.trim().length > 0
  );
  if (validEdu) {
    score += 10;
    completedCount += 1;
  } else {
    missingItems.push('Ao menos 1 formação acadêmica');
  }

  // 8. Habilidades ou Cursos/Idiomas - 10%
  const hasSkills = data.habilidades.length > 0;
  const hasCourses = data.cursos.length > 0;
  const hasLanguages = data.idiomas.length > 0;
  if (hasSkills || hasCourses || hasLanguages) {
    score += 10;
    completedCount += 1;
  } else {
    missingItems.push('Habilidades, cursos ou idiomas');
  }

  return {
    percent: Math.min(100, score),
    completedCount,
    totalCount,
    missingItems,
  };
}
