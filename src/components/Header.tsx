'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import { useSessao } from '@/lib/auth';
import { sair } from '@/services/api';

const links = [['/', 'Início'], ['/buscar', 'Buscar consultas'], ['/agenda', 'Minha agenda'], ['/ajuda', 'Ajuda']];

export default function Header() {
  const p = usePathname();
  const router = useRouter();
  const { sessao, pronto } = useSessao();
  return (
    <header className="border-b border-brand-line bg-white">
      <nav aria-label="Principal" className="container-x flex flex-wrap items-center justify-between gap-2 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-brand">
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white"><Plus size={16} strokeWidth={3} /></span>
          AgendaClínica
        </Link>
        <ul className="flex flex-wrap gap-1 text-sm">
          {links.map(([href, label]) => {
            const ativo = href === '/' ? p === '/' : p.startsWith(href);
            return (
              <li key={href}>
                <Link href={href} aria-current={ativo ? 'page' : undefined}
                  className={`block rounded-lg px-3 py-2 ${ativo ? 'bg-brand-light font-semibold text-brand' : 'hover:bg-brand-soft'}`}>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2 text-sm">
          {pronto && (sessao ? (
            <>
              <span className="hidden sm:inline">Olá, <b>{sessao.nome.split(' ')[0]}</b></span>
              <button className="btn-outline" onClick={async () => { await sair(); router.push('/'); }}>Sair</button>
            </>
          ) : (
            <>
              <Link href="/entrar" className="btn-outline">Entrar</Link>
              <Link href="/cadastro" className="btn-primary">Criar conta</Link>
            </>
          ))}
        </div>
      </nav>
    </header>
  );
}
