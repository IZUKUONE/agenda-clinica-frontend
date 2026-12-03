'use client';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { MailCheck } from 'lucide-react';
import AuthShell, { IlustracaoCodigoEnviado, IlustracaoRecuperarSenha } from '@/components/AuthShell';
import { destinoSeguro } from '@/lib/auth';

function EsqueciSenha() {
  const sp = useSearchParams();
  const next = destinoSeguro(sp.get('next'));
  const entrarHref = `/entrar?next=${encodeURIComponent(next)}`;
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [busy, setBusy] = useState(false);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    // Simulação: ainda não há endpoint de recuperação de senha na API.
    // Quando existir, chame-o aqui (ex.: POST /patients/forgot-password) antes de exibir a confirmação.
    await new Promise((r) => setTimeout(r, 700));
    setBusy(false);
    setEnviado(true);
  };

  return (
    <AuthShell estreito ilustracao={enviado ? <IlustracaoCodigoEnviado /> : <IlustracaoRecuperarSenha />} topo={{ href: entrarHref, label: 'Entrar' }}
      titulo={<>Recupere o acesso<br className="hidden lg:block" /> à sua conta</>} texto="Informe o e-mail cadastrado e enviaremos um código para você criar uma nova senha.">
      {enviado ? (
        <div role="status" aria-live="polite">
          <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-brand-soft text-brand"><MailCheck size={24} /></span>
          <h1 className="mt-4 text-3xl font-bold">Código enviado</h1>
          <p className="mt-2 text-brand-muted">
            Enviamos um código de verificação para <strong className="break-all text-brand-ink">{email}</strong>.
            Confira sua caixa de entrada e também a pasta de spam.
          </p>
          <div className="mt-6 grid gap-2">
            <Link href={entrarHref} className="btn-primary w-full">Voltar para o login</Link>
            <button type="button" className="btn-outline w-full" onClick={() => setEnviado(false)}>Usar outro e-mail</button>
          </div>
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-bold">Esqueceu a senha?</h1>
          <p className="mb-5 mt-1 text-brand-muted">Digite o e-mail da sua conta para receber o código de recuperação.</p>
          <form onSubmit={enviar} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">E-mail</label>
              <input id="email" type="email" required autoComplete="email" placeholder="voce@exemplo.com" className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary w-full" disabled={busy}>{busy ? 'Enviando…' : 'Enviar código'}</button>
          </form>
          <p className="mt-5 text-center text-sm text-brand-muted">
            Lembrou a senha? <Link href={entrarHref} className="font-bold text-brand underline">Voltar para o login</Link>
          </p>
        </>
      )}
    </AuthShell>
  );
}
export default function Page() { return <Suspense><EsqueciSenha /></Suspense>; }
