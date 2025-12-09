import { gql } from 'graphql-tag';
import { UserFragmentFragmentDoc } from '../../../users/fragments/__generated__/User.fragment';
export type PostFragmentFragment = {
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

export const PostFragmentFragmentDoc = gql`
  fragment PostFragment on PostModel {
    __typename
    id
    title
    description
    mediaUrl
    likesCount
    isLiked
    author {
      ...UserFragment
    }
    authorId
    createdAt
    updatedAt
  }
  ${UserFragmentFragmentDoc}
`;
