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

const cache = new InMemoryCache({
  typePolicies: {
    PostModel: {
      keyFields: ['id'],
    },
    Query: {
      fields: {
        posts: {
          keyArgs: ['type'],
          merge(existing = { data: [], pageInfo: null }, incoming) {
            return { ...incoming, data: [...existing.data, ...incoming.data] };
          },
        },
        myPosts: {
          keyArgs: false,
          merge(existing = { data: [], pageInfo: null }, incoming) {
            return { ...incoming, data: [...existing.data, ...incoming.data] };
          },
        },
        favouritePosts: {
          keyArgs: false,
          merge(existing = { data: [], pageInfo: null }, incoming) {
            return { ...incoming, data: [...existing.data, ...incoming.data] };
          },
        },
      },
    },
  },
});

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
