import { FC } from 'react';
import Svg, { Path, G, Defs, Rect, ClipPath } from 'react-native-svg';

import { useGetColor } from '../utils/useGetColor';

export const FavoritesIcon: FC<{ isActive: boolean }> = ({ isActive }) => {
  const { tertiary, active } = useGetColor();

  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <G clipPath="url(#clip0_81_3725)">
        <Path
          d="M17.5933 3.32241C18.6939 3.45014 19.5 4.399 19.5 5.50699V21L12 17.25L4.5 21V5.50699C4.5 4.399 5.30608 3.45014 6.40668 3.32241C8.24156 3.10947 10.108 3 12 3C13.892 3 15.7584 3.10947 17.5933 3.32241Z"
          fill={isActive ? active : tertiary}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_81_3725">
          <Rect width="24" height="24" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};
