import Constants from 'expo-constants';

export const ENV = {
  REQUEST_URL:
    Constants.expoConfig?.extra?.requestURL ??
    'https://internship-social-media.purrweb.net',
  GRAPHQL_URL:
    Constants.expoConfig?.extra?.graphqlURL ??
    'https://internship-social-media.purrweb.net/graphql',
};
