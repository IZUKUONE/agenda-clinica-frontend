'use client';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { extensoLongo } from '@/lib/datas';
import { useSessao } from '@/lib/auth';
import { criarConsulta, obterPaciente, obterProfissional } from '@/services/api';
import { Atendimento, Paciente, Profissional } from '@/types';

function Confirmar() {
  const sp = useSearchParams();
  const router = useRouter();
  const [p, setP] = useState<Profissional>();
  const { sessao, pronto } = useSessao();
  const [paciente, setPaciente] = useState<Paciente>();
  const [erro, setErro] = useState('');
  const [busy, setBusy] = useState(false);
  const data = sp.get('data') ?? '', hora = sp.get('hora') ?? '', tipo = (sp.get('tipo') ?? 'Presencial') as Atendimento, conv = sp.get('conv') ?? '';

  useEffect(() => {
    obterProfissional(Number(sp.get('prof'))).then((x) => (x ? setP(x) : setErro('Não encontramos esse profissional.')));
  }, [sp]);

  useEffect(() => {
    if (!pronto) return;
    if (!sessao) { router.replace(`/entrar?next=${encodeURIComponent(`/confirmar?${sp.toString()}`)}`); return; }
    obterPaciente().then(setPaciente).catch(() => undefined);
  }, [pronto, sessao, sp, router]);

  const confirmar = async () => {
    if (!p) return;
    setBusy(true); setErro('');
    try { await criarConsulta({ profissionalId: p.id, data, hora, tipo, convenio: conv }); router.push('/agenda?msg=agendada'); }
    catch (e) { setErro((e as Error).message); setBusy(false); }
  };
  if (!sessao) return <div className="container-x py-10 text-brand-muted">Carregando…</div>;
  if (!p) return erro
    ? <div className="container-x py-10"><p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{erro} <Link href="/buscar" className="font-bold underline">Voltar à busca</Link></p></div>
    : <div className="container-x py-10 text-brand-muted">Carregando…</div>;
  const [h, m] = hora.split(':').map(Number);
  const fim = `${String(m + 30 >= 60 ? h + 1 : h).padStart(2, '0')}:${String((m + 30) % 60).padStart(2, '0')}`;

  return (
    <div className="container-x max-w-4xl py-8">
      <Link href="/buscar" className="btn-outline">← Voltar à busca</Link>
      <p className="mt-4 text-sm font-bold text-brand">1. Buscar consulta → 2. Revisar e confirmar</p>
      <h1 className="mt-4 text-2xl font-bold sm:text-3xl">Revise sua consulta</h1>
      <p className="mb-6 mt-2 text-brand-muted">Confira o profissional, o local e o horário antes de confirmar.</p>
      <div className="card grid gap-6 p-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold">{p.especialidade}</h2>
          <p className="mt-3 font-bold">{p.nome} • {p.crm}</p>
          <div className="my-4 rounded-lg bg-brand-light p-4 text-brand">
            <p className="text-lg font-bold">{extensoLongo(data)}</p>
            <p className="mt-1 font-bold">{hora} às {fim} • {tipo}</p>
          </div>
          <p className="font-bold">{p.local}{p.bairro !== 'Online' && ` • ${p.bairro}`}</p>
          <p className="text-sm text-brand-muted">{p.endereco}</p>
          <p className="mt-3 font-bold">Convênio: {conv}</p>
          <p className="mt-3 font-bold">Paciente: {paciente?.nome ?? sessao.nome}</p>
          {paciente && <p className="text-sm text-brand-muted">{paciente.email} • {paciente.telefone}</p>}
          <p className="mt-4 font-medium">Seus dados estão corretos?</p>
        </div>
        <aside className="h-fit rounded-xl border border-brand-line bg-brand-bg p-5 text-sm">
          <h3 className="text-lg font-bold">Prepare-se para a consulta</h3>
          <ul className="mt-3 space-y-1 text-brand-muted"><li>• Documento com foto</li><li>• Carteirinha do convênio</li><li>• Exames anteriores, se tiver</li></ul>
          <p className="mt-3 font-bold">Chegue com 15 minutos de antecedência.</p>
          <p className="mt-2 text-brand-muted">Após confirmar, consulte os detalhes em Minha agenda.</p>
        </aside>
      </div>
      {erro && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{erro} <Link href="/buscar" className="font-bold underline">Voltar à busca</Link></p>}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-brand-muted">Você pode remarcar ou cancelar depois, pela Minha agenda.</p>
        <div className="flex gap-2">
          <Link href="/buscar" className="btn-outline">Alterar horário</Link>
          <button className="btn-primary" disabled={busy} onClick={confirmar}>{busy ? 'Confirmando…' : 'Confirmar consulta'}</button>
        </div>
      </div>
    </div>
  );
}
export default function Page() { return <Suspense><Confirmar /></Suspense>; }
