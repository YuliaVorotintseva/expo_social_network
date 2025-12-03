import { FC } from 'react';
import Svg, { Path, G, Defs, Rect, ClipPath } from 'react-native-svg';

import { useGetColor } from '../utils/useGetColor';

export const LikeIcon: FC<{ isLiked: boolean }> = ({ isLiked }) => {
  const { tertiary, active } = useGetColor();

  return (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <G clipPath="url(#clip0_81_3696)">
        <Path
          d="M18.0999 6.72732C18.0999 4.55835 16.2111 2.80005 13.8812 2.80005C12.1391 2.80005 10.6437 3.78298 9.9999 5.18558C9.35615 3.78298 7.86071 2.80005 6.11865 2.80005C3.7887 2.80005 1.8999 4.55835 1.8999 6.72732C1.8999 13.0289 9.9999 17.2 9.9999 17.2C9.9999 17.2 18.0999 13.0289 18.0999 6.72732Z"
          fill={!isLiked ? tertiary : active}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_81_3696">
          <Rect
            width="18"
            height="18"
            fill="white"
            transform="translate(1 1)"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
};
