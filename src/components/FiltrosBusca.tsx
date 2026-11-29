'use client';
import { useEffect, useState } from 'react';
import { opcoes } from '@/services/api';
import { Atendimento, Filtros, Opcoes } from '@/types';

type Props = { inicial?: Filtros; onBuscar: (f: Filtros) => void };

export default function FiltrosBusca({ inicial = {}, onBuscar }: Props) {
  const [f, setF] = useState<Filtros>({ tipo: 'Presencial', ...inicial });
  const [o, setO] = useState<Opcoes>();
  const chave = JSON.stringify(inicial);
  useEffect(() => { opcoes().then(setO); }, []);
  useEffect(() => { setF({ tipo: 'Presencial', ...(JSON.parse(chave) as Filtros) }); }, [chave]);

  const campo = (k: keyof Filtros, label: string, itens: string[] | undefined, vazio: string) => (
    <div>
      <label htmlFor={`f-${k}`} className="mb-1 block text-sm font-medium">{label}</label>
      <select id={`f-${k}`} className="input" value={f[k] ?? ''} onChange={(e) => setF({ ...f, [k]: e.target.value || undefined })}>
        <option value="">{vazio}</option>
        {itens?.map((i) => <option key={i} value={i}>{i}</option>)}
      </select>
    </div>
  );

  return (
    <form className="card p-5" onSubmit={(e) => { e.preventDefault(); onBuscar(f); }}>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-bold">Como você quer se consultar?</h2>
        <p className="text-sm text-brand-muted">Preencha apenas os filtros que desejar.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <span id="tipo-label" className="mb-1 block text-sm font-medium">Tipo de atendimento</span>
          <div role="radiogroup" aria-labelledby="tipo-label" className="grid grid-cols-2 gap-2">
            {(['Presencial', 'Teleconsulta'] as Atendimento[]).map((t) => (
              <button type="button" key={t} role="radio" aria-checked={f.tipo === t} onClick={() => setF({ ...f, tipo: t })}
                className={`btn-outline ${f.tipo === t ? 'chip-on !font-bold' : ''}`}>
                {f.tipo === t ? '◉' : '○'}&nbsp;{t}
              </button>
            ))}
          </div>
        </div>
        {campo('local', 'Local de atendimento', o?.locais, 'Todas as unidades')}
        {campo('bairro', 'Bairro/Região', o?.bairros, 'Todos os bairros')}
        {campo('cidade', 'Cidade', o?.cidades, 'Todas as cidades')}
        {campo('convenio', 'Convênio', o?.convenios, 'Todos os convênios')}
        {campo('especialidade', 'Especialidade', o?.especialidades, 'Todas as especialidades')}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-brand-muted">Você revisa os dados antes de confirmar.</p>
        <div className="flex w-full gap-2 sm:w-auto">
          <button type="button" className="btn-outline flex-1 sm:flex-none" onClick={() => { setF({ tipo: 'Presencial' }); onBuscar({ tipo: 'Presencial' }); }}>Limpar filtros</button>
          <button type="submit" className="btn-primary flex-1 sm:flex-none">Buscar horários</button>
        </div>
      </div>
    </form>
  );
}
