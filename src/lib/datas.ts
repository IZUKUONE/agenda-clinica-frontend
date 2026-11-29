const SEM = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

export const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const toIso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const HOJE = toIso(new Date());
export const addDias = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return toIso(d); };
export const diaUtil = (s: string) => { const w = parse(s).getDay(); return w !== 0 && w !== 6; };
export const semana = (s: string, curto = true) => { const t = SEM[parse(s).getDay()]; return curto ? t.replace('-feira', '') : t; };
export const mesNome = (d: Date) => MES[d.getMonth()];
export const extenso = (s: string) => `${semana(s)}, ${parse(s).getDate()} de ${MES[parse(s).getMonth()]}`;
export const extensoLongo = (s: string) => `${semana(s, false)}, ${parse(s).getDate()} de ${MES[parse(s).getMonth()]} de ${parse(s).getFullYear()}`;
export const br = (s: string) => s.split('-').reverse().join('/');
export const abreviado = (s: string) => `${semana(s).slice(0, 3)}, ${String(parse(s).getDate()).padStart(2, '0')} ${MES[parse(s).getMonth()].slice(0, 3)}`;
