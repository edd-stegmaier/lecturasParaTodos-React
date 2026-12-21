import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import App from '../App.jsx'
import { renderWithProviders } from './renderWithProviders.jsx'

it('muestra la portada y permite ir al catálogo', async () => {
  const user = userEvent.setup()

  renderWithProviders(<App />)

  expect(
    screen.getByRole('heading', { name: 'Hay una historia esperando por ti.' }),
  ).toBeInTheDocument()

  await user.click(screen.getByRole('link', { name: 'Explorar el catálogo' }))

  expect(
    screen.getByRole('heading', { name: 'Explora el catálogo' }),
  ).toBeInTheDocument()
})

it('muestra la ficha para una ruta dinámica de libro', async () => {
  renderWithProviders(<App />, { initialEntries: ['/libros/libro-001'] })

  expect(
    await screen.findByRole('heading', {
      name: 'Las órbitas de papel',
    }),
  ).toBeInTheDocument()
})

it('muestra una página de error para rutas desconocidas', () => {
  renderWithProviders(<App />, { initialEntries: ['/ruta-inexistente'] })

  expect(
    screen.getByRole('heading', { name: 'No encontramos esta página.' }),
  ).toBeInTheDocument()
})
