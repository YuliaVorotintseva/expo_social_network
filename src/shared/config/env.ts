import Constants from 'expo-constants';

export const ENV = {
  REQUEST_URL: Constants.expoConfig?.extra?.requestURL,
  GRAPHQL_URL: Constants.expoConfig?.extra?.graphqlURL,
};
