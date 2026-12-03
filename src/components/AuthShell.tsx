import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Plus } from 'lucide-react';
import ilustracaoCalendario from '@/assets/images/auth-calendario.webp';
import ilustracaoPrancheta from '@/assets/images/auth-prancheta.webp';
import ilustracaoRecuperarSenha from '@/assets/images/auth-recuperar-senha.webp';
import ilustracaoCodigoEnviado from '@/assets/images/auth-codigo-enviado.webp';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-xl font-bold text-brand">
      <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white"><Plus size={16} strokeWidth={3} /></span>
      AgendaClínica
    </Link>
  );
}

type Props = {
  titulo: React.ReactNode; texto: string; ilustracao: React.ReactNode;
  topo: { href: string; label: string }; estreito?: boolean; children: React.ReactNode;
};

export default function AuthShell({ titulo, texto, ilustracao, topo, estreito, children }: Props) {
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      <aside className="hidden flex-col bg-[#edf7f0] px-12 py-8 lg:flex lg:min-h-screen">
        <Logo />
        <div aria-hidden className="flex flex-1 items-center justify-center py-8">{ilustracao}</div>
        <div className="pb-16">
          <h2 className="text-3xl font-bold leading-tight text-brand">{titulo}</h2>
          <p className="mt-3 max-w-sm text-brand-muted">{texto}</p>
        </div>
      </aside>
      <div className="flex flex-col px-5 py-5 sm:px-10 lg:min-h-screen lg:px-14 lg:py-8">
        <div className="mb-4 lg:hidden"><Logo /></div>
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
  return <Image src={ilustracaoCalendario} alt="" priority className="h-auto w-full max-w-md" />;
}

export function IlustracaoPrancheta() {
  return <Image src={ilustracaoPrancheta} alt="" priority className="h-auto w-full max-w-md" />;
}

export function IlustracaoRecuperarSenha() {
  return <Image src={ilustracaoRecuperarSenha} alt="" priority className="h-auto w-full max-w-md" />;
}

export function IlustracaoCodigoEnviado() {
  return <Image src={ilustracaoCodigoEnviado} alt="" priority className="h-auto w-full max-w-md" />;
}
