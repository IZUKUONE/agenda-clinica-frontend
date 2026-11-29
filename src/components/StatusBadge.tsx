import { Status } from '@/types';
const estilo: Record<Status, [string, string]> = {
  Confirmada: ['✓', 'bg-emerald-200 text-brand'], Agendada: ['◷', 'bg-emerald-300 text-brand'],
  Concluída: ['✓', 'bg-brand-bg text-brand-ink border border-brand-line'], Cancelada: ['×', 'bg-brand-bg text-brand-ink border border-brand-line'],
};
export default function StatusBadge({ status }: { status: Status }) {
  const [icone, cls] = estilo[status];
  return <span className={`inline-block rounded-md px-2.5 py-1 text-xs font-bold ${cls}`}>{icone} {status}</span>;
}
