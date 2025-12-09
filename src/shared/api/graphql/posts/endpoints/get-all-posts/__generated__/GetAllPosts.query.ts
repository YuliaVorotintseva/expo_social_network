import type * as Types from '../../../../../../types/api-types';

import { gql } from 'graphql-tag';
import { PostFragmentFragmentDoc } from '../../../fragments/__generated__/Post.fragment';
import type * as ApolloReactCommon from 'react-apollo';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type GetAllPostsQueryVariables = Types.Exact<{
  afterCursor?: Types.InputMaybe<Types.Scalars['String']['input']>;
  limit?: Types.InputMaybe<Types.Scalars['Int']['input']>;
  type: Types.PostFilterType;
}>;

export type GetAllPostsQuery = {
  __typename: 'Query';
  posts: {
    __typename: 'FindPostsPaginationResponse';
    data?: Array<{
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
    }> | null;
    pageInfo?: {
      __typename: 'PageAfterCursorInfo';
      afterCursor?: string | null;
      count: number;
      perPage: number;
    } | null;
  };
};

export const GetAllPostsDocument = gql`
  query GetAllPosts($afterCursor: String, $limit: Int, $type: PostFilterType!) {
    posts(input: { afterCursor: $afterCursor, limit: $limit, type: $type }) {
      __typename
      data {
        ...PostFragment
      }
      pageInfo {
        afterCursor
        count
        perPage
      }
    }
  }
  ${PostFragmentFragmentDoc}
`;

/**
 * __useGetAllPostsQuery__
 *
 * To run a query within a React component, call `useGetAllPostsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAllPostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAllPostsQuery({
 *   variables: {
 *      afterCursor: // value for 'afterCursor'
 *      limit: // value for 'limit'
 *      type: // value for 'type'
 *   },
 * });
 */
export function useGetAllPostsQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    GetAllPostsQuery,
    GetAllPostsQueryVariables
  > &
    (
      | { variables: GetAllPostsQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<GetAllPostsQuery, GetAllPostsQueryVariables>(
    GetAllPostsDocument,
    options,
  );
}
export function useGetAllPostsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    GetAllPostsQuery,
    GetAllPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    GetAllPostsQuery,
    GetAllPostsQueryVariables
  >(GetAllPostsDocument, options);
}
export type GetAllPostsQueryHookResult = ReturnType<typeof useGetAllPostsQuery>;
export type GetAllPostsLazyQueryHookResult = ReturnType<
  typeof useGetAllPostsLazyQuery
>;
export type GetAllPostsQueryResult = ApolloReactCommon.QueryResult<
  GetAllPostsQuery,
  GetAllPostsQueryVariables
>;
