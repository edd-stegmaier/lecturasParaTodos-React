import { Link } from 'react-router'

function PaginaNoEncontrada() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-9rem)] max-w-3xl flex-col items-start justify-center px-4 py-16 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-800">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
        No encontramos esta página.
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
        Puede que el enlace haya cambiado. Regresa al inicio o explora el
        catálogo.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-12 items-center rounded-full bg-emerald-800 px-6 font-bold text-white transition-colors hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
      >
        Ir al inicio
      </Link>
    </section>
  )
}

export default PaginaNoEncontrada
