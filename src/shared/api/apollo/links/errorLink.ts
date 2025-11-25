import { onError } from '@apollo/client/link/error';
import { GraphQLError } from 'graphql';

export const errorLink = onError((error: any) => {
  if (error.graphQLErrors) {
    error.graphQLErrors.forEach((err: GraphQLError) => {
      console.log(
        `[GraphQL error]: Message: ${err.message}, Location: ${JSON.stringify(err.locations)}, Path: ${JSON.stringify(err.path)}`,
      );
    });
  }

  if (error.networkError) {
    console.log(`[Network error]:`, error.networkError);
  }
});
