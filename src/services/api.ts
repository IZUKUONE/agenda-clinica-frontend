import { Atendimento, Consulta, Filtros, NovaConsulta, NovoPaciente, Opcoes, Paciente, Profissional, ProfissionalDisponivel, Status } from '@/types';
import { limparSessao, salvarSessao, tokenAtual } from '@/lib/auth';

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080/api';

export class ApiError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

async function request<T>(path: string, init: RequestInit & { json?: unknown } = {}): Promise<T> {
  const { json, ...rest } = init;
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (json !== undefined) headers['Content-Type'] = 'application/json';
  const token = tokenAtual();
  if (token) headers.Authorization = `Bearer ${token}`;
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      ...rest,
      headers: { ...headers, ...(rest.headers as Record<string, string> | undefined) },
      body: json !== undefined ? JSON.stringify(json) : undefined,
      cache: 'no-store',
    });
  } catch {
    throw new ApiError('Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.', 0);
  }
  if (!res.ok) {
    let msg = 'Algo deu errado. Tente novamente.';
    try { const b = await res.json(); if (b?.message) msg = b.message; } catch { }
    if (res.status === 401 && token) limparSessao();
    throw new ApiError(msg, res.status);
  }
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

type TipoApi = 'IN_PERSON' | 'TELEHEALTH';
type StatusApi = 'SCHEDULED' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
interface SlotApi { id: number; time: string }
interface MedicoApi {
  id: number; name: string; specialty: string; crm: string; healthInsurances: string[];
  unitName: string | null; neighborhood: string | null; city: string | null; address: string | null;
  inPerson: boolean; telehealth: boolean;
}
interface MedicoDisponivelApi extends MedicoApi { nextDate: string; nextSlots: SlotApi[] }
interface ConsultaApi {
  id: number; doctorId: number; doctorName: string; specialty: string; crm: string; date: string; time: string;
  type: TipoApi; unitName: string | null; neighborhood: string | null; city: string | null; address: string | null;
  healthInsurance: string; status: StatusApi;
}
interface PacienteApi { id: number; name: string; email: string; phone: string }
interface AuthApi { token: string; patient: PacienteApi }
interface UnidadeApi { id: number; name: string; neighborhood: string; city: string; address: string }

const hhmm = (t: string) => t.slice(0, 5);
const tipoApi = (t: Atendimento): TipoApi => (t === 'Teleconsulta' ? 'TELEHEALTH' : 'IN_PERSON');
const STATUS: Record<StatusApi, Status> = { SCHEDULED: 'Agendada', CONFIRMED: 'Confirmada', COMPLETED: 'Concluída', CANCELLED: 'Cancelada' };

function paraProfissional(d: MedicoApi): Profissional {
  const tipos: Atendimento[] = [];
  if (d.inPerson) tipos.push('Presencial');
  if (d.telehealth) tipos.push('Teleconsulta');
  return {
    id: d.id, nome: d.name, especialidade: d.specialty, crm: d.crm, convenios: d.healthInsurances,
    local: d.unitName ?? 'Atendimento online', bairro: d.neighborhood ?? 'Online', cidade: d.city ?? '',
    endereco: d.address ? `${d.address} — ${d.city ?? ''}`.replace(/ — $/, '') : 'Teleconsulta', tipos,
  };
}
function paraConsulta(c: ConsultaApi): Consulta {
  const tele = c.type === 'TELEHEALTH';
  return {
    id: c.id, profissionalId: c.doctorId, profissional: c.doctorName, especialidade: c.specialty, crm: c.crm,
    data: c.date, hora: hhmm(c.time), tipo: tele ? 'Teleconsulta' : 'Presencial',
    local: tele ? 'Teleconsulta' : c.unitName ?? '',
    endereco: tele || !c.address ? '' : `${c.address} — ${[c.neighborhood, c.city].filter(Boolean).join(', ')}`,
    convenio: c.healthInsurance, status: STATUS[c.status],
  };
}

export async function opcoes(): Promise<Opcoes> {
  const [esp, conv, unidades] = await Promise.all([
    request<{ name: string }[]>('/specialties'),
    request<{ name: string }[]>('/health-insurances'),
    request<UnidadeApi[]>('/clinic-units'),
  ]);
  const uniq = (a: string[]) => Array.from(new Set(a.filter(Boolean))).sort((x, y) => x.localeCompare(y, 'pt-BR'));
  return {
    bairros: uniq(unidades.map((u) => u.neighborhood)), locais: uniq(unidades.map((u) => u.name)), cidades: uniq(unidades.map((u) => u.city)),
    unidades: unidades.map((u) => ({ local: u.name, bairro: u.neighborhood, cidade: u.city })),
    convenios: conv.map((c) => c.name), especialidades: esp.map((e) => e.name),
  };
}

export async function listarProfissionais(f: Filtros): Promise<ProfissionalDisponivel[]> {
  const q = new URLSearchParams({ type: tipoApi(f.tipo ?? 'Presencial') });
  if (f.especialidade) q.set('specialty', f.especialidade);
  if (f.convenio) q.set('healthInsurance', f.convenio);
  if (f.local) q.set('unit', f.local);
  if (f.bairro) q.set('neighborhood', f.bairro);
  if (f.cidade) q.set('city', f.cidade);
  const lista = await request<MedicoDisponivelApi[]>(`/doctors/available?${q}`);
  return lista.map((d) => ({ ...paraProfissional(d), proximaData: d.nextDate, proximosHorarios: d.nextSlots.map((s) => hhmm(s.time)) }));
}

export async function obterProfissional(id: number): Promise<Profissional | undefined> {
  if (!Number.isFinite(id)) return undefined;
  try { return paraProfissional(await request<MedicoApi>(`/doctors/${id}`)); } catch { return undefined; }
}
export async function diasDisponiveis(profId: number, n: number): Promise<string[]> {
  return request<string[]>(`/doctors/${profId}/available-dates?limit=${n}`);
}
export async function horariosDoDia(profId: number, data: string, _ignorar?: number): Promise<string[]> {
  const slots = await request<SlotApi[]>(`/doctors/${profId}/slots?date=${data}`);
  return slots.map((s) => hhmm(s.time));
}

const paraPaciente = (p: PacienteApi): Paciente => ({ id: p.id, nome: p.name, email: p.email, telefone: p.phone });
const iniciarSessao = (a: AuthApi): Paciente => { salvarSessao({ token: a.token, nome: a.patient.name }); return paraPaciente(a.patient); };

export async function cadastrar(n: NovoPaciente): Promise<Paciente> {
  return iniciarSessao(await request<AuthApi>('/patients', {
    method: 'POST',
    json: { name: n.nome, cpf: n.cpf, email: n.email, phone: n.telefone, birthDate: n.nascimento, password: n.senha },
  }));
}
export async function entrar(email: string, senha: string): Promise<Paciente> {
  return iniciarSessao(await request<AuthApi>('/patients/login', { method: 'POST', json: { email, password: senha } }));
}
export async function sair(): Promise<void> {
  try { await request<void>('/patients/logout', { method: 'POST' }); } catch { }
  limparSessao();
}
export async function obterPaciente(): Promise<Paciente> {
  return paraPaciente(await request<PacienteApi>('/patients/me'));
}
export async function listarConsultas(): Promise<Consulta[]> {
  return (await request<ConsultaApi[]>('/appointments')).map(paraConsulta);
}
export async function criarConsulta(n: NovaConsulta): Promise<Consulta> {
  const c = await request<ConsultaApi>('/appointments', {
    method: 'POST',
    json: { doctorId: n.profissionalId, date: n.data, time: n.hora, type: tipoApi(n.tipo), healthInsurance: n.convenio },
  });
  return paraConsulta(c);
}
export async function cancelarConsulta(id: number): Promise<void> {
  await request<ConsultaApi>(`/appointments/${id}/cancel`, { method: 'PATCH' });
}
export async function remarcarConsulta(id: number, data: string, hora: string): Promise<void> {
  await request<ConsultaApi>(`/appointments/${id}/reschedule`, { method: 'PATCH', json: { date: data, time: hora } });
}
