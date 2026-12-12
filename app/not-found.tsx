import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="panel edit-panel">
      <h1>Página no encontrada</h1>
      <Link href="/">Volver al catálogo</Link>
    </section>
  );
}
