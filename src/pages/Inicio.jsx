import { Link } from 'react-router'

function Inicio() {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-9rem)] max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-emerald-800">
          Una biblioteca abierta para todos
        </p>
        <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
          Hay una historia esperando por ti.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
          Explora libros por género, consulta su disponibilidad y descubre
          quiénes los están leyendo.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to="/libros"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-800 px-6 font-bold text-white transition-colors hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
          >
            Explorar el catálogo
          </Link>
          <span className="text-sm font-medium text-slate-500">
            Sin registro, entra y encuentra tu próxima lectura.
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative mx-auto flex min-h-80 w-full max-w-md items-center justify-center"
      >
        <div className="absolute inset-5 rotate-3 rounded-[2rem] bg-emerald-100" />
        <div className="relative w-full max-w-sm rounded-[1.75rem] bg-emerald-900 p-7 text-white shadow-xl shadow-emerald-950/15 sm:p-9">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-200">
            Tu próxima aventura
          </p>
          <p className="mt-3 text-3xl font-bold leading-tight">
            Empieza en una página.
          </p>
          <div className="mt-8 flex items-end gap-3">
            <div className="h-24 flex-1 rounded-t-xl bg-amber-200" />
            <div className="h-32 flex-1 rounded-t-xl bg-rose-200" />
            <div className="h-20 flex-1 rounded-t-xl bg-sky-200" />
            <div className="h-28 flex-1 rounded-t-xl bg-lime-200" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Inicio
