import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint.js'

export function renderWithProviders(ui, { initialEntries = ['/'] } = {}) {
  const client = new ApolloClient({
    link: new HttpLink({ uri: GRAPHQL_ENDPOINT }),
    cache: new InMemoryCache({ addTypename: false }),
  })

  return render(
    <ApolloProvider client={client}>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </ApolloProvider>,
  )
}
