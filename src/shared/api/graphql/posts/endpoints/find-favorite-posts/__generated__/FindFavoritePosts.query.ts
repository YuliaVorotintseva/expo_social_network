import type * as Types from '../../../../../../types/api-types';

import { gql } from 'graphql-tag';
import { PostFragmentFragmentDoc } from '../../../fragments/__generated__/Post.fragment';
import type * as ApolloReactCommon from 'react-apollo';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type FindFavoritesPostsQueryVariables = Types.Exact<{
  afterCursor?: Types.InputMaybe<Types.Scalars['String']['input']>;
  limit?: Types.InputMaybe<Types.Scalars['Int']['input']>;
}>;

export type FindFavoritesPostsQuery = {
  __typename: 'Query';
  favouritePosts: {
    __typename: 'FindFavouritePostsPaginationResponse';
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

export const FindFavoritesPostsDocument = gql`
  query FindFavoritesPosts($afterCursor: String, $limit: Int) {
    favouritePosts(input: { afterCursor: $afterCursor, limit: $limit }) {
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
 * __useFindFavoritesPostsQuery__
 *
 * To run a query within a React component, call `useFindFavoritesPostsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFindFavoritesPostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFindFavoritesPostsQuery({
 *   variables: {
 *      afterCursor: // value for 'afterCursor'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useFindFavoritesPostsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    FindFavoritesPostsQuery,
    FindFavoritesPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    FindFavoritesPostsQuery,
    FindFavoritesPostsQueryVariables
  >(FindFavoritesPostsDocument, options);
}
export function useFindFavoritesPostsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FindFavoritesPostsQuery,
    FindFavoritesPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FindFavoritesPostsQuery,
    FindFavoritesPostsQueryVariables
  >(FindFavoritesPostsDocument, options);
}
export function useFindFavoritesPostsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FindFavoritesPostsQuery,
        FindFavoritesPostsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FindFavoritesPostsQuery,
    FindFavoritesPostsQueryVariables
  >(FindFavoritesPostsDocument, options);
}
export type FindFavoritesPostsQueryHookResult = ReturnType<
  typeof useFindFavoritesPostsQuery
>;
export type FindFavoritesPostsLazyQueryHookResult = ReturnType<
  typeof useFindFavoritesPostsLazyQuery
>;
export type FindFavoritesPostsSuspenseQueryHookResult = ReturnType<
  typeof useFindFavoritesPostsSuspenseQuery
>;
export type FindFavoritesPostsQueryResult = ApolloReactCommon.QueryResult<
  FindFavoritesPostsQuery,
  FindFavoritesPostsQueryVariables
>;
