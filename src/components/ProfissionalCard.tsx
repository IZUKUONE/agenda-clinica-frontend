'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { extenso } from '@/lib/datas';
import { Atendimento, ProfissionalDisponivel } from '@/types';

export default function ProfissionalCard({ p, tipo, convenio }: { p: ProfissionalDisponivel; tipo: Atendimento; convenio?: string }) {
  const router = useRouter();
  const [hora, setHora] = useState(p.proximosHorarios[0]);
  const escolher = () => {
    const q = new URLSearchParams({ prof: String(p.id), data: p.proximaData, hora, tipo, conv: convenio ?? p.convenios[0] });
    router.push(`/confirmar?${q}`);
  };
  return (
    <article className="card flex flex-col gap-4 p-5 md:flex-row md:justify-between">
      <div className="flex gap-4">
        <div aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-light text-lg font-bold text-brand">
          {p.nome.replace(/^(Dra?\.) /, '').split(' ').slice(0, 2).map((n) => n[0]).join('')}
        </div>
        <div className="min-w-0">
          <h3 className="text-xl font-bold">{p.nome}</h3>
          <p className="text-sm text-brand-muted">{p.especialidade} • {p.crm}</p>
          <p className="mt-4 text-xs text-brand-muted">Convênios aceitos</p>
          <p className="text-sm">{p.convenios.join(' • ')}</p>
          <p className="mt-3 text-sm font-medium">{p.local}{p.bairro !== 'Online' && ` • ${p.bairro}`}</p>
          <p className="text-xs text-brand-muted">{p.endereco}</p>
        </div>
      </div>
      <div className="rounded-lg border border-emerald-300 bg-brand-light p-4 md:w-80">
        <p className="text-xs font-bold text-brand">PRÓXIMOS HORÁRIOS</p>
        <p className="mt-1 font-bold text-brand">{extenso(p.proximaData)}</p>
        <div className="my-3 flex gap-2" role="radiogroup" aria-label="Horários">
          {p.proximosHorarios.map((h) => (
            <button key={h} role="radio" aria-checked={h === hora} onClick={() => setHora(h)}
              className={`flex-1 rounded-lg border px-2 py-2 text-sm ${h === hora ? 'border-brand bg-brand font-bold text-white' : 'border-brand-line bg-white text-brand'}`}>{h}</button>
          ))}
        </div>
        <button className="btn-primary w-full" onClick={escolher}>Escolher horário</button>
      </div>
    </article>
  );
}
