'use client';
import { useEffect, useState } from 'react';
import Modal from './Modal';
import { Consulta } from '@/types';
import { diasDisponiveis, horariosDoDia } from '@/services/api';
import { Download, ExternalLink } from 'lucide-react';
import { abreviado, br, dataLonga, diaMes, fimConsulta, HOJE, semana } from '@/lib/datas';
import { localCurto } from '@/lib/consulta';
import { baixarIcs, urlGoogleAgenda, urlOutlook } from '@/lib/calendario';

export function ModalCancelar({ c, onClose, onConfirm }: { c: Consulta; onClose: () => void; onConfirm: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [erro, setErro] = useState('');
  return (
    <Modal titulo="Cancelar esta consulta?" onClose={onClose}>
      <p className="mt-3 text-brand-muted">Seu horário só será liberado se você confirmar o cancelamento.</p>
      <div className="mt-4 rounded-lg border border-brand-line bg-brand-bg p-4">
        <p className="font-bold">{c.especialidade} • {dataLonga(c.data)}</p>
        <p className="mt-2 font-bold">{c.hora} • {c.profissional}</p>
        <p className="mt-2 text-brand-muted">{c.tipo === 'Presencial' ? `Presencial • ${localCurto(c)}` : 'Teleconsulta'}</p>
      </div>
      <p className="mt-4 text-brand-muted">Se você só precisa mudar o horário, prefira remarcar.</p>
      {erro && <p role="alert" className="mt-3 text-sm text-red-700">{erro}</p>}
      <div className="mt-4 grid gap-2">
        <button className="btn-primary" onClick={onClose}>Manter minha consulta</button>
        <button className="btn-outline" disabled={busy} onClick={async () => { setBusy(true); setErro(''); try { await onConfirm(); } catch (e) { setErro((e as Error).message); setBusy(false); } }}>Sim, cancelar consulta</button>
      </div>
    </Modal>
  );
}

const MAX_DIAS = 10;

/** Se o dia for hoje, esconde os horários que já passaram. */
const futuros = (dia: string, horas: string[]) => {
  if (dia !== HOJE) return horas;
  const agora = new Date().toTimeString().slice(0, 5);
  return horas.filter((h) => h > agora);
};

export function ModalRemarcar({ c, onClose, onConfirm }: { c: Consulta; onClose: () => void; onConfirm: (data: string, hora: string) => Promise<void> }) {
  const [dias, setDias] = useState<string[]>([]);
  const [dia, setDia] = useState<string>();
  const [horas, setHoras] = useState<string[]>([]);
  const [hora, setHora] = useState<string>();
  const [erro, setErro] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        // O dia da consulta atual entra na lista se ainda tiver outro horário livre.
        const mesmoDia = c.data >= HOJE ? futuros(c.data, await horariosDoDia(c.profissionalId, c.data, c.id)) : [];
        const outros = (await diasDisponiveis(c.profissionalId, MAX_DIAS)).filter((x) => x !== c.data);
        const l = mesmoDia.length ? [c.data, ...outros.slice(0, MAX_DIAS - 1)].sort() : outros;
        setDias(l);
        setDia(mesmoDia.length ? c.data : l[0]);
      } catch (e) { setErro((e as Error).message); }
    })();
  }, [c]);
  useEffect(() => {
    if (!dia) return;
    setHora(undefined);
    horariosDoDia(c.profissionalId, dia, c.id).then((h) => setHoras(futuros(dia, h))).catch((e: Error) => setErro(e.message));
  }, [dia, c]);

  return (
    <Modal titulo="Escolha um novo horário" onClose={onClose}>
      <p className="mt-3 font-medium">{c.profissional} • {c.especialidade}</p>
      <div className="mt-3 rounded-lg border border-brand-line bg-brand-bg p-4">
        <p className="font-bold">Horário atual: {diaMes(c.data)}, às {c.hora}</p>
        <p className="text-sm text-brand-muted">Ele será mantido até você confirmar a alteração.</p>
      </div>
      <h3 className="mt-4 font-bold">Novo dia</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {dias.map((d) => <button key={d} aria-pressed={d === dia} onClick={() => setDia(d)} className={`chip ${d === dia ? '!border-brand !bg-brand !text-white' : ''}`}>{abreviado(d)}</button>)}
      </div>
      {dia && <>
        <h3 className="mt-4 font-bold">Horários de {semana(dia).toLowerCase()}, {diaMes(dia)}</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {horas.map((h) => <button key={h} aria-pressed={h === hora} onClick={() => setHora(h)} className={`chip ${h === hora ? '!border-brand !bg-brand !text-white' : ''}`}>{h}</button>)}
        </div>
      </>}
      {dia && hora && <p className="mt-4 font-bold text-brand">Novo horário selecionado: {br(dia)}, às {hora}.</p>}
      {erro && <p role="alert" className="mt-3 text-sm text-red-700">{erro}</p>}
      <div className="mt-5 flex flex-wrap gap-2">
        <button className="btn-outline" onClick={onClose}>Manter horário atual</button>
        <button className="btn-primary" disabled={!dia || !hora || busy}
          onClick={async () => { setBusy(true); try { await onConfirm(dia!, hora!); } catch (e) { setErro((e as Error).message); setBusy(false); } }}>
          Confirmar remarcação
        </button>
      </div>
    </Modal>
  );
}

export function ModalAdicionarCalendario({ c, onClose }: { c: Consulta; onClose: () => void }) {
  const opcao = 'flex items-center gap-3 rounded-lg border border-brand-line bg-white p-3 text-left hover:bg-brand-soft';
  return (
    <Modal titulo="Adicionar ao meu calendário" onClose={onClose}>
      <p className="mt-3 text-brand-muted">Escolha onde salvar. O compromisso é criado com data, horário e local da consulta, e com lembretes de 1 dia e 1 hora antes.</p>
      <div className="mt-4 rounded-lg border border-brand-line bg-brand-bg p-4">
        <p className="font-bold">{c.especialidade} • {dataLonga(c.data)}</p>
        <p className="mt-2 font-bold">{c.hora} às {fimConsulta(c.hora)} • {c.profissional}</p>
        <p className="mt-2 text-brand-muted">{c.tipo === 'Presencial' ? `Presencial • ${localCurto(c)}` : 'Teleconsulta'}</p>
      </div>
      <div className="mt-4 grid gap-2">
        <a href={urlGoogleAgenda(c)} target="_blank" rel="noopener noreferrer" className={opcao}>
          <ExternalLink size={18} aria-hidden className="shrink-0 text-brand" />
          <span><span className="block font-bold">Google Agenda</span><span className="block text-sm text-brand-muted">Abre em uma nova aba para você salvar.</span></span>
        </a>
        <a href={urlOutlook(c)} target="_blank" rel="noopener noreferrer" className={opcao}>
          <ExternalLink size={18} aria-hidden className="shrink-0 text-brand" />
          <span><span className="block font-bold">Outlook</span><span className="block text-sm text-brand-muted">Abre em uma nova aba para você salvar.</span></span>
        </a>
        <button type="button" onClick={() => baixarIcs(c)} className={opcao}>
          <Download size={18} aria-hidden className="shrink-0 text-brand" />
          <span><span className="block font-bold">Apple Calendário e outros (.ics)</span><span className="block text-sm text-brand-muted">Baixa um arquivo que abre no app de calendário do aparelho.</span></span>
        </button>
      </div>
      <button className="btn-outline mt-4 w-full" onClick={onClose}>Fechar</button>
    </Modal>
  );
}