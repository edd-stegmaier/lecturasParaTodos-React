export function crearEndpointsRest(baseUrl, origen) {
  const apiBaseUrl = new URL(`${baseUrl}api/`, origen)

  return {
    generos: new URL('generos', apiBaseUrl).href,
    libros: new URL('libros', apiBaseUrl).href,
  }
}

export const ENDPOINTS_REST = crearEndpointsRest(
  import.meta.env.BASE_URL,
  window.location.origin,
)
