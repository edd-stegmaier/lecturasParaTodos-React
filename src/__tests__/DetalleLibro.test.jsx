import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { expect, it } from 'vitest'
import App from '../App.jsx'
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint.js'
import { obtenerDetalleLibro } from '../mocks/biblioteca/consultasMock.js'
import { renderWithProviders } from './renderWithProviders.jsx'
import { server } from './setup.js'

function renderDetalle(id) {
  return renderWithProviders(<App />, {
    initialEntries: [`/libros/${id}`],
  })
}

it('consulta GraphQL y muestra el libro, prestatarios y fechas', async () => {
  const user = userEvent.setup()
  const { container } = renderDetalle('libro-002')

  expect(screen.getByRole('status')).toHaveTextContent(
    'Cargando detalle del libro',
  )
  expect(
    await screen.findByRole('heading', {
      name: 'El archivo de las estrellas',
    }),
  ).toBeInTheDocument()
  expect(screen.getByText('Mateo Silva')).toBeInTheDocument()
  expect(screen.getByText('Valeria Soto')).toBeInTheDocument()
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(container.querySelector('time[datetime="2026-12-04"]')).toBeTruthy()
  expect(container.querySelector('time[datetime="2026-12-19"]')).toBeTruthy()

  await user.click(screen.getByRole('link', { name: 'Volver al catálogo' }))
  expect(
    await screen.findByRole('heading', { name: 'Explora el catálogo' }),
  ).toBeInTheDocument()
})

it('informa si el libro no existe', async () => {
  renderDetalle('libro-inexistente')

  expect(
    await screen.findByRole('heading', { name: 'No encontramos este libro.' }),
  ).toBeInTheDocument()
})

it('muestra errores GraphQL y permite reintentar', async () => {
  const user = userEvent.setup()
  let debeFallar = true
  server.use(
    http.post(GRAPHQL_ENDPOINT, async ({ request }) => {
      const { variables } = await request.json()

      if (debeFallar) {
        debeFallar = false
        return HttpResponse.json({
          errors: [
            {
              message:
                'ApolloError: Network error: upstream GraphQL service returned HTTP 503.',
            },
          ],
        })
      }

      return HttpResponse.json({
        data: { libro: obtenerDetalleLibro(variables.id) },
      })
    }),
  )
  renderDetalle('libro-001')

  const alerta = await screen.findByRole('alert')
  expect(alerta).toHaveTextContent(
    'No se pudo cargar el detalle del libro.',
  )
  expect(alerta).toHaveTextContent(
    'Revisa tu conexión e inténtalo nuevamente.',
  )
  expect(alerta).not.toHaveTextContent('ApolloError')
  await user.click(screen.getByRole('button', { name: 'Reintentar' }))

  expect(
    await screen.findByRole('heading', { name: 'Las órbitas de papel' }),
  ).toBeInTheDocument()
})

it('informa cuando el libro no tiene préstamos vigentes', async () => {
  renderDetalle('libro-005')

  expect(
    await screen.findByText('Este libro no tiene préstamos vigentes.'),
  ).toBeInTheDocument()
})
