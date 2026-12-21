import {
  limitarPorGenero,
  obtenerDetalleLibro,
  obtenerResumenLibro,
} from '../../src/mocks/biblioteca/consultasMock.js'
import { libros } from '../../src/mocks/biblioteca/librosMock.js'

const catalogo = libros.map(obtenerResumenLibro)
const generos = [...new Set(libros.map(({ genero }) => genero))]

function rutaApp(path) {
  const basePath = new URL(Cypress.config('baseUrl')).pathname.replace(/\/$/, '')
  return `${basePath}${path}`
}

describe('recorridos de la biblioteca', () => {
  let modoCatalogo
  let modoGraphql
  let intentosGraphql

  beforeEach(() => {
    modoCatalogo = 'normal'
    modoGraphql = 'normal'
    intentosGraphql = 0

    cy.intercept('GET', '**/api/generos', { statusCode: 200, body: generos })
    cy.intercept('GET', '**/api/libros*', (request) => {
      if (modoCatalogo === 'vacio') {
        request.reply({
          statusCode: 200,
          body: [],
        })
        return
      }

      if (modoCatalogo === 'errorREST') {
        request.reply({
          statusCode: 500,
          body: { mensaje: 'Catálogo temporalmente no disponible.' },
        })
        return
      }

      const genero = new URL(request.url).searchParams.get('genero')
      const librosFiltrados = genero
        ? catalogo.filter((libro) => libro.genero === genero)
        : catalogo

      request.reply({
        statusCode: 200,
        body: limitarPorGenero(librosFiltrados),
      })
    }).as('catalogo')
    cy.intercept('POST', '**/graphql', (request) => {
      const { operationName, variables } = request.body

      if (modoGraphql === 'errorUnaVez') {
        intentosGraphql += 1

        if (intentosGraphql === 1) {
          request.reply({
            statusCode: 200,
            body: {
              errors: [
                {
                  message:
                    'ApolloError: Network error: upstream GraphQL service returned HTTP 503.',
                },
              ],
            },
          })
          return
        }

        request.reply({
          statusCode: 200,
          body: { data: { libro: obtenerDetalleLibro(variables.id) } },
        })
        return
      }

      if (operationName !== 'ObtenerDetalleLibro') {
        request.reply({
          statusCode: 400,
          body: { errors: [{ message: 'Operación GraphQL no soportada.' }] },
        })
        return
      }

      request.reply({
        statusCode: 200,
        body: { data: { libro: obtenerDetalleLibro(variables.id) } },
      })
    })
  })

  it('E2E-01: entra sin login y explora el catálogo', () => {
    cy.visit('/')

    cy.contains('h1', 'Hay una historia esperando por ti.').should('be.visible')
    cy.contains('a', 'Explorar el catálogo').click()
    cy.location('pathname').should('eq', rutaApp('/libros'))
    cy.get('[data-cy="libro-card"]').should('have.length', 14)

    cy.get('[data-cy="libro-card"]').first().within(() => {
      cy.get('[data-cy="libro-titulo"]')
        .should('be.visible')
        .and('contain', 'Las órbitas de papel')
      cy.contains('9780000000019').should('be.visible')
      cy.contains('dt', 'Disponibles')
        .parent()
        .find('dd')
        .should('have.text', '2')
      cy.contains('dt', 'Prestadas')
        .parent()
        .find('dd')
        .should('have.text', '1')
      cy.contains('Sofía Rojas').should('be.visible')
    })
  })

  it('E2E-02: filtra por género y respeta el máximo de diez libros', () => {
    cy.visit('/libros')
    cy.get('[data-cy="libro-card"]').should('have.length', 14)
    cy.get('[data-cy="filtro-genero"]').select('Ciencia ficción')

    cy.get('[data-cy="libro-card"]').should('have.length', 10)
    cy.get('[data-cy="libro-card"]').each(($card) => {
      cy.wrap($card).contains('Ciencia ficción').should('be.visible')
    })
  })

  it('E2E-03: consulta préstamos y vuelve al catálogo', () => {
    cy.visit('/libros')
    cy.contains('[data-cy="libro-card"]', 'El archivo de las estrellas')
      .find('[data-cy="ver-detalle-libro"]')
      .click()

    cy.location('pathname').should('eq', rutaApp('/libros/libro-002'))
    cy.get('[data-cy="detalle-libro-titulo"]')
      .should('be.visible')
      .and('contain', 'El archivo de las estrellas')
    cy.get('[data-cy="prestamo-item"]').should('have.length', 2)
    cy.get('[data-cy="prestamo-item"]').first().within(() => {
      cy.contains('Mateo Silva').should('be.visible')
      cy.contains('4 de diciembre de 2026').should('be.visible')
      cy.contains('19 de diciembre de 2026').should('be.visible')
    })

    cy.get('[data-cy="volver-catalogo"]').click()
    cy.location('pathname').should('eq', rutaApp('/libros'))
    cy.get('[data-cy="libro-card"]').should('have.length', 14)
  })

  it('E2E-04: muestra el estado vacío del catálogo', () => {
    modoCatalogo = 'vacio'
    cy.visit('/libros')

    cy.contains('[role="status"]', 'No encontramos libros para este filtro.')
      .should('be.visible')
  })

  it('E2E-05: permite reintentar después de un error REST', () => {
    modoCatalogo = 'errorREST'
    cy.visit('/libros')

    cy.contains('[role="alert"]', 'Catálogo temporalmente no disponible.')
      .should('be.visible')
    cy.then(() => {
      modoCatalogo = 'vacio'
    })
    cy.get('[data-cy="reintentar-catalogo"]').click()
    cy.contains('[role="status"]', 'No encontramos libros para este filtro.')
      .should('be.visible')
  })

  it('E2E-06: informa si el libro solicitado no existe', () => {
    cy.visit('/libros/libro-inexistente')

    cy.contains('h1', 'No encontramos este libro.').should('be.visible')
    cy.get('[data-cy="volver-catalogo"]')
      .should('be.visible')
      .and('have.attr', 'href', rutaApp('/libros'))
  })

  it('E2E-07: informa un error GraphQL y permite recuperarse', () => {
    modoGraphql = 'errorUnaVez'
    cy.visit('/libros/libro-001')

    cy.contains('[role="alert"]', 'No se pudo cargar el detalle del libro.')
      .should('be.visible')
      .and('contain', 'Revisa tu conexión e inténtalo nuevamente.')
      .and('not.contain', 'ApolloError')
    cy.get('[data-cy="reintentar-detalle"]').click()
    cy.get('[data-cy="detalle-libro-titulo"]')
      .should('be.visible')
      .and('contain', 'Las órbitas de papel')
  })
})
