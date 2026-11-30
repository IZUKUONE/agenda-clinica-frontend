'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CalendarCheck, CalendarDays, FileCheck, Search } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FAQ } from '@/lib/constantes';

const passos: [string, string, LucideIcon, string][] = [
  ['Buscar profissional ou especialidade', 'Filtre por especialidade, convênio ou local e veja os horários livres.', Search, 'bg-brand-light'],
  ['Escolher data e horário', 'Selecione um dia disponível no calendário e o horário desejado.', CalendarDays, 'bg-emerald-200'],
  ['Revisar e confirmar', 'Confira o resumo e seus dados. Confirme o agendamento e veja o comprovante.', FileCheck, 'bg-emerald-200'],
  ['Acompanhar, remarcar ou cancelar', 'Veja seus horários em Minha agenda. Acompanhe os lembretes por WhatsApp ou e-mail, quando habilitados.', CalendarCheck, 'bg-emerald-300'],
];

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const filtrar = (termo: string) => {
  const palavras = termo.split(/\s+/).filter(Boolean);
  return FAQ.map((f, i) => ({ ...f, i })).filter((f) => {
    const texto = norm(`${f.p} ${f.r}`);
    return palavras.every((w) => texto.includes(w));
  });
};

export default function Ajuda() {
  const [q, setQ] = useState('');
  const [aberta, setAberta] = useState<number | null>(0);
  const termo = norm(q);
  const itens = filtrar(termo);

  useEffect(() => {
    if (!termo) return;
    const r = filtrar(termo);
    if (r.length === 1) setAberta(r[0].i);
  }, [termo]);

  const irParaResultados = () => {
    document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const aplicarAtalho = (texto: string) => {
    setQ(texto);
    irParaResultados();
  };

  return (
    <>
      <section className="bg-brand-bg">
        <div className="container-x py-8">
          <Link href="/" className="btn-outline">← Início</Link>
          <h1 className="mt-4 text-center text-2xl font-bold sm:text-3xl">Central de ajuda</h1>
          <p className="mt-2 text-center text-brand-muted">Tire dúvidas simples sobre como buscar horários, agendar, remarcar ou cancelar consultas.</p>

          <form
            className="mx-auto mt-6 max-w-2xl"
            onSubmit={(e) => { e.preventDefault(); irParaResultados(); }}
            role="search"
          >
            <label htmlFor="busca-ajuda" className="mb-1 block text-sm font-medium">Qual é a sua dúvida?</label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search aria-hidden size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
                <input id="busca-ajuda" className="input pl-10" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex.: remarcar, cancelar, lembrete ou convênio" />
              </div>
              <button type="submit" className="btn-primary sm:px-8">Buscar</button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm"><b>Atalhos:</b>
              {['Remarcar', 'Cancelar', 'Lembrete', 'Convênio'].map((a) => <button type="button" key={a} className="chip" onClick={() => aplicarAtalho(a)}>{a}</button>)}
              <button type="button" className="chip" onClick={() => setQ('')}>Limpar busca</button></div>
          </form>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-x py-10">
          <h2 className="text-center text-2xl font-bold">Como funciona o agendamento</h2>
          <p className="mb-5 mt-1 text-center text-brand-muted">Quatro passos para cuidar do seu próximo compromisso.</p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {passos.map(([t, d, Icone, cor], i) => (
              <li key={t} className="card p-4">
                <div className="flex items-center justify-between">
                  <span className={`grid h-8 w-8 place-items-center rounded-full font-bold text-brand ${cor}`}>{i + 1}</span>
                  <Icone aria-hidden size={20} className="text-brand" />
                </div>
                <h3 className="mt-3 font-bold">{t}</h3><p className="mt-2 text-sm text-brand-muted">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-brand-muted">Os lembretes dependem do canal habilitado pela clínica e do seu contato atualizado.</p>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 bg-brand-bg">
        <div className="container-x py-10">
          <h2 className="text-2xl font-bold">Perguntas frequentes</h2>
          <p className="mt-1 text-sm text-brand-muted">Clique em uma pergunta para abrir ou fechar a resposta.</p>
          <div className="mb-4 mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-brand" aria-live="polite">
              {itens.length === 0 ? 'Nenhuma dúvida encontrada. Tente outra palavra ou limpe a busca.' : termo ? `Mostrando ${itens.length} de ${FAQ.length} dúvidas` : `Mostrando todas as ${FAQ.length} dúvidas`}
            </p>
            <button type="button" className="btn-outline" onClick={() => setQ('')}>Ver todas as dúvidas</button>
          </div>
          <div className="space-y-3">
            {itens.map((f) => {
              const on = aberta === f.i;
              return (
                <div key={f.i} className="card">
                  <button aria-expanded={on} onClick={() => setAberta(on ? null : f.i)} className="flex w-full flex-col items-start gap-1 p-4 text-left font-bold sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    {f.p}<span className="shrink-0 text-sm font-medium text-brand">{on ? 'Ocultar resposta −' : 'Ver resposta +'}</span>
                  </button>
                  {on && <div className="space-y-2 px-4 pb-4 text-sm text-brand-muted">
                    {f.r.split('\n').map((par, k) => <p key={k}>{par}</p>)}
                    {f.i === 0 && <Link href="/agenda" className="btn-outline mt-1">Ver minha agenda</Link>}</div>}
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-xl border border-emerald-300 bg-brand-light p-5 sm:p-6">
            <div className="max-w-xl"><h2 className="text-xl font-bold text-brand">Precisa falar com a clínica?</h2>
              <p className="mt-1 text-sm font-bold">Atendimento: Seg–Sex, das 08:00 às 18:00.</p>
              <p className="mt-1 text-sm text-brand-muted">Para apoio por telefone ou WhatsApp, use o contato informado pela sua unidade. Você também pode continuar o agendamento pelo site.</p></div>
            <div className="w-full text-center sm:w-auto">
              <Link href="/buscar" className="btn-primary w-full sm:w-auto sm:px-8">Buscar consultas</Link>
              <p className="mt-2 text-xs text-brand-muted">Encontre outro horário com autonomia.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}