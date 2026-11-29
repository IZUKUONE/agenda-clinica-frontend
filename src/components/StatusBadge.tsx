import { Status } from '@/types';
const estilo: Record<Status, [string, string]> = {
  Confirmada: ['✓', 'bg-emerald-200 text-brand'], Agendada: ['◷', 'bg-emerald-300 text-brand'],
  Concluída: ['✓', 'bg-brand-bg text-brand-ink border border-brand-line'], Cancelada: ['×', 'bg-brand-bg text-brand-ink border border-brand-line'],
};
/** `bloco` = faixa de largura total (painel lateral do calendário); padrão = etiqueta compacta (lista). */
export default function StatusBadge({ status, bloco = false }: { status: Status; bloco?: boolean }) {
  const [icone, cls] = estilo[status];
  return bloco
    ? <div className={`rounded-md px-3 py-2 font-bold ${cls}`}>{icone} {status}</div>
    : <span className={`inline-block rounded-md px-2.5 py-1 text-xs font-bold ${cls}`}>{icone} {status}</span>;
}
