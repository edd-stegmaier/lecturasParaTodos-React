import { Link } from 'react-router'

function TarjetaLibro({ libro }) {
  return (
    <article
      aria-labelledby={`titulo-${libro.id}`}
      data-cy="libro-card"
      className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
    >
      <p className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-900">
        {libro.genero}
      </p>
      <h2
        id={`titulo-${libro.id}`}
        data-cy="libro-titulo"
        className="mt-4 text-xl font-bold leading-snug text-slate-950"
      >
        {libro.titulo}
      </h2>
      <p className="mt-1 text-sm text-slate-600">Por {libro.autor}</p>
      <p className="mt-3 break-all text-sm text-slate-500">
        ISBN: {libro.isbn}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-emerald-50 p-3">
          <dt className="text-xs font-semibold text-emerald-900">
            Disponibles
          </dt>
          <dd className="mt-1 text-lg font-bold text-emerald-950">
            {libro.copiasDisponibles}
          </dd>
        </div>
        <div className="rounded-xl bg-stone-100 p-3">
          <dt className="text-xs font-semibold text-slate-600">Prestadas</dt>
          <dd className="mt-1 text-lg font-bold text-slate-900">
            {libro.copiasPrestadas}
          </dd>
        </div>
      </dl>
      <p className="mt-2 text-xs text-slate-500">
        {libro.copiasTotales} copias en total
      </p>

      <div className="mt-5 border-t border-stone-100 pt-4">
        <h3 className="text-sm font-bold text-slate-800">
          Actualmente prestado a
        </h3>
        {libro.usuariosConPrestamos.length > 0 ? (
          <ul className="mt-2 space-y-1">
            {libro.usuariosConPrestamos.map((usuario) => (
              <li key={usuario.id} className="text-sm text-slate-600">
                {usuario.nombre}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-slate-500">
            Sin préstamos vigentes.
          </p>
        )}
      </div>

      <Link
        to={`/libros/${libro.id}`}
        aria-label={`Ver detalle de ${libro.titulo}`}
        data-cy="ver-detalle-libro"
        className="mt-5 inline-flex min-h-10 items-center font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
      >
        Ver detalle
      </Link>
    </article>
  )
}

export default TarjetaLibro
