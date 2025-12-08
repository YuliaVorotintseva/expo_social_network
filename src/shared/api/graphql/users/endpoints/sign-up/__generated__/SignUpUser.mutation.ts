import type * as Types from '../../../../../../types/api-types';

import { gql } from 'graphql-tag';
import { UserFragmentFragmentDoc } from '../../../fragments/__generated__/User.fragment';
import type * as ApolloReactCommon from 'react-apollo';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type SignUpUserMutationVariables = Types.Exact<{
  input: Types.SignUpRequest;
}>;

export type SignUpUserMutation = {
  __typename: 'Mutation';
  userSignUp: {
    __typename: 'SignUpResponse';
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

export const SignUpUserDocument = gql`
  mutation SignUpUser($input: SignUpRequest!) {
    userSignUp(input: $input) {
      user {
        ...UserFragment
      }
      token
    }
  }
  ${UserFragmentFragmentDoc}
`;
export type SignUpUserMutationFn = ApolloReactCommon.MutationFunction<
  SignUpUserMutation,
  SignUpUserMutationVariables
>;

/**
 * __useSignUpUserMutation__
 *
 * To run a mutation, you first call `useSignUpUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignUpUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signUpUserMutation, { data, loading, error }] = useSignUpUserMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSignUpUserMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SignUpUserMutation,
    SignUpUserMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SignUpUserMutation,
    SignUpUserMutationVariables
  >(SignUpUserDocument, options);
}
export type SignUpUserMutationHookResult = ReturnType<
  typeof useSignUpUserMutation
>;
export type SignUpUserMutationResult =
  ApolloReactCommon.MutationResult<SignUpUserMutation>;
export type SignUpUserMutationOptions = ApolloReactCommon.BaseMutationOptions<
  SignUpUserMutation,
  SignUpUserMutationVariables
>;
