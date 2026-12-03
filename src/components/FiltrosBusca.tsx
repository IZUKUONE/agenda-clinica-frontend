'use client';
import { useEffect, useState } from 'react';
import { opcoes } from '@/services/api';
import { Atendimento, Filtros, Opcoes } from '@/types';

type Props = { inicial?: Filtros; onBuscar: (f: Filtros) => void; variante?: 'home' | 'busca' };

const EXEMPLOS = { local: 'Ex.: Hospital Dom Malan', bairro: 'Ex.: Centro, São José', cidade: 'Ex.: Petrolina' } as const;

export default function FiltrosBusca({ inicial = {}, onBuscar, variante = 'busca' }: Props) {
  const home = variante === 'home';
  const [f, setF] = useState<Filtros>({ tipo: 'Presencial', ...inicial });
  const [o, setO] = useState<Opcoes>();
  const chave = JSON.stringify(inicial);
  useEffect(() => { opcoes().then(setO).catch(() => undefined); }, []);
  useEffect(() => { setF({ tipo: 'Presencial', ...(JSON.parse(chave) as Filtros) }); }, [chave]);

  // Com uma clínica escolhida, bairro e cidade vêm do cadastro dela.
  const unidade = o?.unidades.find((u) => u.local === f.local);
  const atual: Filtros = unidade ? { ...f, bairro: unidade.bairro, cidade: unidade.cidade } : f;

  const alterar = (k: keyof Filtros, v: string | undefined) => {
    const novo: Filtros = { ...atual, [k]: v };
    // Trocar ou limpar a clínica descarta o bairro e a cidade da anterior.
    if (k === 'local') { novo.bairro = undefined; novo.cidade = undefined; }
    // Escolher outro bairro ou cidade desmarca a clínica, para a busca não ficar contraditória.
    if (unidade && (k === 'bairro' || k === 'cidade') && v !== unidade[k]) {
      novo.local = undefined;
      if (k === 'cidade') novo.bairro = undefined;
    }
    setF(novo);
  };

  const campo = (k: keyof Filtros, label: string, itens: string[] | undefined, vazio: string, dica?: string) => (
    <div>
      <label htmlFor={`f-${k}`} className="mb-1 block text-sm font-medium">{label}</label>
      <select id={`f-${k}`} className={`select ${atual[k] ? '' : 'text-brand-muted'}`} value={atual[k] ?? ''} onChange={(e) => alterar(k, e.target.value || undefined)}>
        <option value="">{vazio}</option>
        {itens?.map((i) => <option key={i} value={i}>{i}</option>)}
      </select>
      {home && dica && <p className="mt-1 text-xs text-brand-muted">{dica}</p>}
    </div>
  );

  return (
    <form className="card p-4 sm:p-6" onSubmit={(e) => { e.preventDefault(); onBuscar(atual); }}>
      {!home && (
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold">Como você quer se consultar?</h2>
          <p className="text-sm text-brand-muted">Preencha apenas os filtros que desejar.</p>
        </div>
      )}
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
        {campo('local', 'Local de atendimento', o?.locais, home ? EXEMPLOS.local : 'Todas as unidades')}
        {campo('cidade', 'Cidade', o?.cidades, home ? EXEMPLOS.cidade : 'Todas as cidades')}
        {campo('bairro', 'Bairro/Região', o?.bairros, home ? EXEMPLOS.bairro : 'Todos os bairros')}
        {campo('convenio', 'Convênio', o?.convenios, 'Todos os convênios', 'Unimed, Amil, Bradesco Saúde e SulAmérica.')}
        {campo('especialidade', 'Especialidade', o?.especialidades, 'Todas as especialidades', 'Cardiologia, Neurologia, Pediatria e outras.')}
      </div>
      <div className={`mt-5 flex flex-wrap items-center gap-3 ${home ? 'justify-center' : 'justify-between'}`}>
        {!home && <p className="text-sm text-brand-muted">Você revisa os dados antes de confirmar.</p>}
        <div className="flex w-full gap-2 sm:w-auto">
          <button type="button" className="btn-outline flex-1 sm:flex-none" onClick={() => { setF({ tipo: 'Presencial' }); onBuscar({ tipo: 'Presencial' }); }}>Limpar filtros</button>
          <button type="submit" className="btn-primary flex-1 sm:flex-none">Buscar horários</button>
        </div>
      </div>
    </form>
  );
}
