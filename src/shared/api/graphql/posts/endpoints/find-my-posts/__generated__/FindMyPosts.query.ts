import type * as Types from '../../../../../../types/api-types';

import { gql } from 'graphql-tag';
import { PostFragmentFragmentDoc } from '../../../fragments/__generated__/Post.fragment';
import type * as ApolloReactCommon from 'react-apollo';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type FindMyPostsQueryVariables = Types.Exact<{
  afterCursor?: Types.InputMaybe<Types.Scalars['String']['input']>;
  limit?: Types.InputMaybe<Types.Scalars['Int']['input']>;
}>;

export type FindMyPostsQuery = {
  __typename: 'Query';
  myPosts: {
    __typename: 'FindMyPostsPaginationResponse';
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

export const FindMyPostsDocument = gql`
  query FindMyPosts($afterCursor: String, $limit: Int) {
    myPosts(input: { afterCursor: $afterCursor, limit: $limit }) {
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
 * __useFindMyPostsQuery__
 *
 * To run a query within a React component, call `useFindMyPostsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFindMyPostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFindMyPostsQuery({
 *   variables: {
 *      afterCursor: // value for 'afterCursor'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useFindMyPostsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    FindMyPostsQuery,
    FindMyPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<FindMyPostsQuery, FindMyPostsQueryVariables>(
    FindMyPostsDocument,
    options,
  );
}
export function useFindMyPostsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FindMyPostsQuery,
    FindMyPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FindMyPostsQuery,
    FindMyPostsQueryVariables
  >(FindMyPostsDocument, options);
}
export function useFindMyPostsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FindMyPostsQuery,
        FindMyPostsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FindMyPostsQuery,
    FindMyPostsQueryVariables
  >(FindMyPostsDocument, options);
}
export type FindMyPostsQueryHookResult = ReturnType<typeof useFindMyPostsQuery>;
export type FindMyPostsLazyQueryHookResult = ReturnType<
  typeof useFindMyPostsLazyQuery
>;
export type FindMyPostsSuspenseQueryHookResult = ReturnType<
  typeof useFindMyPostsSuspenseQuery
>;
export type FindMyPostsQueryResult = ApolloReactCommon.QueryResult<
  FindMyPostsQuery,
  FindMyPostsQueryVariables
>;
