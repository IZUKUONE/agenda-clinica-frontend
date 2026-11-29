import type { StaticImageData } from 'next/image';
import hero from '@/assets/images/hero.webp';
import beneficioHorarios from '@/assets/images/beneficio-horarios.webp';
import beneficioClareza from '@/assets/images/beneficio-clareza.webp';
import beneficioLembretes from '@/assets/images/beneficio-lembretes.webp';
import logoUnimed from '@/assets/images/logo-unimed.webp';
import logoAmil from '@/assets/images/logo-amil.webp';
import logoBradesco from '@/assets/images/logo-bradesco.webp';
import logoSulamerica from '@/assets/images/logo-sulamerica.webp';

export const HERO: StaticImageData = hero;

export const IMAGENS_BENEFICIOS: StaticImageData[] = [beneficioHorarios, beneficioClareza, beneficioLembretes];

export const LOGOS_CONVENIO: Record<string, StaticImageData> = {
  Unimed: logoUnimed,
  Amil: logoAmil,
  'Bradesco Saúde': logoBradesco,
  SulAmérica: logoSulamerica,
};
