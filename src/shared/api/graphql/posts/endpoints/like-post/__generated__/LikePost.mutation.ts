import type * as Types from '../../../../../../types/api-types';

import { gql } from 'graphql-tag';
import { PostFragmentFragmentDoc } from '../../../fragments/__generated__/Post.fragment';
import type * as ApolloReactCommon from 'react-apollo';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type LikePostMutationVariables = Types.Exact<{
  input: Types.PostIdRequest;
}>;

export type LikePostMutation = {
  __typename: 'Mutation';
  postLike: {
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

export const LikePostDocument = gql`
  mutation LikePost($input: PostIdRequest!) {
    postLike(input: $input) {
      ...PostFragment
    }
  }
  ${PostFragmentFragmentDoc}
`;
export type LikePostMutationFn = ApolloReactCommon.MutationFunction<
  LikePostMutation,
  LikePostMutationVariables
>;

/**
 * __useLikePostMutation__
 *
 * To run a mutation, you first call `useLikePostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLikePostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [likePostMutation, { data, loading, error }] = useLikePostMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useLikePostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    LikePostMutation,
    LikePostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    LikePostMutation,
    LikePostMutationVariables
  >(LikePostDocument, options);
}
export type LikePostMutationHookResult = ReturnType<typeof useLikePostMutation>;
export type LikePostMutationResult =
  ApolloReactCommon.MutationResult<LikePostMutation>;
export type LikePostMutationOptions = ApolloReactCommon.BaseMutationOptions<
  LikePostMutation,
  LikePostMutationVariables
>;
