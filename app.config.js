import dotenv from 'dotenv';

dotenv.config();

export default {
  name: 'social_network_task_5',
  slug: 'social_network_task_5',
  scheme: 'socialnetwork',
  platforms: ['ios', 'android'],
  newArchEnabled: true,
  extra: {
    requestURL: process.env.REQUEST_URL,
    graphqlURL: process.env.GRAPHQL_URL,
  },
  expo: {
    sdkVersion: '51.0.0',
    plugins: [
      'expo-router',
      ['react-native-bootsplash', { assetsDir: 'assets/bootsplash' }],
    ],
  },
  android: {
    hermes: false,
  },
};
