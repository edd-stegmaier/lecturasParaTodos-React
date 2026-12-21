import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { expect, it } from 'vitest'
import App from '../App.jsx'
import { ENDPOINTS_REST } from '../api/endpoints.js'
import { renderWithProviders } from './renderWithProviders.jsx'
import { server } from './setup.js'

function renderCatalogo() {
  return renderWithProviders(<App />, { initialEntries: ['/libros'] })
}

it('carga el catálogo REST con detalles de disponibilidad y usuarios', async () => {
  renderCatalogo()

  expect(screen.getByRole('status')).toHaveTextContent('Cargando catálogo')

  const tarjeta = await screen.findByRole('article', {
    name: 'Las órbitas de papel',
  })

  expect(screen.getAllByRole('article')).toHaveLength(14)
  expect(
    within(tarjeta).getByText(/Elena Monteverde/),
  ).toBeInTheDocument()
  expect(within(tarjeta).getByText(/9780000000019/)).toBeInTheDocument()
  const copiasDisponibles = within(tarjeta).getByText('Disponibles', {
    selector: 'dt',
  }).parentElement
  const copiasPrestadas = within(tarjeta).getByText('Prestadas', {
    selector: 'dt',
  }).parentElement

  expect(
    within(copiasDisponibles).getByText('2', { selector: 'dd' }),
  ).toBeInTheDocument()
  expect(
    within(copiasPrestadas).getByText('1', { selector: 'dd' }),
  ).toBeInTheDocument()
  expect(within(tarjeta).getByText('Sofía Rojas')).toBeInTheDocument()
})

it('filtra libros por género', async () => {
  const user = userEvent.setup()
  renderCatalogo()

  const filtro = await screen.findByRole('combobox', {
    name: 'Filtrar por género',
  })
  await screen.findByRole('article', { name: 'Las órbitas de papel' })
  await user.selectOptions(filtro, 'Fantasía')

  expect(
    await screen.findByRole('article', {
      name: 'La biblioteca de los siete vientos',
    }),
  ).toBeInTheDocument()
  expect(screen.getAllByRole('article')).toHaveLength(2)
  expect(
    screen.queryByRole('article', { name: 'Las órbitas de papel' }),
  ).not.toBeInTheDocument()
})

it('informa cuando el catálogo no tiene resultados', async () => {
  server.use(http.get(ENDPOINTS_REST.libros, () => HttpResponse.json([])))
  renderCatalogo()

  expect(
    await screen.findByText('No encontramos libros para este filtro.'),
  ).toHaveAttribute('role', 'status')
})

it('muestra errores y permite reintentar la carga', async () => {
  const user = userEvent.setup()
  let debeFallar = true
  server.use(
    http.get(ENDPOINTS_REST.libros, () => {
      if (debeFallar) {
        debeFallar = false
        return HttpResponse.json(
          { mensaje: 'Catálogo temporalmente no disponible.' },
          { status: 500 },
        )
      }

      return HttpResponse.json([])
    }),
  )
  renderCatalogo()

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Catálogo temporalmente no disponible.',
  )
  await user.click(screen.getByRole('button', { name: 'Reintentar' }))

  expect(
    await screen.findByText('No encontramos libros para este filtro.'),
  ).toHaveAttribute('role', 'status')
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})
