import { print } from 'graphql'
import { expect, it } from 'vitest'
import { ENDPOINTS_REST } from '../api/endpoints.js'
import { OBTENER_DETALLE_LIBRO } from '../graphql/operaciones.js'

const graphqlUrl = 'http://localhost:5173/graphql'

function crearUrlLibros(parametros = {}) {
  const url = new URL(ENDPOINTS_REST.libros)

  for (const [clave, valor] of Object.entries(parametros)) {
    url.searchParams.set(clave, valor)
  }

  return url
}

it('lista géneros únicos', async () => {
  const response = await fetch(ENDPOINTS_REST.generos)

  expect(response.ok).toBe(true)
  expect(await response.json()).toEqual([
    'Ciencia ficción',
    'Fantasía',
    'Misterio',
  ])
})

it('limita a diez libros por género y calcula las copias disponibles', async () => {
  const url = crearUrlLibros({ genero: 'Ciencia ficción' })
  const response = await fetch(url)
  const catalogo = await response.json()

  expect(response.ok).toBe(true)
  expect(catalogo).toHaveLength(10)
  expect(
    catalogo.every(
      (libro) =>
        libro.genero === 'Ciencia ficción' &&
        libro.copiasPrestadas + libro.copiasDisponibles ===
          libro.copiasTotales,
    ),
  ).toBe(true)
  expect(catalogo.find((libro) => libro.id === 'libro-002')).toMatchObject({
    copiasPrestadas: 2,
    copiasDisponibles: 0,
    usuariosConPrestamos: [
      { id: 'usuario-002', nombre: 'Mateo Silva' },
      { id: 'usuario-003', nombre: 'Valeria Soto' },
    ],
  })
})

it('devuelve como máximo diez libros de cada género cuando no hay filtro', async () => {
  const response = await fetch(ENDPOINTS_REST.libros)
  const catalogo = await response.json()
  const cantidades = catalogo.reduce((resultado, libro) => {
    resultado[libro.genero] = (resultado[libro.genero] ?? 0) + 1
    return resultado
  }, {})

  expect(response.ok).toBe(true)
  expect(cantidades).toEqual({
    'Ciencia ficción': 10,
    Fantasía: 2,
    Misterio: 2,
  })
})

it('responde una colección vacía y errores HTTP simulados', async () => {
  const emptyResponse = await fetch(crearUrlLibros({ vacio: 'true' }))
  const notFoundResponse = await fetch(crearUrlLibros({ error: '404' }))
  const serverErrorResponse = await fetch(crearUrlLibros({ error: '500' }))

  expect(await emptyResponse.json()).toEqual([])
  expect(notFoundResponse.status).toBe(404)
  expect(serverErrorResponse.status).toBe(500)
})

it('incluye los datos del usuario y las fechas en el detalle GraphQL', async () => {
  const response = await fetch(graphqlUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      operationName: 'ObtenerDetalleLibro',
      query: print(OBTENER_DETALLE_LIBRO),
      variables: { id: 'libro-001' },
    }),
  })
  const { data } = await response.json()

  expect(response.ok).toBe(true)
  expect(data.libro).toMatchObject({
    isbn: '9780000000019',
    prestamosVigentes: [
      {
        fechaPrestamo: '2026-12-02',
        fechaDevolucion: '2026-12-22',
        fechaDevolucionReal: null,
        usuario: { id: 'usuario-001', nombre: 'Sofía Rojas' },
      },
    ],
  })
})

it('responde null para un libro inexistente y un error GraphQL simulado', async () => {
  const request = (id) =>
    fetch(graphqlUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        operationName: 'ObtenerDetalleLibro',
        query: print(OBTENER_DETALLE_LIBRO),
        variables: { id },
      }),
    })

  const notFoundResponse = await request('libro-no-existe')
  const errorResponse = await request('__error__')

  expect(await notFoundResponse.json()).toEqual({ data: { libro: null } })
  expect(await errorResponse.json()).toEqual({
    errors: [{ message: 'Error simulado al cargar el detalle del libro.' }],
  })
})
