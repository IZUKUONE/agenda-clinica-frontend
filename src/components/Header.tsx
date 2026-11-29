'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, Menu, Plus, User, X } from 'lucide-react';
import { useSessao } from '@/lib/auth';
import { sair } from '@/services/api';

const links = [['/', 'Início'], ['/buscar', 'Buscar consultas'], ['/agenda', 'Minha agenda'], ['/ajuda', 'Ajuda']];

export default function Header() {
  const p = usePathname();
  const router = useRouter();
  const { sessao, pronto } = useSessao();
  const [aberto, setAberto] = useState(false);
  useEffect(() => { setAberto(false); }, [p]);
  const sairDaConta = async () => { await sair(); router.push('/'); };
  return (
    <header className="border-b border-brand-line bg-white">
      <nav aria-label="Principal" className="container-x flex flex-wrap items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-brand">
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white"><Plus size={16} strokeWidth={3} /></span>
          AgendaClínica
        </Link>
        <button type="button" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={aberto} aria-controls="menu-principal"
          onClick={() => setAberto(!aberto)} className="rounded-lg p-2 text-brand hover:bg-brand-soft md:hidden">
          {aberto ? <X size={24} /> : <Menu size={24} />}
        </button>
        <ul id="menu-principal" className={`${aberto ? 'flex' : 'hidden'} w-full flex-col gap-1 pt-3 text-sm md:flex md:w-auto md:flex-row md:items-center md:pt-0`}>
          {links.map(([href, label]) => {
            const ativo = href === '/' ? p === '/' : p.startsWith(href);
            return (
              <li key={href}>
                <Link href={href} aria-current={ativo ? 'page' : undefined}
                  className={`block rounded-lg px-3 py-3 md:py-2 ${ativo ? 'bg-brand-light font-semibold text-brand' : 'hover:bg-brand-soft'}`}>
                  {label}
                </Link>
              </li>
            );
          })}
          {pronto && (
            <li className="mt-1 border-t border-brand-line pt-2 md:ml-2 md:mt-0 md:border-0 md:pt-0">
              {sessao ? (
                <button type="button" onClick={sairDaConta} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 font-medium text-brand hover:bg-brand-soft">
                  <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-brand-light"><User size={18} /></span>
                  Sair <LogOut aria-hidden size={16} />
                </button>
              ) : (
                <Link href="/entrar" className="btn-outline w-full md:w-auto">Entrar</Link>
              )}
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
