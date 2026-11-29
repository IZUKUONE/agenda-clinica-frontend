import { Consulta } from '@/types';
import { HOJE, mesCurto, mesNome, parse, toIso } from '@/lib/datas';

const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
type Props = { ativas: Consulta[]; mes: Date; sel: string; onSel: (d: string) => void; onMes: (d: Date) => void };

export default function Calendario({ ativas, mes, sel, onSel, onMes }: Props) {
  const ano = mes.getFullYear(), m = mes.getMonth();
  const off = new Date(ano, m, 1).getDay();
  const total = Math.ceil((off + new Date(ano, m + 1, 0).getDate()) / 7) * 7;
  const celulas = Array.from({ length: total }, (_, i) => new Date(ano, m, 1 - off + i));
  return (
    <section className="card p-3 sm:p-5" aria-label="Calendário de consultas">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold first-letter:uppercase">{mesNome(mes)} de {ano}</h2>
        <div className="flex flex-wrap gap-2">
          <button className="btn-outline" onClick={() => onMes(new Date(ano, m - 1, 1))}>Anterior</button>
          <button className="btn-outline" onClick={() => onMes(parse(HOJE))}>Hoje</button>
          <button className="btn-outline" onClick={() => onMes(new Date(ano, m + 1, 1))}>Próximo</button>
        </div>
      </div>
      <p className="mt-3 text-sm text-brand-muted">Selecione um dia com consulta para ver os detalhes.</p>
      <div className="mt-4">
        <div className="grid grid-cols-7 border-l border-t border-brand-line text-sm">
          {DIAS.map((d) => <div key={d} className="border-b border-r border-brand-line py-2 text-center text-xs font-semibold sm:text-sm">{d}</div>)}
          {celulas.map((d) => {
            const s = toIso(d), c = ativas.find((x) => x.data === s), fora = d.getMonth() !== m, ativo = s === sel;
            const cor = ativo ? 'bg-brand text-white' : c ? 'bg-brand-light' : fora ? 'bg-brand-bg text-brand-muted' : 'bg-white';
            const apagada = fora && !c;
            return (
              <button key={s} disabled={!c} onClick={() => onSel(s)} aria-pressed={ativo}
                aria-label={`${d.getDate()} de ${mesNome(d)}${c ? `, consulta às ${c.hora}` : ', livre'}`}
                className={`min-h-[56px] min-w-0 border-b border-r border-brand-line p-1 text-left disabled:cursor-default sm:min-h-[72px] sm:p-2 ${cor}`}>
                {apagada ? (
                  <span className="block text-[11px] font-semibold leading-tight sm:text-sm">{d.getDate()} {mesCurto(d)}.</span>
                ) : (
                  <>
                    <span className="block font-semibold">{d.getDate()}</span>
                    <span className="block text-[10px] leading-tight sm:text-xs">{c ? `${c.status === 'Confirmada' ? '✓' : '◷'} ${c.hora}` : 'Livre'}</span>
                    {ativo && <span className="mt-0.5 block text-[9px] font-medium leading-tight sm:text-[10px]">Selecionado</span>}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-4 text-sm text-brand-muted">
        <b className="text-brand">✓ / ◷ Com consulta</b> &nbsp; Selecionado: dia em destaque<br />
        <span className="mt-1 inline-block">Livre: sem consulta agendada • Hoje: {parse(HOJE).getDate()} de {mesNome(parse(HOJE))} de {parse(HOJE).getFullYear()}</span>
      </p>
    </section>
  );
}
