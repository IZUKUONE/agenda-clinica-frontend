import Link from 'next/link';
export default function Footer() {
  return (
    <footer className="mt-12 border-t border-brand-line bg-white py-6 text-sm">
      <div className="container-x flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-medium">AgendaClínica © 2026</p>
          <p className="mt-2 flex gap-4 text-brand">
            <Link href="/ajuda">Central de ajuda</Link><Link href="/ajuda">Contato</Link><Link href="/ajuda">Termos de uso</Link>
          </p>
        </div>
        <p className="text-brand-muted">Atendimento: Seg–Sex, das 08:00 às 18:00</p>
      </div>
    </footer>
  );
}
