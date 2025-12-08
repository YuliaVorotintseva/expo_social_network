import type * as Types from '../../../../../../types/api-types';

import { gql } from 'graphql-tag';
import { PostFragmentFragmentDoc } from '../../../fragments/__generated__/Post.fragment';
import type * as ApolloReactCommon from 'react-apollo';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type UnlikePostMutationVariables = Types.Exact<{
  input: Types.PostIdRequest;
}>;

export type UnlikePostMutation = {
  __typename: 'Mutation';
  postUnlike: {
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

export const UnlikePostDocument = gql`
  mutation UnlikePost($input: PostIdRequest!) {
    postUnlike(input: $input) {
      ...PostFragment
    }
  }
  ${PostFragmentFragmentDoc}
`;
export type UnlikePostMutationFn = ApolloReactCommon.MutationFunction<
  UnlikePostMutation,
  UnlikePostMutationVariables
>;

/**
 * __useUnlikePostMutation__
 *
 * To run a mutation, you first call `useUnlikePostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUnlikePostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [unlikePostMutation, { data, loading, error }] = useUnlikePostMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUnlikePostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UnlikePostMutation,
    UnlikePostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UnlikePostMutation,
    UnlikePostMutationVariables
  >(UnlikePostDocument, options);
}
export type UnlikePostMutationHookResult = ReturnType<
  typeof useUnlikePostMutation
>;
export type UnlikePostMutationResult =
  ApolloReactCommon.MutationResult<UnlikePostMutation>;
export type UnlikePostMutationOptions = ApolloReactCommon.BaseMutationOptions<
  UnlikePostMutation,
  UnlikePostMutationVariables
>;
