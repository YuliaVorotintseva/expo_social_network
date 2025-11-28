import { useLocalSearchParams } from 'expo-router';

import OpenPostPage from '~/pages/posts/open-post';

const Page = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <OpenPostPage postId={id} />;
};

export default Page;
