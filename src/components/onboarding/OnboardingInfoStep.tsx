import React from 'react';
import { User, Briefcase, ShieldCheck, Lightbulb } from 'lucide-react';

interface OnboardingInfoStepProps {
  name: string;
  onChangeName: (name: string) => void;
  role: string;
  onChangeRole: (role: string) => void;
  area?: string;
}

const COMMON_ROLE_SUGGESTIONS: Record<string, string[]> = {
  Tecnologia: ['Desenvolvedor de Software', 'Suporte Técnico', 'Analista de Sistemas', 'Designer UI/UX', 'Analista de Dados'],
  Administração: ['Assistente Administrativo', 'Auxiliar de Escritório', 'Analista Financeiro', 'Recepcionista', 'Secretária'],
  Vendas: ['Vendedor(a) Comercial', 'Consultor(a) de Vendas', 'Atendente de Loja', 'Representante Comercial', 'Caixa'],
  Marketing: ['Analista de Marketing', 'Social Media', 'Produtor de Conteúdo', 'Especialista em Tráfego', 'Publicitário(a)'],
  Atendimento: ['Atendente de SAC', 'Operador de Telemarketing', 'Recepcionista', 'Auxiliar de Atendimento', 'Garçom / Garçonete'],
  Educação: ['Professor(a)', 'Instrutor(a)', 'Pedagogo(a)', 'Monitor(a) Escolar', 'Tutor(a) Online'],
  Saúde: ['Enfermeiro(a)', 'Técnico em Enfermagem', 'Fisioterapeuta', 'Nutricionista', 'Recepcionista Hospitalar'],
  Engenharia: ['Engenheiro(a) Civil', 'Engenheiro(a) Eletricista', 'Técnico em Edificações', 'Desenhista Cadista'],
  Finanças: ['Analista Contábil', 'Auxiliar Financeiro', 'Consultor Financeiro', 'Assistente de Cobrança'],
  Design: ['Designer Gráfico', 'Designer de Produto', 'Ilustrador(a)', 'Motion Designer'],
  Logística: ['Auxiliar de Logística', 'Conferente', 'Estoquista', 'Operador de Empilhadeira', 'Motorista'],
  Gastronomia: ['Cozinheiro(a)', 'Auxiliar de Cozinha', 'Confeiteiro(a)', 'Barista', 'Chefe de Cozinha'],
  'Recursos Humanos': ['Analista de RH', 'Assistente de Departamento Pessoal', 'Recrutador(a)', 'Business Partner'],
  Direito: ['Advogado(a)', 'Assistente Jurídico', 'Estagiário de Direito', 'Consultor Jurídico'],
};

export const OnboardingInfoStep: React.FC<OnboardingInfoStepProps> = ({
  name,
  onChangeName,
  role,
  onChangeRole,
  area,
}) => {
  const suggestedRoles = area && COMMON_ROLE_SUGGESTIONS[area] ? COMMON_ROLE_SUGGESTIONS[area] : [];

  return (
    <div className="space-y-4 sm:space-y-5 animate-in fade-in duration-200">
      {/* Title & Subtitle */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Passo 3 de 5 • Identificação
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
          Qual é o seu nome e cargo?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Essas informações vão encabeçar o seu currículo. Você poderá editar a qualquer momento.
        </p>
      </div>

      {/* Field 1: Nome Completo */}
      <div className="space-y-1.5">
        <label
          htmlFor="onboarding-input-name"
          className="block text-xs font-bold text-slate-700 dark:text-slate-200"
        >
          Qual é o seu nome?
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <User className="w-4 h-4" />
          </div>
          <input
            type="text"
            id="onboarding-input-name"
            placeholder="Nome completo (ex: Carlos Eduardo da Silva)"
            value={name}
            onChange={(e) => onChangeName(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium"
          />
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
          <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
          <span>Usaremos seu nome apenas para montar o currículo.</span>
        </div>
      </div>

      {/* Field 2: Cargo / Profissão */}
      <div className="space-y-1.5 pt-1">
        <label
          htmlFor="onboarding-input-role"
          className="block text-xs font-bold text-slate-700 dark:text-slate-200"
        >
          Qual cargo você deseja destacar?
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Briefcase className="w-4 h-4" />
          </div>
          <input
            type="text"
            id="onboarding-input-role"
            placeholder="Ex: Desenvolvedor de Software, Assistente Administrativo..."
            value={role}
            onChange={(e) => onChangeRole(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium"
          />
        </div>
      </div>

      {/* Role Suggestions pills if area is selected */}
      {suggestedRoles.length > 0 && (
        <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-slate-800/60 border border-indigo-100 dark:border-slate-700/60 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-900 dark:text-indigo-200">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>Sugestões para a área de {area}:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {suggestedRoles.map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => onChangeRole(sug)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                  role === sug
                    ? 'bg-indigo-600 text-white border-indigo-600 font-bold'
                    : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:border-indigo-400'
                }`}
              >
                + {sug}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
