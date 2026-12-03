import { Consulta } from '@/types';
import { parse } from '@/lib/datas';

const DURACAO_MIN = 30;
const p2 = (n: number) => String(n).padStart(2, '0');

function intervalo(c: Consulta) {
  const [h, m] = c.hora.split(':').map(Number);
  const ini = parse(c.data);
  ini.setHours(h, m, 0, 0);
  return { ini, fim: new Date(ini.getTime() + DURACAO_MIN * 60_000) };
}

/** 20261210T140000 — horário "flutuante": o calendário usa o fuso do próprio usuário. */
const fmtLocal = (d: Date) => `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}T${p2(d.getHours())}${p2(d.getMinutes())}00`;
const fmtIso = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}:00`;
const fmtUtc = (d: Date) => `${d.getUTCFullYear()}${p2(d.getUTCMonth() + 1)}${p2(d.getUTCDate())}T${p2(d.getUTCHours())}${p2(d.getUTCMinutes())}${p2(d.getUTCSeconds())}Z`;

const titulo = (c: Consulta) => `Consulta de ${c.especialidade} — ${c.profissional}`;
const local = (c: Consulta) => (c.tipo === 'Presencial' ? [c.local, c.endereco].filter(Boolean).join(' — ') : 'Teleconsulta');
const descricao = (c: Consulta) => [
  `Profissional: ${c.profissional} (${c.crm})`,
  `Atendimento: ${c.tipo}`,
  `Convênio: ${c.convenio}`,
  c.tipo === 'Presencial'
    ? 'Chegue com 15 minutos de antecedência e leve documento com foto e carteirinha do convênio.'
    : 'O link de acesso ficará disponível em Minha agenda, no dia da consulta.',
  'Para remarcar ou cancelar, acesse Minha agenda no AgendaClínica.',
].join('\n');

const escapar = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** RFC 5545: linhas com mais de 75 bytes são quebradas, e as continuações começam com um espaço. */
function dobrar(linha: string) {
  const enc = new TextEncoder();
  if (enc.encode(linha).length <= 75) return linha;
  const partes: string[] = [];
  let atual = '', bytes = 0, limite = 75;
  for (const ch of Array.from(linha)) {
    const b = enc.encode(ch).length;
    if (bytes + b > limite) { partes.push(atual); atual = ''; bytes = 0; limite = 74; }
    atual += ch; bytes += b;
  }
  partes.push(atual);
  return partes.join('\r\n ');
}

export function gerarIcs(c: Consulta): string {
  const { ini, fim } = intervalo(c);
  const alarme = (gatilho: string, texto: string) => ['BEGIN:VALARM', `TRIGGER:${gatilho}`, 'ACTION:DISPLAY', `DESCRIPTION:${texto}`, 'END:VALARM'];
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AgendaClinica//Consultas//PT-BR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:consulta-${c.id}@agendaclinica`,
    `DTSTAMP:${fmtUtc(new Date())}`,
    `DTSTART:${fmtLocal(ini)}`,
    `DTEND:${fmtLocal(fim)}`,
    `SUMMARY:${escapar(titulo(c))}`,
    `LOCATION:${escapar(local(c))}`,
    `DESCRIPTION:${escapar(descricao(c))}`,
    ...alarme('-P1D', 'Você tem uma consulta amanhã'),
    ...alarme('-PT1H', 'Sua consulta começa em 1 hora'),
    'END:VEVENT', 'END:VCALENDAR',
  ].map(dobrar).join('\r\n') + '\r\n';
}

export function baixarIcs(c: Consulta) {
  const blob = new Blob([gerarIcs(c)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `consulta-${c.data}-${c.hora.replace(':', 'h')}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function urlGoogleAgenda(c: Consulta) {
  const { ini, fim } = intervalo(c);
  const q = new URLSearchParams({ action: 'TEMPLATE', text: titulo(c), dates: `${fmtLocal(ini)}/${fmtLocal(fim)}`, details: descricao(c), location: local(c) });
  return `https://calendar.google.com/calendar/render?${q}`;
}

export function urlOutlook(c: Consulta) {
  const { ini, fim } = intervalo(c);
  const q = new URLSearchParams({
    path: '/calendar/action/compose', rru: 'addevent', subject: titulo(c),
    startdt: fmtIso(ini), enddt: fmtIso(fim), location: local(c), body: descricao(c),
  });
  return `https://outlook.live.com/calendar/0/deeplink/compose?${q}`;
}
