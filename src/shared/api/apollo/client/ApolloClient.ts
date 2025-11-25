import {
  ApolloClient,
  createHttpLink,
  from,
  InMemoryCache,
} from '@apollo/client';

import { ENV } from '../../../config/env';
import { authLink } from '../links/authLink';
import { errorLink } from '../links/errorLink';

const httpLink = createHttpLink({
  uri: ENV.GRAPHQL_URL,
});

const cache = new InMemoryCache();

export const client = new ApolloClient({
  cache: cache,
  link: from([authLink, errorLink, httpLink]),
  clientAwareness: {
    name: 'social_network_task5',
  },
  queryDeduplication: false,
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
  },
});
