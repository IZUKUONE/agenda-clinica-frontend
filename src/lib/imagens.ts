import type { StaticImageData } from 'next/image';
import hero from '@/assets/images/hero.webp';
import beneficioHorarios from '@/assets/images/beneficio-horarios.webp';
import beneficioClareza from '@/assets/images/beneficio-clareza.webp';
import beneficioLembretes from '@/assets/images/beneficio-lembretes.webp';
import logoUnimed from '@/assets/images/logo-unimed.webp';
import logoAmil from '@/assets/images/logo-amil.webp';
import logoBradesco from '@/assets/images/logo-bradesco.webp';
import logoSulamerica from '@/assets/images/logo-sulamerica.webp';
import medicoAna from '@/assets/images/medico-ana-beatriz.webp';
import medicoRafael from '@/assets/images/medico-rafael-oliveira.webp';
import medicoHelena from '@/assets/images/medico-helena-martins.webp';
import fotoCamila from '@/assets/images/depoimento-camila.webp';
import fotoMarlene from '@/assets/images/depoimento-marlene.webp';
import fotoRafael from '@/assets/images/depoimento-rafael.webp';
import fotoCarlos from '@/assets/images/depoimento-carlos.webp';

export const HERO: StaticImageData = hero;

export const IMAGENS_BENEFICIOS: StaticImageData[] = [beneficioHorarios, beneficioClareza, beneficioLembretes];

export const LOGOS_CONVENIO: Record<string, StaticImageData> = {
  Unimed: logoUnimed,
  Amil: logoAmil,
  'Bradesco Saúde': logoBradesco,
  SulAmérica: logoSulamerica,
};

const FOTOS_MEDICOS: Record<string, StaticImageData> = {
  'ana beatriz costa': medicoAna,
  'rafael oliveira': medicoRafael,
  'helena martins': medicoHelena,
};
const semTitulo = (n: string) => n.replace(/^dra?\.?\s+/i, '').trim().toLowerCase();
export const fotoMedico = (nome: string): StaticImageData | undefined => FOTOS_MEDICOS[semTitulo(nome)];

export const FOTOS_DEPOIMENTOS: Record<string, StaticImageData> = {
  Camila: fotoCamila, Marlene: fotoMarlene, Rafael: fotoRafael, Carlos: fotoCarlos,
};
