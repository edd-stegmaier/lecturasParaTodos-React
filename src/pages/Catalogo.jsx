import { useEffect, useState } from 'react'
import { obtenerGeneros, obtenerLibros } from '../controller/obtenerCatalogo.js'
import TarjetaLibro from '../components/TarjetaLibro.jsx'

function Catalogo() {
  const [generos, setGeneros] = useState([])
  const [libros, setLibros] = useState([])
  const [generoSeleccionado, setGeneroSeleccionado] = useState('')
  const [estado, setEstado] = useState('cargando')
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    Promise.all([
      obtenerGeneros({ signal: controller.signal }),
      obtenerLibros({
        genero: generoSeleccionado,
        signal: controller.signal,
      }),
    ]).then(
      ([generosCargados, librosCargados]) => {
        if (controller.signal.aborted) {
          return
        }

        setGeneros(generosCargados)
        setLibros(librosCargados)
        setEstado(librosCargados.length === 0 ? 'vacio' : 'listo')
      },
      (errorCarga) => {
        if (controller.signal.aborted) {
          return
        }

        setError(errorCarga.message)
        setEstado('error')
      },
    )

    return () => controller.abort()
  }, [generoSeleccionado, intento])

  function reintentar() {
    setEstado('cargando')
    setError('')
    setIntento((actual) => actual + 1)
  }

  return (
    <section
      aria-labelledby="titulo-catalogo"
      className="mx-auto min-h-[calc(100vh-9rem)] max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-800">
        Nuestra colección
      </p>
      <h1
        id="titulo-catalogo"
        className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
      >
        Explora el catálogo
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        Encuentra libros por género y revisa cuántas copias están disponibles.
      </p>

      <div className="mt-8 max-w-sm">
        <label
          htmlFor="filtro-genero"
          className="mb-2 block text-sm font-bold text-slate-800"
        >
          Filtrar por género
        </label>
        <select
          id="filtro-genero"
          data-cy="filtro-genero"
          value={generoSeleccionado}
          onChange={(event) => {
            setEstado('cargando')
            setError('')
            setGeneroSeleccionado(event.target.value)
          }}
          disabled={estado === 'cargando' || estado === 'error'}
          className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-4 text-slate-800 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:cursor-wait disabled:bg-stone-100"
        >
          <option value="">Todos los géneros</option>
          {generos.map((genero) => (
            <option key={genero} value={genero}>
              {genero}
            </option>
          ))}
        </select>
      </div>

      {estado === 'cargando' && (
        <p
          className="mt-8 rounded-xl border border-stone-200 bg-white p-5 text-slate-600"
          role="status"
        >
          Cargando catálogo...
        </p>
      )}

      {estado === 'error' && (
        <div
          className="mt-8 rounded-xl border border-rose-200 bg-rose-50 p-5 text-rose-950"
          role="alert"
        >
          <p>{error}</p>
          <button
            type="button"
            data-cy="reintentar-catalogo"
            onClick={reintentar}
            className="mt-4 min-h-10 rounded-full bg-rose-900 px-5 font-bold text-white hover:bg-rose-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
          >
            Reintentar
          </button>
        </div>
      )}

      {estado === 'vacio' && (
        <p
          className="mt-8 rounded-xl border border-dashed border-stone-300 bg-white p-5 text-slate-600"
          role="status"
        >
          No encontramos libros para este filtro.
        </p>
      )}

      {estado === 'listo' && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {libros.map((libro) => (
            <TarjetaLibro key={libro.id} libro={libro} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Catalogo
