import React, { useState } from 'react';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Globe,
  Linkedin,
  MessageSquare,
  Search,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PersonalInfo } from '../../types/resume';
import { ImageUploader } from '../common/ImageUploader';
import { buscarCep, cleanCep, formatCep } from '../../services/cepService';

interface PersonalInfoSectionProps {
  data: PersonalInfo;
  onChange: (updated: PersonalInfo) => void;
}

export const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({ data, onChange }) => {
  const [isLoadingCep, setIsLoadingCep] = useState<boolean>(false);
  const [cepError, setCepError] = useState<string | null>(null);
  const [cepSuccess, setCepSuccess] = useState<string | null>(null);

  const handleChange = (field: keyof PersonalInfo, value: string | undefined) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const handleCepLookup = async (cepToQuery: string) => {
    const cleaned = cleanCep(cepToQuery);
    if (cleaned.length !== 8) {
      setCepError('Digite os 8 dígitos do CEP para buscar.');
      setCepSuccess(null);
      return;
    }

    setIsLoadingCep(true);
    setCepError(null);
    setCepSuccess(null);

    try {
      const result = await buscarCep(cleaned);

      onChange({
        ...data,
        cep: result.cep,
        cidade: result.cidade || data.cidade,
        estado: result.estado || data.estado,
        endereco: result.endereco || data.endereco,
      });

      setCepSuccess(`Endereço encontrado: ${result.cidade}/${result.estado}`);
      setTimeout(() => setCepSuccess(null), 4000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao consultar CEP.';
      setCepError(msg);
    } finally {
      setIsLoadingCep(false);
    }
  };

  const handleCepInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    const formatted = formatCep(rawVal);
    handleChange('cep', formatted);
    setCepError(null);

    const cleaned = cleanCep(rawVal);
    // Automatic trigger when 8 digits are typed
    if (cleaned.length === 8) {
      handleCepLookup(cleaned);
    }
  };

  return (
    <div id="section-personal-info" className="space-y-4">
      {/* Photo Uploader */}
      <ImageUploader
        photo={data.foto}
        onPhotoChange={(photo) => handleChange('foto', photo)}
      />

      {/* Main personal fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label htmlFor="input-full-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            Nome Completo <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              id="input-full-name"
              type="text"
              placeholder="Ex: Carlos Eduardo da Silva"
              value={data.nomeCompleto}
              onChange={(e) => handleChange('nomeCompleto', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
            />
          </div>
        </div>

        {/* Profession / Target Role */}
        <div className="sm:col-span-2">
          <label htmlFor="input-target-role" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            Cargo / Profissão Desejada <span className="text-rose-500">*</span>
          </label>
          <input
            id="input-target-role"
            type="text"
            placeholder="Ex: Administrador & Analista de Operações"
            value={data.cargoProfissao}
            onChange={(e) => handleChange('cargoProfissao', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="input-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            E-mail <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Mail className="w-4 h-4" />
            </div>
            <input
              id="input-email"
              type="email"
              placeholder="seu.email@exemplo.com"
              value={data.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
            />
          </div>
        </div>

        {/* Telefone */}
        <div>
          <label htmlFor="input-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            Telefone / Celular <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Phone className="w-4 h-4" />
            </div>
            <input
              id="input-phone"
              type="tel"
              placeholder="(11) 98765-4321"
              value={data.telefone}
              onChange={(e) => handleChange('telefone', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
            />
          </div>
        </div>

        {/* WhatsApp */}
        <div>
          <label htmlFor="input-whatsapp" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            WhatsApp <span className="text-xs font-normal text-slate-500">(Opcional)</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <MessageSquare className="w-4 h-4" />
            </div>
            <input
              id="input-whatsapp"
              type="tel"
              placeholder="(11) 98765-4321"
              value={data.whatsapp}
              onChange={(e) => handleChange('whatsapp', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
            />
          </div>
        </div>

        {/* CEP com Busca Automática ViaCEP */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="input-cep" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              CEP <span className="text-xs font-normal text-slate-500">(Preenchimento automático)</span>
            </label>
            {cleanCep(data.cep || '').length === 8 && !isLoadingCep && (
              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                ViaCEP
              </span>
            )}
          </div>
          <div className="relative flex items-center">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <MapPin className="w-4 h-4" />
            </div>
            <input
              id="input-cep"
              type="text"
              placeholder="00000-000"
              maxLength={9}
              value={data.cep || ''}
              onChange={handleCepInputChange}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleCepLookup(data.cep || '');
                }
              }}
              className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
            />
            <button
              type="button"
              id="btn-search-cep"
              onClick={() => handleCepLookup(data.cep || '')}
              disabled={isLoadingCep}
              className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
              title="Buscar endereço pelo CEP"
            >
              {isLoadingCep ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Search className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">Buscar</span>
            </button>
          </div>

          {/* Feedback messages for CEP */}
          {cepError && (
            <p className="text-xs text-rose-500 font-medium mt-1.5 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{cepError}</span>
            </p>
          )}

          {cepSuccess && (
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1.5 flex items-center gap-1 animate-in fade-in">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{cepSuccess}</span>
            </p>
          )}
        </div>

        {/* Cidade & Estado */}
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2">
            <label htmlFor="input-city" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Cidade <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <MapPin className="w-4 h-4" />
              </div>
              <input
                id="input-city"
                type="text"
                placeholder="São Paulo"
                value={data.cidade}
                onChange={(e) => handleChange('cidade', e.target.value)}
                className="w-full pl-10 pr-2 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
              />
            </div>
          </div>

          <div>
            <label htmlFor="input-state" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              UF <span className="text-rose-500">*</span>
            </label>
            <input
              id="input-state"
              type="text"
              placeholder="SP"
              maxLength={2}
              value={data.estado}
              onChange={(e) => handleChange('estado', e.target.value.toUpperCase())}
              className="w-full px-2.5 py-2.5 text-center uppercase rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
            />
          </div>
        </div>

        {/* Endereço / Bairro (Opcional) */}
        <div className="sm:col-span-2">
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="input-address" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Endereço / Logradouro / Bairro <span className="text-xs font-normal text-slate-500">(Opcional)</span>
            </label>
            <span className="text-[10px] text-slate-400">
              Você pode adicionar número e complemento
            </span>
          </div>
          <input
            id="input-address"
            type="text"
            placeholder="Ex: Av. Paulista, 1000 - Bela Vista"
            value={data.endereco}
            onChange={(e) => handleChange('endereco', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
          />
        </div>

        {/* LinkedIn */}
        <div>
          <label htmlFor="input-linkedin" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            LinkedIn <span className="text-xs font-normal text-slate-500">(Opcional)</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Linkedin className="w-4 h-4" />
            </div>
            <input
              id="input-linkedin"
              type="text"
              placeholder="linkedin.com/in/seuperfil"
              value={data.linkedin}
              onChange={(e) => handleChange('linkedin', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
            />
          </div>
        </div>

        {/* Portfólio ou Site */}
        <div>
          <label htmlFor="input-portfolio" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
            Site / Portfólio <span className="text-xs font-normal text-slate-500">(Opcional)</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Globe className="w-4 h-4" />
            </div>
            <input
              id="input-portfolio"
              type="text"
              placeholder="meuportfolio.com"
              value={data.sitePortfolio}
              onChange={(e) => handleChange('sitePortfolio', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
