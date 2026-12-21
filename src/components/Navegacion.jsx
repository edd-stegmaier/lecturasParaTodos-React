import { Link, NavLink } from 'react-router'

function Navegacion() {
  const estiloEnlace = ({ isActive }) =>
    `rounded-lg px-2 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 sm:px-3 ${
      isActive
        ? 'bg-emerald-50 text-emerald-900'
        : 'text-slate-600 hover:bg-stone-100 hover:text-slate-900'
    }`

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex min-h-[4.5rem] max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          to="/"
          aria-label="Lecturas para todos, inicio"
          className="flex shrink-0 items-center gap-2 rounded-lg text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-xl bg-emerald-800 text-lg font-bold text-white"
          >
            L
          </span>
          <span className="text-sm font-extrabold tracking-tight sm:text-base">
            Lecturas<span className="hidden sm:inline"> para todos</span>
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="flex items-center gap-1">
          <NavLink to="/" end className={estiloEnlace}>
            Inicio
          </NavLink>
          <NavLink to="/libros" className={estiloEnlace}>
            Catálogo
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navegacion
