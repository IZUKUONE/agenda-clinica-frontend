import { Consulta } from '@/types';
import { HOJE, mesNome, parse, toIso } from '@/lib/datas';

const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
type Props = { ativas: Consulta[]; mes: Date; sel: string; onSel: (d: string) => void; onMes: (d: Date) => void };

export default function Calendario({ ativas, mes, sel, onSel, onMes }: Props) {
  const ano = mes.getFullYear(), m = mes.getMonth();
  const off = new Date(ano, m, 1).getDay();
  const total = Math.ceil((off + new Date(ano, m + 1, 0).getDate()) / 7) * 7;
  const celulas = Array.from({ length: total }, (_, i) => new Date(ano, m, 1 - off + i));
  return (
    <section className="card p-5" aria-label="Calendário de consultas">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold capitalize">{mesNome(mes)} de {ano}</h2>
        <div className="flex gap-2">
          <button className="btn-outline" onClick={() => onMes(new Date(ano, m - 1, 1))}>Anterior</button>
          <button className="btn-outline" onClick={() => onMes(parse(HOJE))}>Hoje</button>
          <button className="btn-outline" onClick={() => onMes(new Date(ano, m + 1, 1))}>Próximo</button>
        </div>
      </div>
      <p className="mt-3 text-sm text-brand-muted">Selecione um dia com consulta para ver os detalhes.</p>
      <div className="mt-4 overflow-x-auto">
        <div className="grid min-w-[480px] grid-cols-7 border-l border-t border-brand-line text-sm">
          {DIAS.map((d) => <div key={d} className="border-b border-r border-brand-line py-2 text-center font-semibold">{d}</div>)}
          {celulas.map((d) => {
            const s = toIso(d), c = ativas.find((x) => x.data === s), fora = d.getMonth() !== m, ativo = s === sel;
            const cor = ativo ? 'bg-brand text-white' : c ? 'bg-brand-light' : fora ? 'bg-brand-bg text-brand-muted' : 'bg-white';
            return (
              <button key={s} disabled={!c} onClick={() => onSel(s)} aria-pressed={ativo}
                aria-label={`${d.getDate()} de ${mesNome(d)}${c ? `, consulta às ${c.hora}` : ', livre'}`}
                className={`min-h-[64px] border-b border-r border-brand-line p-1.5 text-left ${cor}`}>
                <span className="block font-semibold">{d.getDate()}</span>
                <span className="block text-xs">{c ? `${c.status === 'Confirmada' ? '✓' : '◷'} ${c.hora}` : 'Livre'}</span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-4 text-sm text-brand-muted"><b className="text-brand">✓ / ◷ Com consulta</b> &nbsp; Livre: sem consulta agendada • Hoje: {parse(HOJE).getDate()} de {mesNome(parse(HOJE))} de {parse(HOJE).getFullYear()}</p>
    </section>
  );
}
