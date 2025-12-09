import { gql } from 'graphql-tag';
export type UserFragmentFragment = {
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

export const UserFragmentFragmentDoc = gql`
  fragment UserFragment on UserModel {
    id
    avatarUrl
    firstName
    lastName
    middleName
    phone
    gender
    email
    birthDate
    country
    createdAt
    updatedAt
  }
`;
