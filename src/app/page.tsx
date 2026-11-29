'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import FiltrosBusca from '@/components/FiltrosBusca';
import IconeEspecialidade from '@/components/IconeEspecialidade';
import { CONVENIOS, DEPOIMENTOS, ESPECIALIDADES } from '@/lib/constantes';
import { HERO, IMAGENS_BENEFICIOS, LOGOS_CONVENIO } from '@/lib/imagens';
import { toQuery } from '@/lib/query';

const beneficios = [
  ['Horários para a sua rotina', 'Veja as próximas datas e escolha o horário que combina com o seu dia.', '/buscar', 'Buscar horários'],
  ['Clareza em cada etapa', 'Conheça as especialidades e encontre o cuidado que faz sentido para você.', '#especialidades', 'Explorar especialidades'],
  ['Confirmação e lembretes', 'Confira o que foi agendado e tenha seus próximos cuidados sempre à mão.', '/agenda', 'Abrir minha agenda'],
];

export default function Home() {
  const router = useRouter();
  return (
    <>
      <section className="container-x grid items-center gap-10 py-12 md:grid-cols-2">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl leading-tight sm:text-4xl">Agende sua consulta<br />em poucos passos</h1>
          <p className="mt-4 max-w-md text-brand-muted">Escolha o tipo de atendimento e filtre por localização, convênio e especialidade.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/ajuda" className="btn-outline">Como funciona</Link>
            <a href="#busca" className="btn-primary">Começar a buscar</a>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href={`/buscar?${toQuery({ tipo: 'Presencial' })}`} className="chip chip-on">◉ Presencial</Link>
            <Link href={`/buscar?${toQuery({ tipo: 'Teleconsulta' })}`} className="chip">○ Teleconsulta</Link>
          </div>
        </div>
        <div className="relative">
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-brand-light" />
          <div className="relative overflow-hidden rounded-3xl border-2 border-brand bg-white">
            <Image src={HERO} alt="Médica conversando com uma paciente sorridente em um consultório" priority className="h-72 w-full object-cover md:h-80" />
          </div>
        </div>
      </section>

      <section id="busca" className="bg-white/60 py-12">
        <div className="container-x">
          <h2 className="text-center text-2xl font-bold sm:text-3xl">Localização, convênio e especialidade</h2>
          <p className="mb-6 mt-2 text-center text-brand-muted">Use os filtros para encontrar horários disponíveis na sua região.</p>
          <FiltrosBusca onBuscar={(f) => router.push(`/buscar?${toQuery(f)}`)} />
        </div>
      </section>

      <section className="container-x py-12">
        <h2 className="mb-6 text-2xl font-bold">Para agendar com tranquilidade</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {beneficios.map(([t, d, href, l], i) => (
            <div key={t} className="card p-5">
              <Image src={IMAGENS_BENEFICIOS[i]} alt="" className="mx-auto h-36 w-auto object-contain" />
              <h3 className="mt-3 font-bold">{t}</h3>
              <p className="mt-2 text-sm text-brand-muted">{d}</p>
              <Link href={href} className="mt-4 inline-block text-sm font-bold text-brand underline">{l} →</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-8">
        <h2 className="mb-6 text-center text-2xl font-bold sm:text-3xl">Convênios mais procurados</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {CONVENIOS.map((c) => (
            <Link key={c.nome} href={`/buscar?${toQuery({ tipo: 'Presencial', convenio: c.nome })}`} className="card flex flex-col items-start gap-3 p-4 hover:bg-brand-soft min-[420px]:flex-row min-[420px]:items-center min-[420px]:gap-4 sm:p-5">
              <span className="grid h-16 w-28 shrink-0 place-items-center rounded-lg border border-brand-line bg-white p-2">
                <Image src={LOGOS_CONVENIO[c.nome]} alt={`Logo ${c.nome}`} className="h-auto max-h-full w-auto max-w-full object-contain" />
              </span>
              <span className="block min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-bold">{c.nome}</span>
                  {c.destaque && <span className="rounded bg-brand-light px-2 py-0.5 text-xs font-bold text-brand">Destaque</span>}
                </span>
                <span className="block text-xs text-brand-muted">{c.tag}</span>
                <span className="mt-2 block text-sm">{c.desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="especialidades" className="bg-white/60 py-12">
        <div className="container-x">
          <h2 className="text-center text-2xl font-bold sm:text-3xl">Especialidades médicas</h2>
          <p className="mb-6 mt-2 text-center text-brand-muted">Selecione uma especialidade para refinar a busca.</p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {ESPECIALIDADES.map(([nome]) => (
              <Link key={nome} href={`/buscar?${toQuery({ tipo: 'Presencial', especialidade: nome })}`} className="card flex flex-col items-center gap-3 px-2 py-5 text-center hover:bg-brand-soft sm:px-4 sm:py-6">
                <IconeEspecialidade nome={nome} className="h-7 w-7 text-brand" />
                <span className="break-words text-sm font-medium sm:text-base">{nome}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-12">
        <div className="rounded-2xl bg-brand-light p-6 md:flex md:items-center md:justify-between md:gap-8">
          <div>
            <h2 className="text-2xl font-bold text-brand">Presencial ou teleconsulta.<br />Você escolhe como se cuidar.</h2>
            <p className="mt-2 max-w-md text-sm text-brand-muted">Confira os dados antes de confirmar e acompanhe seus próximos horários na Minha agenda.</p>
          </div>
          <div className="mt-4 grid gap-3 md:mt-0 md:w-72">
            <div className="rounded-lg bg-white p-3 text-sm"><b>✓ Confirmação rápida</b><br />Confira o resumo antes de agendar.</div>
            <div className="rounded-lg bg-white p-3 text-sm"><b>◷ Lembretes da consulta</b><br />Lembre-se do dia, horário e local.</div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-6 pb-8 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">O que os pacientes dizem</h2>
          <p className="mt-2 text-sm text-brand-muted">Avaliações reais sobre clareza para agendar e facilidade de uso.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {DEPOIMENTOS.map((d) => (
            <figure key={d.nome} className="card p-4 text-sm">
              <figcaption className="flex items-center gap-3">
                <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-light font-bold text-brand">{d.nome[0]}</span>
                <span>
                  <span className="block font-bold">{d.nome}</span>
                  <span className="block text-xs text-brand-muted"><span className="text-amber-500">★★★★★</span> 5 de 5</span>
                </span>
              </figcaption>
              <blockquote className="mt-3 text-brand-muted">{d.texto}</blockquote>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
