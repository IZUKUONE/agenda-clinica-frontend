import { Consulta } from '@/types';

/** "Rua X, 1.200 — Vila Mariana, São Paulo" -> rua, resto e bairro (primeiro item do resto). */
export function partesEndereco(c: Pick<Consulta, 'endereco'>) {
  const [rua = '', resto = ''] = c.endereco.split(' — ');
  return { rua, resto, bairro: resto.split(', ')[0] ?? '' };
}

/** "Clínica Vida, Vila Mariana" */
export const localCurto = (c: Consulta) => {
  const { bairro } = partesEndereco(c);
  return c.local + (bairro ? `, ${bairro}` : '');
};
