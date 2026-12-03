'use client';
import { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CalendarPlus } from 'lucide-react';
import { useSessao } from '@/lib/auth';
import Calendario from '@/components/Calendario';
import StatusBadge from '@/components/StatusBadge';
import { ModalAdicionarCalendario, ModalCancelar, ModalRemarcar } from '@/components/ModaisAgenda';
import { addDias, br, extenso, fimConsulta, HOJE, parse, semana } from '@/lib/datas';
import { localCurto, partesEndereco } from '@/lib/consulta';
import { cancelarConsulta, listarConsultas, remarcarConsulta } from '@/services/api';
import { Consulta } from '@/types';

type Aviso = { t: string; d: string };
type Periodo = 'todos' | '7' | '30' | 'passados';
const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

function Agenda() {
  const sp = useSearchParams();
  const router = useRouter();
  const { sessao, pronto } = useSessao();
  const [lista, setLista] = useState<Consulta[]>([]);
  const [aba, setAba] = useState<'cal' | 'lista'>('cal');
  const [sel, setSel] = useState<string>();
  const [mes, setMes] = useState<Date>();
  const [periodo, setPeriodo] = useState<Periodo>('todos');
  const [aviso, setAviso] = useState<Aviso | null>(sp.get('msg') === 'agendada' ? { t: 'Consulta agendada.', d: 'Confira os detalhes acima. Você também pode adicioná-la ao seu calendário.' } : null);
  const [cancelando, setCancelando] = useState<Consulta>();
  const [remarcando, setRemarcando] = useState<Consulta>();
  const [adicionando, setAdicionando] = useState<Consulta>();

  const carregar = useCallback(
    () => listarConsultas().then(setLista).catch((e: Error) => setAviso({ t: 'Não foi possível carregar suas consultas.', d: e.message })),
    []);
  useEffect(() => { if (pronto && !sessao) router.replace('/entrar?next=/agenda'); }, [pronto, sessao, router]);
  useEffect(() => { if (sessao) carregar(); }, [sessao, carregar]);
  if (!sessao) return <div className="container-x py-10 text-brand-muted">Carregando…</div>;

  const ativa = (c: Consulta) => (c.status === 'Agendada' || c.status === 'Confirmada') && c.data >= HOJE;
  const futuras = lista.filter(ativa).sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
  const anteriores = lista.filter((c) => !ativa(c)).sort((a, b) => b.data.localeCompare(a.data));
  const dia = sel ?? futuras[0]?.data ?? HOJE;
  const base = mes ?? parse(dia);
  const doDia = futuras.filter((c) => c.data === dia);
  const prox = futuras[0];
  const noPeriodo = (c: Consulta) =>
    periodo === 'todos' ? true
      : periodo === '7' ? c.data >= HOJE && c.data <= addDias(HOJE, 7)
      : periodo === '30' ? c.data >= HOJE && c.data <= addDias(HOJE, 30)
      : c.data < HOJE && c.data >= addDias(HOJE, -30);

  return (
    <div className="container-x py-8">
      <Link href="/" className="btn-outline">← Início</Link>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Minha agenda</h1>
          <p className="mt-2 text-brand-muted">
            {!prox ? 'Nenhuma consulta futura.' : `${futuras.length} ${futuras.length === 1 ? 'consulta futura' : 'consultas futuras'} • próxima: ${extenso(prox.data).split(', ')[1]}, às ${prox.hora}.`}
          </p>
        </div>
        <Link href="/buscar" className="btn-primary">+ Nova consulta</Link>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2">
        <div role="tablist" className="flex gap-2">
          <button role="tab" aria-selected={aba === 'cal'} onClick={() => setAba('cal')} className={aba === 'cal' ? 'btn-primary' : 'btn-outline'}>Calendário</button>
          <button role="tab" aria-selected={aba === 'lista'} onClick={() => setAba('lista')} className={aba === 'lista' ? 'btn-primary' : 'btn-outline'}>Histórico / Lista</button>
        </div>
        <p className="hidden text-sm text-brand-muted sm:block">Seus agendamentos em um só lugar.</p>
      </div>

      <div className="mt-5">
        {aba === 'cal' ? (
          <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
            <Calendario ativas={futuras} mes={base} sel={dia} onSel={setSel} onMes={setMes} />
            <aside className="card h-fit p-5">
              <h2 className="text-xl font-bold">{extenso(dia)}</h2>
              {doDia.length === 0 && <p className="mt-3 text-brand-muted">Nenhuma consulta neste dia.</p>}
              {doDia.length > 0 && <p className="mt-2 text-sm text-brand-muted">{doDia.length} {doDia.length === 1 ? 'consulta' : 'consultas'} neste dia</p>}
              {doDia.map((c) => {
                const { rua, resto } = partesEndereco(c);
                return (
                  <div key={c.id} className="mt-4 space-y-2">
                    <StatusBadge status={c.status} bloco />
                    <h3 className="pt-1 text-xl font-bold">{c.especialidade}</h3>
                    <p className="font-bold">{c.profissional}</p>
                    <p className="text-xs text-brand-muted">{c.crm}</p>
                    <p className="pt-1 text-lg font-bold text-brand">{c.hora} às {fimConsulta(c.hora)}</p>
                    <p className="font-bold">{c.tipo}{c.tipo === 'Presencial' && ` • ${c.local}`}</p>
                    {c.tipo === 'Presencial'
                      ? <p className="text-sm text-brand-muted">{rua}{resto && <><br />{resto}</>}</p>
                      : <p className="text-sm text-brand-muted">O link de acesso ficará disponível aqui, no dia da consulta.</p>}
                    <p className="text-sm">Convênio: {c.convenio}</p>
                    <div className="grid gap-2 pt-2">
                      <button className="btn-primary" onClick={() => setRemarcando(c)}>Remarcar</button>
                      <button className="btn-outline gap-2" onClick={() => setAdicionando(c)}><CalendarPlus size={16} aria-hidden /> Adicionar ao meu calendário</button>
                      <button className="btn-outline" onClick={() => setCancelando(c)}>Cancelar consulta</button>
                    </div>
                    <p className="text-xs text-brand-muted">Nenhuma alteração é feita sem a sua confirmação.</p>
                  </div>
                );
              })}
            </aside>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">Todas as consultas</h2>
              <label className="block">
                <span className="sr-only">Filtrar por período</span>
                <select className="select w-auto font-medium text-brand" value={periodo} onChange={(e) => setPeriodo(e.target.value as Periodo)}>
                  <option value="todos">Período: todos</option>
                  <option value="7">Próximos 7 dias</option>
                  <option value="30">Próximos 30 dias</option>
                  <option value="passados">Últimos 30 dias</option>
                </select>
              </label>
            </div>
            {([['Próximas consultas', futuras.filter(noPeriodo)], ['Consultas anteriores', anteriores.filter(noPeriodo)]] as [string, Consulta[]][]).map(([titulo, itens]) => (
              <section key={titulo} className="space-y-3">
                <h3 className="pt-2 font-bold text-brand-muted">{titulo}</h3>
                {itens.length === 0 && <p className="text-sm text-brand-muted">Nada por aqui ainda.</p>}
                {itens.map((c) => (
                  <article key={c.id} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                    <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:gap-6">
                      <div className="flex flex-wrap items-baseline gap-x-2 sm:block sm:w-28">
                        <p className="text-xs font-bold">{semana(c.data).slice(0, 3).toUpperCase()}</p>
                        <p className="font-bold">{String(parse(c.data).getDate()).padStart(2, '0')} {MESES[parse(c.data).getMonth()]} {parse(c.data).getFullYear()}</p>
                        <p className="text-xl font-bold text-brand">{c.hora}</p>
                      </div>
                      <div>
                        <h4 className="font-bold">{c.especialidade} • {c.profissional}</h4>
                        <p className="text-sm text-brand-muted">{c.tipo === 'Presencial' ? `Presencial • ${localCurto(c)}` : 'Teleconsulta • acesso pela sua agenda'}</p>
                        <div className="mt-2"><StatusBadge status={c.status} /></div>
                      </div>
                    </div>
                    {ativa(c) ? <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:justify-end">
                      <button className="btn-outline flex-1 sm:flex-none" onClick={() => setRemarcando(c)}>Remarcar</button>
                      <button className="btn-outline flex-1 gap-2 sm:flex-none" onClick={() => setAdicionando(c)}><CalendarPlus size={16} aria-hidden /> Adicionar ao calendário</button>
                      <button className="btn-outline flex-1 sm:flex-none" onClick={() => setCancelando(c)}>Cancelar consulta</button></div>
                      : <span className="text-sm text-brand-muted">{c.status === 'Concluída' ? 'Atendimento realizado' : 'Cancelada por você'}</span>}
                  </article>
                ))}
              </section>
            ))}
          </div>
        )}
      </div>

      <div role="status" aria-live="polite" className="mt-6 rounded-xl bg-brand-light p-5">
        {aviso ? <><p className="font-bold">{aviso.t}</p><p className="text-sm text-brand-muted">{aviso.d}</p></>
          : <><p className="font-bold">Seu cuidado, com mais tranquilidade.</p>
            <p className="text-sm text-brand-muted">Para consultas presenciais, chegue com 15 minutos de antecedência e leve documento e carteirinha.</p></>}
      </div>

      {cancelando && <ModalCancelar c={cancelando} onClose={() => setCancelando(undefined)} onConfirm={async () => {
        await cancelarConsulta(cancelando.id); await carregar(); setCancelando(undefined); setSel(undefined);
        setAviso({ t: 'Consulta cancelada. Seu horário foi liberado.', d: `A consulta de ${cancelando.especialidade} de ${extenso(cancelando.data).split(', ')[1]} está no seu histórico. Você pode fazer um novo agendamento.` });
      }} />}
      {adicionando && <ModalAdicionarCalendario c={adicionando} onClose={() => setAdicionando(undefined)} />}
      {remarcando && <ModalRemarcar c={remarcando} onClose={() => setRemarcando(undefined)} onConfirm={async (data, hora) => {
        await remarcarConsulta(remarcando.id, data, hora); await carregar(); setRemarcando(undefined); setSel(data); setMes(parse(data));
        setAviso({ t: 'Consulta remarcada com sucesso.', d: `Novo horário: ${extenso(data).split(', ')[1]}, às ${hora} (${br(data)}). O horário anterior foi liberado.` });
      }} />}
    </div>
  );
}
export default function Page() { return <Suspense><Agenda /></Suspense>; }
