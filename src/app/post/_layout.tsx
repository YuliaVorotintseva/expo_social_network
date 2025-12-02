import { Stack } from 'expo-router';

import { SCREEN_NAMES } from '~/shared/config/screenNames';

export default function PostLayout() {
  return (
    <Stack>
      <Stack.Screen
        name={SCREEN_NAMES.DYNAMIC_ID}
        options={{ headerShown: false }}
      />
    </Stack>
  );
}
