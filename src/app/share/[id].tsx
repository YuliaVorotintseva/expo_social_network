import { useLocalSearchParams } from 'expo-router';

import ShareModal from '~/widgets/share/PostShareModal';

const Page = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <ShareModal postId={id} />;
};

export default Page;
