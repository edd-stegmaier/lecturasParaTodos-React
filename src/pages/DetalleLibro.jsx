import { useQuery } from '@apollo/client/react'
import { Link, useParams } from 'react-router'
import { OBTENER_DETALLE_LIBRO } from '../graphql/operaciones.js'

function formatearFecha(fecha) {
  return new Intl.DateTimeFormat('es-CL', { dateStyle: 'long' }).format(
    new Date(`${fecha}T00:00:00`),
  )
}

function DetalleLibro() {
  const { id } = useParams()
  const { data, loading, error, refetch } = useQuery(OBTENER_DETALLE_LIBRO, {
    variables: { id },
    notifyOnNetworkStatusChange: true,
  })
  const libro = data?.libro

  return (
    <section
      aria-labelledby="titulo-detalle"
      className="mx-auto min-h-[calc(100vh-9rem)] max-w-5xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <Link
        to="/libros"
        data-cy="volver-catalogo"
        className="inline-flex min-h-10 items-center rounded-sm font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
      >
        Volver al catálogo
      </Link>

      {loading && (
        <>
          <h1 id="titulo-detalle" className="sr-only">
            Detalle del libro
          </h1>
          <p
            className="mt-8 rounded-xl border border-stone-200 bg-white p-5 text-slate-600"
            role="status"
          >
            Cargando detalle del libro...
          </p>
        </>
      )}

      {error && (
        <div
          className="mt-8 rounded-xl border border-rose-200 bg-rose-50 p-5 text-rose-950"
          role="alert"
        >
          <h1
            id="titulo-detalle"
            className="text-xl font-bold text-rose-950"
          >
            No se pudo cargar el detalle del libro.
          </h1>
          <p className="mt-2">
            Revisa tu conexión e inténtalo nuevamente.
          </p>
          <button
            type="button"
            data-cy="reintentar-detalle"
            onClick={() => refetch()}
            className="mt-4 min-h-10 rounded-full bg-rose-900 px-5 font-bold text-white hover:bg-rose-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && !libro && (
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-950 sm:p-8">
          <h1
            id="titulo-detalle"
            data-cy="detalle-libro-titulo"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            No encontramos este libro.
          </h1>
          <p className="mt-3">
            El libro solicitado no está en el catálogo.
          </p>
        </div>
      )}

      {!loading && !error && libro && (
        <article className="mt-8">
          <header className="rounded-3xl bg-emerald-950 px-6 py-8 text-white sm:px-10 sm:py-10">
            <p className="w-fit rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-emerald-100">
              {libro.genero}
            </p>
            <h1
              id="titulo-detalle"
              data-cy="detalle-libro-titulo"
              className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
            >
              {libro.titulo}
            </h1>
            <p className="mt-3 text-lg text-emerald-100">
              Por {libro.autor}
            </p>
            <p className="mt-5 break-all text-sm text-emerald-100">
              ISBN: <span className="font-semibold text-white">{libro.isbn}</span>
            </p>
          </header>

          <dl className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <dt className="text-sm font-semibold text-slate-600">
                Copias disponibles
              </dt>
              <dd className="mt-2 text-3xl font-bold text-emerald-900">
                {libro.copiasDisponibles}
              </dd>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <dt className="text-sm font-semibold text-slate-600">
                Copias prestadas
              </dt>
              <dd className="mt-2 text-3xl font-bold text-slate-900">
                {libro.copiasPrestadas}
              </dd>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <dt className="text-sm font-semibold text-slate-600">
                Copias totales
              </dt>
              <dd className="mt-2 text-3xl font-bold text-slate-900">
                {libro.copiasTotales}
              </dd>
            </div>
          </dl>

          <section
            aria-labelledby="titulo-prestamos"
            className="mt-10 rounded-2xl border border-stone-200 bg-white p-5 sm:p-8"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-800">
                  Seguimiento
                </p>
                <h2
                  id="titulo-prestamos"
                  className="mt-1 text-2xl font-bold text-slate-950"
                >
                  Préstamos vigentes
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                {libro.prestamosVigentes.length}{' '}
                {libro.prestamosVigentes.length === 1
                  ? 'préstamo activo'
                  : 'préstamos activos'}
              </p>
            </div>

            {libro.prestamosVigentes.length > 0 ? (
              <ul className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
                {libro.prestamosVigentes.map((prestamo) => (
                  <li
                    key={prestamo.id}
                    data-cy="prestamo-item"
                    className="grid gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center"
                  >
                    <div>
                      <p className="font-bold text-slate-900">
                        {prestamo.usuario.nombre}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        Usuario con un ejemplar actualmente prestado
                      </p>
                    </div>
                    <p className="text-sm text-slate-600">
                      <span className="block font-semibold text-slate-800">
                        Préstamo
                      </span>
                      <time dateTime={prestamo.fechaPrestamo}>
                        {formatearFecha(prestamo.fechaPrestamo)}
                      </time>
                    </p>
                    <p className="text-sm text-slate-600">
                      <span className="block font-semibold text-slate-800">
                        Devolución prevista
                      </span>
                      <time dateTime={prestamo.fechaDevolucion}>
                        {formatearFecha(prestamo.fechaDevolucion)}
                      </time>
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 rounded-xl bg-stone-50 p-4 text-slate-600">
                Este libro no tiene préstamos vigentes.
              </p>
            )}
          </section>
        </article>
      )}
    </section>
  )
}

export default DetalleLibro
