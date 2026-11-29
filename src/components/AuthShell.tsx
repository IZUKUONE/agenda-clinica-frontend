import Link from 'next/link';
import { ArrowLeft, Plus } from 'lucide-react';

type Props = {
  titulo: React.ReactNode; texto: string; ilustracao: React.ReactNode;
  topo: { href: string; label: string }; estreito?: boolean; children: React.ReactNode;
};

export default function AuthShell({ titulo, texto, ilustracao, topo, estreito, children }: Props) {
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      <aside className="flex flex-col bg-[#edf7f0] px-5 py-5 sm:px-8 lg:min-h-screen lg:px-12 lg:py-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-brand">
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white"><Plus size={16} strokeWidth={3} /></span>
          AgendaClínica
        </Link>
        <div aria-hidden className="hidden flex-1 items-center justify-center py-8 lg:flex">{ilustracao}</div>
        <div className="mt-5 lg:mt-0 lg:pb-16">
          <h2 className="text-2xl font-bold leading-tight text-brand sm:text-3xl">{titulo}</h2>
          <p className="mt-2 max-w-sm text-brand-muted lg:mt-3">{texto}</p>
        </div>
      </aside>
      <div className="flex flex-col px-5 py-5 sm:px-10 lg:min-h-screen lg:px-14 lg:py-8">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-2 py-2 text-sm font-medium text-brand hover:underline"><ArrowLeft size={16} aria-hidden /> Voltar ao início</Link>
          <Link href={topo.href} className="btn-outline">{topo.label}</Link>
        </div>
        <div className="flex flex-1 items-center py-8 lg:py-10">
          <div className={`mx-auto w-full ${estreito ? 'max-w-md' : 'max-w-xl'}`}>{children}</div>
        </div>
        <p className="flex flex-wrap justify-center gap-x-3 gap-y-1 pt-4 text-sm text-brand-muted">
          <Link href="/ajuda" className="hover:underline">Central de ajuda</Link><span aria-hidden>|</span>
          <Link href="/ajuda" className="hover:underline">Contato</Link><span aria-hidden>|</span>
          <Link href="/ajuda" className="hover:underline">Termos de uso</Link>
        </p>
      </div>
    </div>
  );
}

export function Divisor({ texto }: { texto: string }) {
  return (
    <div className="my-4 flex items-center gap-3 text-xs font-medium uppercase text-brand-muted">
      <span className="h-px flex-1 bg-brand-line" />{texto}<span className="h-px flex-1 bg-brand-line" />
    </div>
  );
}

export function BotaoGoogle({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="btn-outline w-full gap-3 !text-brand-ink">
      <svg aria-hidden width="18" height="18" viewBox="0 0 48 48">
        <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
        <path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z" />
        <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
      </svg>
      Continuar com Google
    </button>
  );
}

export function IlustracaoCalendario() {
  return (
    <svg viewBox="0 0 260 220" className="w-64" fill="none" stroke="#235e3f" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <rect x="62" y="30" width="136" height="130" rx="16" fill="#fff" />
      <path d="M62 56a16 16 0 0 1 16-16h104a16 16 0 0 1 16 16v14H62z" fill="#235e3f" />
      <rect x="92" y="14" width="12" height="28" rx="6" fill="#c0e6d0" /><rect x="156" y="14" width="12" height="28" rx="6" fill="#c0e6d0" />
      <circle cx="130" cy="112" r="30" fill="#edf7f0" stroke="none" />
      <path d="m114 112 12 12 22-24" strokeWidth="9" />
      <path d="M40 120c-6 22 2 50 8 56l36-4c8-2 12-8 6-14l-20-8 4-14c2-6-4-10-8-4l-8 12" fill="#c0e6d0" />
      <path d="M220 120c6 22-2 50-8 56l-36-4c-8-2-12-8-6-14l20-8-4-14c-2-6 4-10 8-4l8 12" fill="#c0e6d0" />
    </svg>
  );
}

export function IlustracaoPrancheta() {
  return (
    <svg viewBox="0 0 260 240" className="w-64" fill="none" stroke="#235e3f" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <rect x="50" y="40" width="130" height="150" rx="10" fill="#fff" />
      <path d="M50 50a10 10 0 0 1 10-10h110a10 10 0 0 1 10 10v22H50z" fill="#c0e6d0" />
      <rect x="92" y="28" width="46" height="20" rx="8" fill="#235e3f" />
      <rect x="66" y="88" width="62" height="62" rx="16" fill="#edf7f0" />
      <circle cx="97" cy="110" r="10" fill="#8a9a90" /><path d="M80 142a17 14 0 0 1 34 0z" fill="#c0e6d0" />
      <path d="M150 100h26M163 87v26" stroke="#235e3f" strokeWidth="9" />
      <circle cx="108" cy="176" r="14" fill="#c0e6d0" /><circle cx="108" cy="176" r="6" fill="#fff" />
      <path d="M190 78c-6 20-4 36 6 48 8 10 16 12 16 40" />
      <path d="M212 166c-4 26-30 34-44 20" strokeWidth="5" />
      <path d="M40 150c-12 4-16 20-10 34" stroke="#235e3f" /><path d="M32 160c14-6 24 6 12 16" fill="#c0e6d0" />
    </svg>
  );
}
