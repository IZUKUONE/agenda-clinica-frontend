import { Filtros } from '@/types';
export const toQuery = (f: Filtros) =>
  new URLSearchParams(Object.entries(f).filter(([, v]) => v) as [string, string][]).toString();
