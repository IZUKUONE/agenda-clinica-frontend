'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import FiltrosBusca from '@/components/FiltrosBusca';
import ProfissionalCard from '@/components/ProfissionalCard';
import { CONVENIOS } from '@/lib/constantes';
import { toQuery } from '@/lib/query';
import { listarProfissionais } from '@/services/api';
import { Atendimento, Filtros, ProfissionalDisponivel } from '@/types';

const RAPIDAS = ['Cardiologia', 'Neurologia', 'Pediatria', 'Clínica Geral', 'Dermatologia'];

function Busca() {
  const sp = useSearchParams();
  const router = useRouter();
  const qs = sp.toString();
  const f = useMemo(() => ({ tipo: 'Presencial', ...Object.fromEntries(new URLSearchParams(qs)) }) as Filtros, [qs]);
  const [lista, setLista] = useState<ProfissionalDisponivel[]>();
  const [erro, setErro] = useState('');

  useEffect(() => {
    setLista(undefined); setErro('');
    listarProfissionais(f).then(setLista).catch((e: Error) => setErro(e.message));
  }, [f]);
  const ir = (novo: Filtros) => router.push(`/buscar?${toQuery(novo)}`);
  const alternar = (k: 'especialidade' | 'convenio', v: string) => ir({ ...f, [k]: f[k] === v ? undefined : v });

  return (
    <div className="container-x py-10">
      <h1 className="text-center text-2xl font-bold sm:text-3xl">Buscar consultas e horários disponíveis</h1>
      <p className="mb-6 mt-2 text-center text-brand-muted">Encontre o cuidado que você precisa, no melhor horário para você.</p>
      <FiltrosBusca inicial={f} onBuscar={ir} />

      <div className="mt-5 space-y-2 text-sm">
        <div className="flex flex-wrap items-center gap-2"><b>Especialidades</b>
          {RAPIDAS.map((e) => <button key={e} aria-pressed={f.especialidade === e} onClick={() => alternar('especialidade', e)} className={`chip ${f.especialidade === e ? 'chip-on' : ''}`}>{e}</button>)}</div>
        <div className="flex flex-wrap items-center gap-2"><b>Convênios</b>
          {CONVENIOS.map((c) => <button key={c.nome} aria-pressed={f.convenio === c.nome} onClick={() => alternar('convenio', c.nome)} className={`chip ${f.convenio === c.nome ? 'chip-on' : ''}`}>{c.nome}</button>)}</div>
      </div>

      <div className="mt-8" aria-live="polite">
        {erro && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{erro}</p>}
        {!lista && !erro && <p className="text-brand-muted">Buscando horários…</p>}
        {lista && lista.length > 0 && <>
          <h2 className="text-2xl font-bold">{lista.length} {lista.length === 1 ? 'profissional disponível' : 'profissionais disponíveis'}</h2>
          <p className="mb-4 text-brand-muted">{f.cidade ? `Em ${f.cidade}` : 'Em São Paulo'} • escolha um horário para continuar.</p>
          <div className="space-y-4">{lista.map((p) => <ProfissionalCard key={p.id} p={p} tipo={f.tipo as Atendimento} convenio={f.convenio} />)}</div>
          <p className="mt-3 text-sm text-brand-muted">Os horários podem mudar até a confirmação da consulta.</p>
        </>}
        {lista && lista.length === 0 && (
          <div className="card p-8 text-center">
            <h2 className="text-2xl font-bold">Nenhum horário encontrado por aqui</h2>
            <p className="mt-3 text-brand-muted">Não encontramos {f.especialidade ?? 'profissionais'}{f.convenio && ` pelo convênio ${f.convenio}`} em {f.cidade ?? 'São Paulo'}.</p>
            <p className="mt-1 text-brand-muted">Tente outra especialidade ou limpe os filtros.</p>
            <button className="btn-primary mt-5" onClick={() => router.push('/buscar')}>Limpar filtros e buscar</button>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-light p-5">
        <div><p className="font-bold">Precisa de ajuda para agendar?</p><p className="text-sm text-brand-muted">Veja o passo a passo ou fale com a nossa equipe.</p></div>
        <button className="btn-outline" onClick={() => router.push('/ajuda')}>Acessar ajuda</button>
      </div>
    </div>
  );
}
export default function Page() { return <Suspense><Busca /></Suspense>; }
