import dotenv from 'dotenv';

dotenv.config();

export default {
  name: 'social_network_task_5',
  slug: 'social_network_task_5',
  scheme: 'socialnetwork',
  platforms: ['ios', 'android'],
  sdkVersion: '51.0.0',
  newArchEnabled: true,
  plugins: [
    'expo-router',
    ['react-native-bootsplash', { assetsDir: 'assets/bootsplash' }],
  ],
  android: {
    package: 'com.yulia.socialnetwork',
    hermes: false,
  },
  ios: {
    bundleIdentifier: 'com.yulia.socialnetwork',
  },
  ios: {},
  extra: {
    eas: {
      projectId: '47abe246-4398-42cc-8468-0d883e14a1ea',
    },
    requestURL: process.env.REQUEST_URL,
    graphqlURL: process.env.GRAPHQL_URL,
  },
};
