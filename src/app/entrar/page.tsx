'use client';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { destinoSeguro } from '@/lib/auth';
import { entrar } from '@/services/api';

function Entrar() {
  const router = useRouter();
  const sp = useSearchParams();
  const next = destinoSeguro(sp.get('next'));
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [busy, setBusy] = useState(false);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setErro('');
    try { await entrar(email, senha); router.replace(next); }
    catch (err) { setErro((err as Error).message); setBusy(false); }
  };

  return (
    <div className="container-x max-w-md py-10">
      <h1 className="text-center text-2xl font-bold sm:text-3xl">Entrar</h1>
      <p className="mb-6 mt-2 text-center text-brand-muted">Acesse sua conta para agendar e acompanhar suas consultas.</p>
      <form onSubmit={enviar} className="card space-y-4 p-6">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">E-mail</label>
          <input id="email" type="email" required autoComplete="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="senha" className="mb-1 block text-sm font-medium">Senha</label>
          <input id="senha" type="password" required autoComplete="current-password" className="input" value={senha} onChange={(e) => setSenha(e.target.value)} />
        </div>
        {erro && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{erro}</p>}
        <button type="submit" className="btn-primary w-full" disabled={busy}>{busy ? 'Entrando…' : 'Entrar'}</button>
      </form>
      <p className="mt-4 text-center text-sm text-brand-muted">
        Ainda não tem conta? <Link href={`/cadastro?next=${encodeURIComponent(next)}`} className="font-bold text-brand underline">Criar conta</Link>
      </p>
    </div>
  );
}
export default function Page() { return <Suspense><Entrar /></Suspense>; }
