'use client';
import { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import StatusBadge from '@/components/StatusBadge';
import { ModalAdicionarCalendario, ModalCancelar } from '@/components/ModaisAgenda';
import { extensoLongo, fimConsulta, HOJE } from '@/lib/datas';
import { partesEndereco } from '@/lib/consulta';
import { useSessao } from '@/lib/auth';
import { cancelarConsulta, criarConsulta, listarConsultas, obterPaciente, obterProfissional } from '@/services/api';
import { Atendimento, Consulta, Paciente, Profissional } from '@/types';

/**
 * Antes de agendar: /confirmar?prof=…&data=…&hora=… (revisão).
 * Depois de agendar: /confirmar?id=… (mesmo cartão, com status e ações).
 */
function Confirmar() {
  const sp = useSearchParams();
  const router = useRouter();
  const { sessao, pronto } = useSessao();
  const [p, setP] = useState<Profissional>();
  const [c, setC] = useState<Consulta>();
  const [paciente, setPaciente] = useState<Paciente>();
  const [erro, setErro] = useState('');
  const [busy, setBusy] = useState(false);
  const [modal, setModal] = useState<'adicionar' | 'cancelar'>();
  const id = Number(sp.get('id'));
  const prof = Number(sp.get('prof'));
  const tipo = (sp.get('tipo') ?? 'Presencial') as Atendimento;

  const carregar = useCallback(async () => {
    const achada = (await listarConsultas()).find((x) => x.id === id);
    if (!achada) throw new Error('Não encontramos essa consulta.');
    setC(achada);
  }, [id]);

  useEffect(() => {
    if (!pronto) return;
    if (!sessao) { router.replace(`/entrar?next=${encodeURIComponent(`/confirmar?${sp.toString()}`)}`); return; }
    obterPaciente().then(setPaciente).catch(() => undefined);
  }, [pronto, sessao, sp, router]);

  useEffect(() => {
    if (id) { if (sessao) carregar().catch((e: Error) => setErro(e.message)); return; }
    obterProfissional(prof).then((x) => (x ? setP(x) : setErro('Não encontramos esse profissional.')));
  }, [id, prof, sessao, carregar]);

  const confirmar = async () => {
    if (!p) return;
    setBusy(true); setErro('');
    try {
      const nova = await criarConsulta({ profissionalId: p.id, data: sp.get('data') ?? '', hora: sp.get('hora') ?? '', tipo, convenio: sp.get('conv') ?? '' });
      setC(nova);
      router.replace(`/confirmar?id=${nova.id}`);
    } catch (e) { setErro((e as Error).message); setBusy(false); }
  };

  const feita = id && c?.id === id ? c : undefined;
  const pendente = !id ? p : undefined;
  if (!sessao) return <div className="container-x py-10 text-brand-muted">Carregando…</div>;
  if (!feita && !pendente) return erro
    ? <div className="container-x py-10"><p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{erro} <Link href="/buscar" className="font-bold underline">Voltar à busca</Link></p></div>
    : <div className="container-x py-10 text-brand-muted">Carregando…</div>;

  const d = feita
    ? { especialidade: feita.especialidade, profissional: feita.profissional, crm: feita.crm, data: feita.data, hora: feita.hora, tipo: feita.tipo, convenio: feita.convenio }
    : { especialidade: pendente!.especialidade, profissional: pendente!.nome, crm: pendente!.crm, data: sp.get('data') ?? '', hora: sp.get('hora') ?? '', tipo, convenio: sp.get('conv') ?? '' };

  let local = 'Teleconsulta';
  let endereco = 'O link de acesso ficará disponível na Minha agenda, no dia da consulta.';
  if (d.tipo === 'Presencial' && feita) {
    const { rua, resto, bairro } = partesEndereco(feita);
    const cidade = resto.split(', ')[1];
    local = [feita.local, bairro].filter(Boolean).join(' • ');
    endereco = cidade ? `${rua} — ${cidade}, PE` : rua;
  } else if (d.tipo === 'Presencial' && pendente) {
    local = `${pendente.local} • ${pendente.bairro}`;
    endereco = `${pendente.endereco}, PE`;
  }
  const ativa = feita && (feita.status === 'Agendada' || feita.status === 'Confirmada') && feita.data >= HOJE;

  return (
    <div className="container-x py-8">
      <Link href="/buscar" className="btn-outline">← Voltar à busca</Link>
      <h1 className="mt-4 text-center text-2xl font-bold sm:text-3xl">Revise sua consulta</h1>
      <div className="card mx-auto mt-6 max-w-xl p-5 sm:p-6">
        {feita && <div className="mb-4"><StatusBadge status={feita.status} /></div>}
        <h2 className="text-2xl font-bold">{d.especialidade}</h2>
        <p className="mt-2 font-bold">{d.profissional} • {d.crm}</p>
        <p className="mt-4 text-sm font-medium">{extensoLongo(d.data)} • {d.hora} às {fimConsulta(d.hora)} • {d.tipo}</p>
        <p className="mt-4 text-sm font-bold">{local}</p>
        <p className="text-sm text-brand-muted">{endereco}</p>
        <p className="mt-4 text-sm">Convênio: {d.convenio}</p>
        <p className="mt-4 text-sm">Paciente: {paciente?.nome ?? sessao.nome}</p>
        {erro && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{erro}</p>}
        <div className="mt-5 grid gap-2">
          {!feita && <>
            <button className="btn-primary" disabled={busy} onClick={confirmar}>{busy ? 'Confirmando…' : 'Confirmar consulta'}</button>
            <Link href="/buscar" className="btn-outline">Alterar horário</Link>
          </>}
          {ativa && <>
            <button className="btn-primary" onClick={() => router.push('/agenda?msg=agendada')}>Confirmar consulta</button>
            <button className="btn-outline" onClick={() => setModal('adicionar')}>Adicionar ao meu calendário</button>
            <button className="btn-outline" onClick={() => setModal('cancelar')}>Cancelar consulta</button>
          </>}
        </div>
      </div>

      {feita && modal === 'adicionar' && <ModalAdicionarCalendario c={feita} onClose={() => setModal(undefined)} />}
      {feita && modal === 'cancelar' && <ModalCancelar c={feita} onClose={() => setModal(undefined)} onConfirm={async () => {
        await cancelarConsulta(feita.id); router.push('/agenda');
      }} />}
    </div>
  );
}
export default function Page() { return <Suspense><Confirmar /></Suspense>; }