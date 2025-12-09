import type * as Types from '../../../../../../types/api-types';

import { gql } from 'graphql-tag';
import { UserFragmentFragmentDoc } from '../../../fragments/__generated__/User.fragment';
import type * as ApolloReactCommon from 'react-apollo';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type SignInUserMutationVariables = Types.Exact<{
  input: Types.SignInRequest;
}>;

export type SignInUserMutation = {
  __typename: 'Mutation';
  userSignIn: {
    __typename: 'SignInResponse';
    token?: string | null;
    user?: {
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
    } | null;
  };
};

export const SignInUserDocument = gql`
  mutation SignInUser($input: SignInRequest!) {
    userSignIn(input: $input) {
      user {
        ...UserFragment
      }
      token
    }
  }
  ${UserFragmentFragmentDoc}
`;
export type SignInUserMutationFn = ApolloReactCommon.MutationFunction<
  SignInUserMutation,
  SignInUserMutationVariables
>;

/**
 * __useSignInUserMutation__
 *
 * To run a mutation, you first call `useSignInUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignInUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signInUserMutation, { data, loading, error }] = useSignInUserMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSignInUserMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SignInUserMutation,
    SignInUserMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SignInUserMutation,
    SignInUserMutationVariables
  >(SignInUserDocument, options);
}
export type SignInUserMutationHookResult = ReturnType<
  typeof useSignInUserMutation
>;
export type SignInUserMutationResult =
  ApolloReactCommon.MutationResult<SignInUserMutation>;
export type SignInUserMutationOptions = ApolloReactCommon.BaseMutationOptions<
  SignInUserMutation,
  SignInUserMutationVariables
>;
