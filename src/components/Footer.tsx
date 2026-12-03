import Link from 'next/link';
export default function Footer() {
  return (
    <footer className="mt-12 border-t border-brand-line bg-white py-6 text-sm">
      <div className="container-x">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="font-medium">AgendaClínica © 2026</p>
          <p className="text-brand-muted">Atendimento: Seg–Sex, das 08:00 às 18:00</p>
        </div>
        <p className="mt-3 flex flex-wrap justify-center gap-3 text-brand">
          <Link href="/ajuda">Central de ajuda</Link><span aria-hidden className="text-brand-line">|</span>
          <Link href="/ajuda">Contato</Link><span aria-hidden className="text-brand-line">|</span>
          <Link href="/ajuda">Termos de uso</Link>
        </p>
      </div>
    </footer>
  );
}
