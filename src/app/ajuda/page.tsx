'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FAQ } from '@/lib/constantes';

const passos = [
  ['Buscar profissional ou especialidade', 'Filtre por especialidade, convênio ou local e veja os horários livres.'],
  ['Escolher data e horário', 'Selecione um dia disponível e o horário desejado.'],
  ['Revisar e confirmar', 'Confira o resumo e seus dados. Confirme o agendamento e veja o comprovante.'],
  ['Acompanhar, remarcar ou cancelar', 'Veja seus horários em Minha agenda. Acompanhe os lembretes por WhatsApp ou e-mail, quando habilitados.'],
];

export default function Ajuda() {
  const [q, setQ] = useState('');
  const [aberta, setAberta] = useState<number | null>(0);
  const termo = q.trim().toLowerCase();
  const itens = FAQ.map((f, i) => ({ ...f, i })).filter((f) => !termo || (f.p + f.r).toLowerCase().includes(termo));

  return (
    <div className="container-x py-8">
      <Link href="/" className="btn-outline">← Início</Link>
      <h1 className="mt-4 text-center text-2xl font-bold sm:text-3xl">Central de ajuda</h1>
      <p className="mt-2 text-center text-brand-muted">Tire dúvidas simples sobre como buscar horários, agendar, remarcar ou cancelar consultas.</p>

      <div className="mx-auto mt-6 max-w-2xl">
        <label htmlFor="busca-ajuda" className="mb-1 block text-sm font-medium">Qual é a sua dúvida?</label>
        <input id="busca-ajuda" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex.: remarcar, cancelar, lembrete ou convênio" />
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm"><b>Atalhos:</b>
          {['Remarcar', 'Cancelar', 'Lembrete', 'Convênio'].map((a) => <button key={a} className="chip" onClick={() => setQ(a)}>{a}</button>)}
          <button className="chip" onClick={() => setQ('')}>Limpar busca</button></div>
      </div>

      <section className="mt-10">
        <h2 className="text-center text-2xl font-bold">Como funciona o agendamento</h2>
        <p className="mb-5 mt-1 text-center text-brand-muted">Quatro passos para cuidar do seu próximo compromisso.</p>
        <ol className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {passos.map(([t, d], i) => (
            <li key={t} className="card p-4">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-light font-bold text-brand">{i + 1}</span>
              <h3 className="mt-3 font-bold">{t}</h3><p className="mt-2 text-sm text-brand-muted">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-brand-muted">Os lembretes dependem do canal habilitado pela clínica e do seu contato atualizado.</p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Perguntas frequentes</h2>
        <p className="mb-4 mt-1 text-sm text-brand-muted">{itens.length === 0 ? 'Nenhuma dúvida encontrada. Tente outra palavra ou limpe a busca.' : `Mostrando ${itens.length} de ${FAQ.length} dúvidas.`}</p>
        <div className="space-y-3">
          {itens.map((f) => {
            const on = aberta === f.i;
            return (
              <div key={f.i} className="card">
                <button aria-expanded={on} onClick={() => setAberta(on ? null : f.i)} className="flex w-full flex-col items-start gap-1 p-4 text-left font-bold sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  {f.p}<span className="shrink-0 text-sm font-medium text-brand">{on ? 'Ocultar resposta −' : 'Ver resposta +'}</span>
                </button>
                {on && <div className="px-4 pb-4 text-sm text-brand-muted"><p>{f.r}</p>
                  {f.i === 0 && <Link href="/agenda" className="btn-outline mt-3">Ver minha agenda</Link>}</div>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-300 bg-brand-light p-6">
        <div className="max-w-xl"><h2 className="text-xl font-bold text-brand">Precisa falar com a clínica?</h2>
          <p className="mt-1 text-sm font-bold">Atendimento: Seg–Sex, das 08:00 às 18:00.</p>
          <p className="mt-1 text-sm text-brand-muted">Para apoio por telefone ou WhatsApp, use o contato informado pela sua unidade. Você também pode continuar o agendamento pelo site.</p></div>
        <Link href="/buscar" className="btn-primary">Buscar consultas</Link>
      </section>
    </div>
  );
}
