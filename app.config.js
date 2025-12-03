import dotenv from 'dotenv';

dotenv.config();

export default {
  expo: {
    name: 'social_network_task_5',
    slug: 'social_network_task_5',
    scheme: 'socialnetwork',
    platforms: ['ios', 'android'],
    sdkVersion: '51.0.0',
    plugins: ['expo-router'],
    extra: {
      requestURL: process.env.REQUEST_URL,
      graphqlURL: process.env.GRAPHQL_URL,
    },
    android: {
      jsEngine: 'jsc',
    },
  },
};
