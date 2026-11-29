'use client';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import AuthShell, { BotaoGoogle, Divisor, IlustracaoPrancheta } from '@/components/AuthShell';
import CampoSenha from '@/components/CampoSenha';
import { destinoSeguro } from '@/lib/auth';
import { mascaraCpf, mascaraTelefone } from '@/lib/mascaras';
import { cadastrar } from '@/services/api';

function Cadastro() {
  const router = useRouter();
  const sp = useSearchParams();
  const next = destinoSeguro(sp.get('next'));
  const [f, setF] = useState({ nome: '', cpf: '', email: '', telefone: '', nascimento: '', senha: '', confirma: '' });
  const [erro, setErro] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (f.senha !== f.confirma) { setErro('As senhas não conferem.'); return; }
    setBusy(true); setErro('');
    try {
      const { confirma: _c, ...dados } = f;
      await cadastrar(dados);
      router.replace(next);
    } catch (err) { setErro((err as Error).message); setBusy(false); }
  };

  const campo = (k: keyof typeof f, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void) => (
    <div>
      <label htmlFor={k} className="mb-1 block text-sm font-medium">{label}</label>
      <input id={k} required className="input" value={f[k]} onChange={onChange ?? set(k)} {...props} />
    </div>
  );

  return (
    <AuthShell ilustracao={<IlustracaoPrancheta />} topo={{ href: `/entrar?next=${encodeURIComponent(next)}`, label: 'Entrar' }}
      titulo={<>Crie sua conta no<br className="hidden lg:block" /> AgendaClínica</>} texto="Informe seus dados uma vez e agende suas consultas com poucos cliques.">
      <h1 className="text-3xl font-bold">Criar conta</h1>
      <p className="mb-5 mt-1 text-brand-muted">Preencha seus dados para começar. Todos os campos são obrigatórios.</p>
      <form onSubmit={enviar} className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">{campo('nome', 'Nome completo', { autoComplete: 'name', maxLength: 120, placeholder: 'Digite seu nome completo' })}</div>
        {campo('cpf', 'CPF', { inputMode: 'numeric', placeholder: '000.000.000-00' }, (e) => setF({ ...f, cpf: mascaraCpf(e.target.value) }))}
        {campo('nascimento', 'Data de nascimento', { type: 'date', className: 'input min-h-[42px] appearance-none text-left', autoComplete: 'bday', max: new Date().toISOString().slice(0, 10) })}
        {campo('email', 'E-mail', { type: 'email', autoComplete: 'email', placeholder: 'voce@exemplo.com' })}
        {campo('telefone', 'Telefone com DDD', { inputMode: 'tel', placeholder: '(87) 99999-9999', autoComplete: 'tel' }, (e) => setF({ ...f, telefone: mascaraTelefone(e.target.value) }))}
        <CampoSenha id="senha" label="Senha (mínimo 8 caracteres)" value={f.senha} onChange={(v) => setF({ ...f, senha: v })} placeholder="Crie uma senha" autoComplete="new-password" minLength={8} />
        <CampoSenha id="confirma" label="Confirme a senha" value={f.confirma} onChange={(v) => setF({ ...f, confirma: v })} placeholder="Repita a senha" autoComplete="new-password" minLength={8} />
        {erro && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800 sm:col-span-2">{erro}</p>}
        <button type="submit" className="btn-primary sm:col-span-2" disabled={busy}>{busy ? 'Criando conta…' : 'Criar conta e continuar'}</button>
      </form>
      <Divisor texto="Ou cadastre-se com" />
      <BotaoGoogle onClick={() => setErro('O cadastro com Google ainda não está disponível. Use o formulário acima.')} />
      <p className="mt-5 text-center text-sm text-brand-muted">
        Já tem conta? <Link href={`/entrar?next=${encodeURIComponent(next)}`} className="font-bold text-brand underline">Entrar</Link>
      </p>
    </AuthShell>
  );
}
export default function Page() { return <Suspense><Cadastro /></Suspense>; }
