import { SCREEN_NAMES } from './screenNames';

export type AppStackParamList = {
  MainTabs: undefined;
  [SCREEN_NAMES.PROFILE]: undefined;
};

export type TabParamList = {
  [SCREEN_NAMES.MAIN]: undefined;
  [SCREEN_NAMES.FAVORITES]: undefined;
  [SCREEN_NAMES.MY_POSTS]: undefined;
};

export type AuthStackParamList = {
  [SCREEN_NAMES.LOG_IN]: undefined;
  [SCREEN_NAMES.LOG_UP]: undefined;
  [SCREEN_NAMES.SUCCESS]: undefined;
};
