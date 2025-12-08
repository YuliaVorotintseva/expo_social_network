import type * as Types from '../../../../../../types/api-types';

import { gql } from 'graphql-tag';
import { UserFragmentFragmentDoc } from '../../../fragments/__generated__/User.fragment';
import type * as ApolloReactCommon from 'react-apollo';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type GetInfoAboutMeQueryVariables = Types.Exact<{
  [key: string]: never;
}>;

export type GetInfoAboutMeQuery = {
  __typename: 'Query';
  userMe: {
    __typename: 'UserModel';
    id: string;
    avatarUrl?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    middleName?: string | null;
    phone?: string | null;
    gender?: string | null;
    email: string;
    birthDate?: string | null;
    country?: string | null;
    createdAt: string;
    updatedAt: string;
  };
};

export const GetInfoAboutMeDocument = gql`
  query GetInfoAboutMe {
    userMe {
      ...UserFragment
    }
  }
  ${UserFragmentFragmentDoc}
`;

/**
 * __useGetInfoAboutMeQuery__
 *
 * To run a query within a React component, call `useGetInfoAboutMeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetInfoAboutMeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetInfoAboutMeQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetInfoAboutMeQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    GetInfoAboutMeQuery,
    GetInfoAboutMeQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    GetInfoAboutMeQuery,
    GetInfoAboutMeQueryVariables
  >(GetInfoAboutMeDocument, options);
}
export function useGetInfoAboutMeLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    GetInfoAboutMeQuery,
    GetInfoAboutMeQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    GetInfoAboutMeQuery,
    GetInfoAboutMeQueryVariables
  >(GetInfoAboutMeDocument, options);
}
export function useGetInfoAboutMeSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        GetInfoAboutMeQuery,
        GetInfoAboutMeQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    GetInfoAboutMeQuery,
    GetInfoAboutMeQueryVariables
  >(GetInfoAboutMeDocument, options);
}
export type GetInfoAboutMeQueryHookResult = ReturnType<
  typeof useGetInfoAboutMeQuery
>;
export type GetInfoAboutMeLazyQueryHookResult = ReturnType<
  typeof useGetInfoAboutMeLazyQuery
>;
export type GetInfoAboutMeSuspenseQueryHookResult = ReturnType<
  typeof useGetInfoAboutMeSuspenseQuery
>;
export type GetInfoAboutMeQueryResult = ApolloReactCommon.QueryResult<
  GetInfoAboutMeQuery,
  GetInfoAboutMeQueryVariables
>;
