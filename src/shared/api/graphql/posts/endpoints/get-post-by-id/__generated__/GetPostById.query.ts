import type * as Types from '../../../../../../types/api-types';

import { gql } from 'graphql-tag';
import { PostFragmentFragmentDoc } from '../../../fragments/__generated__/Post.fragment';
import type * as ApolloReactCommon from 'react-apollo';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type GetPostByIdQueryVariables = Types.Exact<{
  input: Types.PostIdRequest;
}>;

export type GetPostByIdQuery = {
  __typename: 'Query';
  post: {
    __typename: 'PostModel';
    id: string;
    title: string;
    description: string;
    mediaUrl: string;
    likesCount: number;
    isLiked: boolean;
    authorId: string;
    createdAt: string;
    updatedAt: string;
    author: {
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
};

export const GetPostByIdDocument = gql`
  query GetPostById($input: PostIdRequest!) {
    post(input: $input) {
      ...PostFragment
    }
  }
  ${PostFragmentFragmentDoc}
`;

/**
 * __useGetPostByIdQuery__
 *
 * To run a query within a React component, call `useGetPostByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPostByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPostByIdQuery({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useGetPostByIdQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    GetPostByIdQuery,
    GetPostByIdQueryVariables
  > &
    (
      | { variables: GetPostByIdQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<GetPostByIdQuery, GetPostByIdQueryVariables>(
    GetPostByIdDocument,
    options,
  );
}
export function useGetPostByIdLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    GetPostByIdQuery,
    GetPostByIdQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    GetPostByIdQuery,
    GetPostByIdQueryVariables
  >(GetPostByIdDocument, options);
}
export type GetPostByIdQueryHookResult = ReturnType<typeof useGetPostByIdQuery>;
export type GetPostByIdLazyQueryHookResult = ReturnType<
  typeof useGetPostByIdLazyQuery
>;
export type GetPostByIdQueryResult = ApolloReactCommon.QueryResult<
  GetPostByIdQuery,
  GetPostByIdQueryVariables
>;
