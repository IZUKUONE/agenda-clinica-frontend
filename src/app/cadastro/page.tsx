'use client';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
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
    <div className="container-x max-w-xl py-10">
      <h1 className="text-center text-2xl font-bold sm:text-3xl">Criar conta</h1>
      <p className="mb-6 mt-2 text-center text-brand-muted">Informe seus dados uma vez e agende suas consultas com poucos cliques.</p>
      <form onSubmit={enviar} className="card grid gap-4 p-6 md:grid-cols-2">
        <div className="md:col-span-2">{campo('nome', 'Nome completo', { autoComplete: 'name', maxLength: 120 })}</div>
        {campo('cpf', 'CPF', { inputMode: 'numeric', placeholder: '000.000.000-00' }, (e) => setF({ ...f, cpf: mascaraCpf(e.target.value) }))}
        {campo('nascimento', 'Data de nascimento', { type: 'date', autoComplete: 'bday', max: new Date().toISOString().slice(0, 10) })}
        {campo('email', 'E-mail', { type: 'email', autoComplete: 'email' })}
        {campo('telefone', 'Telefone com DDD', { inputMode: 'tel', placeholder: '(87) 99999-9999', autoComplete: 'tel' }, (e) => setF({ ...f, telefone: mascaraTelefone(e.target.value) }))}
        {campo('senha', 'Senha (mínimo 8 caracteres)', { type: 'password', minLength: 8, autoComplete: 'new-password' })}
        {campo('confirma', 'Confirme a senha', { type: 'password', minLength: 8, autoComplete: 'new-password' })}
        {erro && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800 md:col-span-2">{erro}</p>}
        <button type="submit" className="btn-primary md:col-span-2" disabled={busy}>{busy ? 'Criando conta…' : 'Criar conta e continuar'}</button>
      </form>
      <p className="mt-4 text-center text-sm text-brand-muted">
        Já tem conta? <Link href={`/entrar?next=${encodeURIComponent(next)}`} className="font-bold text-brand underline">Entrar</Link>
      </p>
    </div>
  );
}
export default function Page() { return <Suspense><Cadastro /></Suspense>; }
