'use client';
import { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSessao } from '@/lib/auth';
import Calendario from '@/components/Calendario';
import StatusBadge from '@/components/StatusBadge';
import { ModalCancelar, ModalRemarcar } from '@/components/ModaisAgenda';
import { br, extenso, HOJE, parse, semana } from '@/lib/datas';
import { cancelarConsulta, listarConsultas, remarcarConsulta, sair } from '@/services/api';
import { Consulta } from '@/types';

type Aviso = { t: string; d: string };
const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

function Agenda() {
  const sp = useSearchParams();
  const router = useRouter();
  const { sessao, pronto } = useSessao();
  const [lista, setLista] = useState<Consulta[]>([]);
  const [aba, setAba] = useState<'cal' | 'lista'>('cal');
  const [sel, setSel] = useState<string>();
  const [mes, setMes] = useState<Date>();
  const [aviso, setAviso] = useState<Aviso | null>(sp.get('msg') === 'agendada' ? { t: 'Consulta agendada.', d: 'Confira os detalhes acima.' } : null);
  const [cancelando, setCancelando] = useState<Consulta>();
  const [remarcando, setRemarcando] = useState<Consulta>();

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

  const acoes = (c: Consulta) => (
    <div className="flex flex-wrap gap-2">
      <button className="btn-primary flex-1 sm:flex-none" onClick={() => setRemarcando(c)}>Remarcar</button>
      <button className="btn-outline flex-1 sm:flex-none" onClick={() => setCancelando(c)}>Cancelar consulta</button>
    </div>
  );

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
        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden text-sm sm:inline">Olá, <b>{sessao.nome.split(' ')[0]}</b></span>
          <button className="btn-outline" onClick={async () => { await sair(); router.push('/'); }}>Sair da conta</button>
          <Link href="/buscar" className="btn-primary">+ Nova consulta</Link>
        </div>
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
              {doDia.map((c) => (
                <div key={c.id} className="mt-3 space-y-2">
                  <p className="text-sm text-brand-muted">1 consulta neste dia</p>
                  <StatusBadge status={c.status} />
                  <h3 className="text-xl font-bold">{c.especialidade}</h3>
                  <p className="font-bold">{c.profissional}</p>
                  <p className="text-xs text-brand-muted">{c.crm}</p>
                  <p className="text-lg font-bold text-brand">{c.hora}</p>
                  <p className="font-bold">{c.tipo}{c.tipo === 'Presencial' && ` • ${c.local}`}</p>
                  <p className="text-sm text-brand-muted">{c.tipo === 'Presencial' ? c.endereco : 'O link de acesso ficará disponível aqui, no dia da consulta.'}</p>
                  <p className="text-sm">Convênio: {c.convenio}</p>
                  {acoes(c)}
                  <p className="text-xs text-brand-muted">Nenhuma alteração é feita sem a sua confirmação.</p>
                </div>
              ))}
            </aside>
          </div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-2xl font-bold">Todas as consultas</h2>
            {([['Próximas consultas', futuras], ['Consultas anteriores', anteriores]] as [string, Consulta[]][]).map(([titulo, itens]) => (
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
                        <p className="text-sm text-brand-muted">{c.tipo === 'Presencial' ? `Presencial • ${c.local}` : 'Teleconsulta • acesso pela sua agenda'}</p>
                        <div className="mt-2"><StatusBadge status={c.status} /></div>
                      </div>
                    </div>
                    {ativa(c) ? <div className="flex w-full gap-2 sm:w-auto">
                      <button className="btn-outline flex-1 sm:flex-none" onClick={() => setRemarcando(c)}>Remarcar</button>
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
      {remarcando && <ModalRemarcar c={remarcando} onClose={() => setRemarcando(undefined)} onConfirm={async (data, hora) => {
        await remarcarConsulta(remarcando.id, data, hora); await carregar(); setRemarcando(undefined); setSel(data); setMes(parse(data));
        setAviso({ t: 'Consulta remarcada com sucesso.', d: `Novo horário: ${extenso(data).split(', ')[1]}, às ${hora} (${br(data)}). O horário anterior foi liberado.` });
      }} />}
    </div>
  );
}
export default function Page() { return <Suspense><Agenda /></Suspense>; }
