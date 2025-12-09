import type * as Types from '../../../../../../types/api-types';

import { gql } from 'graphql-tag';
import { PostFragmentFragmentDoc } from '../../../fragments/__generated__/Post.fragment';
import type * as ApolloReactCommon from 'react-apollo';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type CreatePostMutationVariables = Types.Exact<{
  input: Types.CreatePostRequest;
}>;

export type CreatePostMutation = {
  __typename: 'Mutation';
  postCreate: {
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

export const CreatePostDocument = gql`
  mutation CreatePost($input: CreatePostRequest!) {
    postCreate(input: $input) {
      ...PostFragment
    }
  }
  ${PostFragmentFragmentDoc}
`;
export type CreatePostMutationFn = ApolloReactCommon.MutationFunction<
  CreatePostMutation,
  CreatePostMutationVariables
>;

/**
 * __useCreatePostMutation__
 *
 * To run a mutation, you first call `useCreatePostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatePostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createPostMutation, { data, loading, error }] = useCreatePostMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreatePostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CreatePostMutation,
    CreatePostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    CreatePostMutation,
    CreatePostMutationVariables
  >(CreatePostDocument, options);
}
export type CreatePostMutationHookResult = ReturnType<
  typeof useCreatePostMutation
>;
export type CreatePostMutationResult =
  ApolloReactCommon.MutationResult<CreatePostMutation>;
export type CreatePostMutationOptions = ApolloReactCommon.BaseMutationOptions<
  CreatePostMutation,
  CreatePostMutationVariables
>;
