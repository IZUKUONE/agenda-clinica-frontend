export type Atendimento = 'Presencial' | 'Teleconsulta';
export type Status = 'Agendada' | 'Confirmada' | 'Concluída' | 'Cancelada';

export interface Filtros {
  tipo?: Atendimento; bairro?: string; local?: string; cidade?: string; convenio?: string; especialidade?: string;
}
export interface Opcoes { bairros: string[]; locais: string[]; cidades: string[]; convenios: string[]; especialidades: string[];
  unidades: { local: string; bairro: string; cidade: string }[];
}
export interface Profissional {
  id: number; nome: string; especialidade: string; crm: string; convenios: string[];
  local: string; bairro: string; cidade: string; endereco: string; tipos: Atendimento[];
}
export interface ProfissionalDisponivel extends Profissional { proximaData: string; proximosHorarios: string[] }
export interface Consulta {
  id: number; profissionalId: number; profissional: string; especialidade: string; crm: string;
  data: string; hora: string; tipo: Atendimento; local: string; endereco: string; convenio: string; status: Status;
}
export interface NovaConsulta { profissionalId: number; data: string; hora: string; tipo: Atendimento; convenio: string }
export interface Paciente { id: number; nome: string; email: string; telefone: string }
export interface NovoPaciente { nome: string; cpf: string; email: string; telefone: string; nascimento: string; senha: string }
