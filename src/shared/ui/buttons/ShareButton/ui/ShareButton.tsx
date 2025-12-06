import { FC } from 'react';
import { Link } from 'expo-router';

import { ShareIcon } from '~/shared/icons/ShareIcon';

export const ShareButton: FC<{ id: string }> = ({ id }) => (
  <Link href={`share/${id}`}>
    <ShareIcon />
  </Link>
);
