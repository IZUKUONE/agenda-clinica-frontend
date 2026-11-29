'use client';
import { useEffect, useState } from 'react';

const KEY = 'agenda.sessao';
const EVT = 'agenda:sessao';

export interface Sessao { token: string; nome: string }

export function lerSessao(): Sessao | null {
  if (typeof window === 'undefined') return null;
  try { const v = window.localStorage.getItem(KEY); return v ? (JSON.parse(v) as Sessao) : null; } catch { return null; }
}
export function salvarSessao(s: Sessao) {
  window.localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new Event(EVT));
}
export function limparSessao() {
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVT));
}
export const tokenAtual = () => lerSessao()?.token;

export function useSessao() {
  const [sessao, setSessao] = useState<Sessao | null>(null);
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    const ler = () => { setSessao(lerSessao()); setPronto(true); };
    ler();
    window.addEventListener(EVT, ler);
    window.addEventListener('storage', ler);
    return () => { window.removeEventListener(EVT, ler); window.removeEventListener('storage', ler); };
  }, []);
  return { sessao, pronto };
}

export const destinoSeguro = (next: string | null, padrao = '/agenda') =>
  next && next.startsWith('/') && !next.startsWith('//') ? next : padrao;
