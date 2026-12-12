'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="panel edit-panel">
      <h1>Error de carga</h1>
      <p>No se han podido cargar los datos de DummyJSON.</p>
      <button type="button" className="button" onClick={reset}>Volver a intentar</button>
    </section>
  );
}
