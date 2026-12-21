import { ENDPOINTS_REST } from '../api/endpoints.js'

const MENSAJES_RECURSOS = {
  generos: {
    conexion: 'No se pudo conectar con el servicio de géneros.',
    http: (status) => `No se pudieron cargar los géneros (HTTP ${status}).`,
    json: 'El servicio devolvió una respuesta que no es JSON válido.',
    lista: 'La respuesta del servicio de géneros no contiene una lista válida.',
  },
  libros: {
    conexion: 'No se pudo conectar con el servicio del catálogo de libros.',
    http: (status) => `No se pudo cargar el catálogo de libros (HTTP ${status}).`,
    json: 'El servicio devolvió una respuesta que no es JSON válido.',
    lista:
      'La respuesta del servicio del catálogo de libros no contiene una lista válida.',
  },
}

function esSolicitudCancelada(error) {
  return (
    error !== null &&
    typeof error === 'object' &&
    'name' in error &&
    error.name === 'AbortError'
  )
}

async function obtenerMensajeHttp(response, recurso) {
  const mensajePredeterminado = recurso.http(response.status)

  try {
    const cuerpo = await response.json()
    return typeof cuerpo?.mensaje === 'string'
      ? cuerpo.mensaje
      : mensajePredeterminado
  } catch (error) {
    if (error instanceof SyntaxError) {
      return mensajePredeterminado
    }

    throw error
  }
}

async function obtenerLista(url, recurso, signal) {
  let response

  try {
    response = await fetch(url, { signal })
  } catch (error) {
    if (esSolicitudCancelada(error)) {
      throw error
    }

    throw new Error(recurso.conexion, { cause: error })
  }

  if (!response.ok) {
    throw new Error(await obtenerMensajeHttp(response, recurso))
  }

  let resultado
  try {
    resultado = await response.json()
  } catch (error) {
    if (esSolicitudCancelada(error)) {
      throw error
    }

    throw new Error(recurso.json, { cause: error })
  }

  if (!Array.isArray(resultado)) {
    throw new Error(recurso.lista)
  }

  return resultado
}

export function obtenerGeneros({ signal } = {}) {
  const url = new URL(ENDPOINTS_REST.generos)
  return obtenerLista(url, MENSAJES_RECURSOS.generos, signal)
}

export function obtenerLibros({ genero, signal } = {}) {
  const url = new URL(ENDPOINTS_REST.libros)

  if (genero) {
    url.searchParams.set('genero', genero)
  }

  return obtenerLista(url, MENSAJES_RECURSOS.libros, signal)
}
