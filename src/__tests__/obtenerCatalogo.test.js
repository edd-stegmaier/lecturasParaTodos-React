import { expect, it, vi } from 'vitest'
import { crearEndpointsRest } from '../api/endpoints.js'
import { obtenerGeneros, obtenerLibros } from '../controller/obtenerCatalogo.js'

it('construye los endpoints REST dentro de la base configurada', () => {
  expect(crearEndpointsRest('/lecturas/', 'http://localhost:5173')).toEqual({
    generos: 'http://localhost:5173/lecturas/api/generos',
    libros: 'http://localhost:5173/lecturas/api/libros',
  })
})

it('propaga los mensajes HTTP del servicio', async () => {
  const fetchMock = vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(
      new Response(JSON.stringify({ mensaje: 'Catálogo no disponible.' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

  try {
    await expect(obtenerLibros()).rejects.toThrow('Catálogo no disponible.')
  } finally {
    fetchMock.mockRestore()
  }
})

it('usa un mensaje HTTP explícito cuando el servicio no devuelve JSON', async () => {
  const fetchMock = vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(new Response('Servicio caído', { status: 503 }))

  try {
    await expect(obtenerGeneros()).rejects.toThrow(
      'No se pudieron cargar los géneros (HTTP 503).',
    )
  } finally {
    fetchMock.mockRestore()
  }
})

it('rechaza respuestas JSON malformadas o que no contienen una lista', async () => {
  const fetchMock = vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValueOnce(
      new Response('{malformado', {
        headers: { 'Content-Type': 'application/json' },
      }),
    )

  try {
    await expect(obtenerGeneros()).rejects.toThrow(
      'El servicio devolvió una respuesta que no es JSON válido.',
    )
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ libros: [] }), {
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    await expect(obtenerLibros()).rejects.toThrow(
      'La respuesta del servicio del catálogo de libros no contiene una lista válida.',
    )
  } finally {
    fetchMock.mockRestore()
  }
})

it('expone errores de conexión y conserva la cancelación de solicitudes', async () => {
  const fetchMock = vi
    .spyOn(globalThis, 'fetch')
    .mockRejectedValueOnce(new TypeError('Fallo de red'))
    .mockRejectedValueOnce(new DOMException('Cancelada', 'AbortError'))

  try {
    await expect(obtenerLibros()).rejects.toThrow(
      'No se pudo conectar con el servicio del catálogo de libros.',
    )
    await expect(obtenerLibros()).rejects.toMatchObject({
      name: 'AbortError',
    })
  } finally {
    fetchMock.mockRestore()
  }
})

it('usa el mensaje HTTP predeterminado cuando falta el campo de detalle', async () => {
  const fetchMock = vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(
      new Response(JSON.stringify({ error: 'Fuera de servicio' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

  try {
    await expect(obtenerLibros()).rejects.toThrow(
      'No se pudo cargar el catálogo de libros (HTTP 503).',
    )
  } finally {
    fetchMock.mockRestore()
  }
})

it('conserva una cancelación ocurrida al leer la respuesta', async () => {
  const cancellation = new DOMException('Cancelada', 'AbortError')
  const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: vi.fn().mockRejectedValue(cancellation),
  })

  try {
    await expect(obtenerGeneros()).rejects.toBe(cancellation)
  } finally {
    fetchMock.mockRestore()
  }
})
