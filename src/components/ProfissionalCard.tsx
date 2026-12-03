'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { extenso } from '@/lib/datas';
import { fotoMedico } from '@/lib/imagens';
import { useSessao } from '@/lib/auth';
import { criarConsulta } from '@/services/api';
import { Atendimento, ProfissionalDisponivel } from '@/types';

export default function ProfissionalCard({ p, tipo, convenio }: { p: ProfissionalDisponivel; tipo: Atendimento; convenio?: string }) {
  const router = useRouter();
  const [hora, setHora] = useState(p.proximosHorarios[0]);
  const foto = fotoMedico(p.nome);
  const { sessao } = useSessao();
  const [busy, setBusy] = useState(false);
  const [erro, setErro] = useState('');
  // Com sessão, agenda na hora e abre a consulta confirmada. Sem sessão, passa pelo login e pela revisão.
  const escolher = async () => {
    const conv = convenio ?? p.convenios[0];
    if (!sessao) {
      router.push(`/confirmar?${new URLSearchParams({ prof: String(p.id), data: p.proximaData, hora, tipo, conv })}`);
      return;
    }
    setBusy(true); setErro('');
    try {
      const nova = await criarConsulta({ profissionalId: p.id, data: p.proximaData, hora, tipo, convenio: conv });
      router.push(`/confirmar?id=${nova.id}`);
    } catch (e) { setErro((e as Error).message); setBusy(false); }
  };
  return (
    <article className="card flex flex-col gap-4 p-4 sm:p-5 md:flex-row md:justify-between">
      <div className="flex gap-4">
        {foto ? (
          <Image src={foto} alt={`Foto de ${p.nome}`} className="h-14 w-14 shrink-0 rounded-full bg-brand-light object-cover sm:h-16 sm:w-16" />
        ) : (
          <div aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-light text-lg font-bold text-brand sm:h-16 sm:w-16">
            {p.nome.replace(/^(Dra?\.) /, '').split(' ').slice(0, 2).map((n) => n[0]).join('')}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="text-lg font-bold sm:text-xl">{p.nome}</h3>
          <p className="text-sm text-brand-muted">{p.especialidade} • {p.crm}</p>
          <p className="mt-4 text-xs text-brand-muted">Convênios aceitos</p>
          <p className="text-sm">{p.convenios.join(' • ')}</p>
          <p className="mt-3 text-sm font-medium">{p.local}{p.bairro !== 'Online' && ` • ${p.bairro}`}</p>
          <p className="text-xs text-brand-muted">{p.endereco}</p>
        </div>
      </div>
      <div className="rounded-lg border border-emerald-300 bg-brand-light p-4 md:w-80 md:shrink-0 md:self-start">
        <p className="text-xs font-bold text-brand">PRÓXIMOS HORÁRIOS</p>
        <p className="mt-1 font-bold text-brand">{extenso(p.proximaData)}</p>
        <div className="my-3 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Horários">
          {p.proximosHorarios.map((h) => (
            <button key={h} role="radio" aria-checked={h === hora} onClick={() => setHora(h)}
              className={`flex-1 rounded-lg border px-2 py-2.5 text-sm ${h === hora ? 'border-brand bg-brand font-bold text-white' : 'border-brand-line bg-white text-brand'}`}>{h}</button>
          ))}
        </div>
        <button className="btn-primary w-full" disabled={busy} onClick={escolher}>{busy ? 'Agendando…' : 'Escolher horário'}</button>
        {erro && <p role="alert" className="mt-2 text-sm text-red-700">{erro}</p>}
      </div>
    </article>
  );
}