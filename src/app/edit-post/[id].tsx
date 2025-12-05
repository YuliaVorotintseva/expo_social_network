import { useLocalSearchParams } from 'expo-router';
import EditPost from '~/features/posts/edit-post';

const Page = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <EditPost postId={id} />;
};

export default Page;
