export interface ViaCepResult {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string; // Cidade
  uf: string; // Estado
  ibge?: string;
  gia?: string;
  ddd?: string;
  siafi?: string;
  erro?: boolean | string;
}

export interface FormattedAddressResult {
  cep: string;
  cidade: string;
  estado: string;
  endereco: string;
  bairro: string;
  logradouro: string;
}

/**
 * Formata uma string para o padrão de CEP brasileiro: 00000-000
 */
export function formatCep(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length > 5) {
    return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  }
  return digits;
}

/**
 * Limpa o CEP deixando apenas os 8 dígitos numéricos
 */
export function cleanCep(value: string): string {
  return value.replace(/\D/g, '').slice(0, 8);
}

/**
 * Consulta a API pública do ViaCEP
 */
export async function buscarCep(rawCep: string): Promise<FormattedAddressResult> {
  const digits = cleanCep(rawCep);

  if (digits.length !== 8) {
    throw new Error('O CEP deve conter exatamente 8 dígitos.');
  }

  const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`);

  if (!response.ok) {
    throw new Error('Falha ao conectar com o serviço de CEP.');
  }

  const data: ViaCepResult = await response.json();

  if (data.erro === true || data.erro === 'true') {
    throw new Error('CEP não encontrado. Verifique o número digitado.');
  }

  // Monta endereço sugerido com logradouro e bairro
  const partesEndereco: string[] = [];
  if (data.logradouro) partesEndereco.push(data.logradouro);
  if (data.bairro) partesEndereco.push(data.bairro);

  const enderecoFormatado = partesEndereco.join(' - ');

  return {
    cep: data.cep || formatCep(digits),
    cidade: data.localidade || '',
    estado: (data.uf || '').toUpperCase(),
    endereco: enderecoFormatado,
    bairro: data.bairro || '',
    logradouro: data.logradouro || '',
  };
}
