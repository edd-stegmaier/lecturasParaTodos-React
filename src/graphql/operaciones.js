import { gql } from '@apollo/client'

export const OBTENER_DETALLE_LIBRO = gql`
  query ObtenerDetalleLibro($id: ID!) {
    libro(id: $id) {
      id
      titulo
      autor
      isbn
      genero
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      usuariosConPrestamos {
        id
        nombre
      }
      prestamosVigentes {
        id
        fechaPrestamo
        fechaDevolucion
        fechaDevolucionReal
        usuario {
          id
          nombre
        }
      }
    }
  }
`
