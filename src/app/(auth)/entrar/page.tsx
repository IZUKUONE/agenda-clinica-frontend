'use client';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import AuthShell, { BotaoGoogle, Divisor, IlustracaoCalendario } from '@/components/AuthShell';
import CampoSenha from '@/components/CampoSenha';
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
    <AuthShell estreito ilustracao={<IlustracaoCalendario />} topo={{ href: `/cadastro?next=${encodeURIComponent(next)}`, label: 'Criar conta' }}
      titulo={<>Bem-vindo(a)<br className="hidden lg:block" /> novamente</>} texto="Acesse sua conta para agendar e acompanhar suas consultas.">
      <h1 className="text-3xl font-bold">Entrar</h1>
      <p className="mb-5 mt-1 text-brand-muted">Informe seus dados para acessar sua conta.</p>
      <form onSubmit={enviar} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">E-mail</label>
          <input id="email" type="email" required autoComplete="email" placeholder="voce@exemplo.com" className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <CampoSenha id="senha" label="Senha" value={senha} onChange={setSenha} placeholder="Digite sua senha" autoComplete="current-password"
          extra={<Link href={`/esqueci-senha?next=${encodeURIComponent(next)}`} className="text-sm font-bold text-brand hover:underline">Esqueci minha senha</Link>} />
        {erro && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{erro}</p>}
        <button type="submit" className="btn-primary w-full" disabled={busy}>{busy ? 'Entrando…' : 'Entrar'}</button>
      </form>
      <Divisor texto="Ou entre com" />
      <BotaoGoogle onClick={() => setErro('O acesso com Google ainda não está disponível. Entre com e-mail e senha.')} />
      <p className="mt-5 text-center text-sm text-brand-muted">
        Ainda não tem conta? <Link href={`/cadastro?next=${encodeURIComponent(next)}`} className="font-bold text-brand underline">Criar conta</Link>
      </p>
    </AuthShell>
  );
}
export default function Page() { return <Suspense><Entrar /></Suspense>; }
