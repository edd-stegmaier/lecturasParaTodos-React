import { libros } from './librosMock.js'
import { prestamos } from './prestamosMock.js'
import { usuarios } from './usuariosMock.js'

export function limitarPorGenero(catalogo) {
  const librosPorGenero = new Map()

  return catalogo.filter((libro) => {
    const cantidadActual = librosPorGenero.get(libro.genero) ?? 0

    if (cantidadActual >= 10) {
      return false
    }

    librosPorGenero.set(libro.genero, cantidadActual + 1)
    return true
  })
}

function obtenerPrestamosVigentes(libroId) {
  return prestamos
    .filter(
      (prestamo) =>
        prestamo.libroId === libroId && prestamo.fechaDevolucionReal === null,
    )
    .map((prestamo) => {
      const usuario = usuarios.find(
        (candidato) => candidato.id === prestamo.usuarioId,
      )

      if (!usuario) {
        throw new Error(`No existe el usuario ${prestamo.usuarioId}.`)
      }

      return { ...prestamo, usuario }
    })
}

export function obtenerResumenLibro(libro) {
  const prestamosVigentes = obtenerPrestamosVigentes(libro.id)

  return {
    ...libro,
    copiasPrestadas: prestamosVigentes.length,
    copiasDisponibles: libro.copiasTotales - prestamosVigentes.length,
    usuariosConPrestamos: prestamosVigentes.map(({ usuario }) => usuario),
  }
}

export function obtenerDetalleLibro(id) {
  const libro = libros.find((candidato) => candidato.id === id)

  if (!libro) {
    return null
  }

  return {
    ...obtenerResumenLibro(libro),
    prestamosVigentes: obtenerPrestamosVigentes(libro.id),
  }
}
