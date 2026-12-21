import { delay, http, HttpResponse } from 'msw'
import { ENDPOINTS_REST } from '../api/endpoints.js'
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint.js'
import {
  limitarPorGenero,
  obtenerDetalleLibro,
  obtenerResumenLibro,
} from './biblioteca/consultasMock.js'
import { libros } from './biblioteca/librosMock.js'

export const handlers = [
  http.get(ENDPOINTS_REST.generos, async () => {
    await delay(150)

    const generos = [...new Set(libros.map(({ genero }) => genero))]
    return HttpResponse.json(generos.sort((a, b) => a.localeCompare(b, 'es')))
  }),

  http.get(ENDPOINTS_REST.libros, async ({ request }) => {
    await delay(150)

    const url = new URL(request.url)
    const error = url.searchParams.get('error')

    if (error === '404') {
      return HttpResponse.json(
        { mensaje: 'No se encontró el catálogo de libros.' },
        { status: 404 },
      )
    }

    if (error === '500') {
      return HttpResponse.json(
        { mensaje: 'Error interno al cargar el catálogo de libros.' },
        { status: 500 },
      )
    }

    if (url.searchParams.get('vacio') === 'true') {
      return HttpResponse.json([])
    }

    const genero = url.searchParams.get('genero')
    const catalogo = genero
      ? libros.filter(
          (libro) =>
            libro.genero.toLocaleLowerCase('es') ===
            genero.toLocaleLowerCase('es'),
        )
      : libros

    return HttpResponse.json(
      limitarPorGenero(catalogo).map(obtenerResumenLibro),
    )
  }),

  http.post(GRAPHQL_ENDPOINT, async ({ request }) => {
    await delay(150)

    const { operationName, variables } = await request.json()

    if (operationName !== 'ObtenerDetalleLibro') {
      return HttpResponse.json({
        errors: [{ message: `Operación GraphQL no soportada: ${operationName}.` }],
      })
    }

    if (variables.id === '__error__') {
      return HttpResponse.json({
        errors: [{ message: 'Error simulado al cargar el detalle del libro.' }],
      })
    }

    return HttpResponse.json({
      data: { libro: obtenerDetalleLibro(variables.id) },
    })
  }),
]
