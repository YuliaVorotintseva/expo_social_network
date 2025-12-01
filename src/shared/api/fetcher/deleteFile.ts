import { ENV } from '../../config/env';
import { getHeaders } from './getHeaders';

export const deleteFile = async (
  fileCategory: 'AVATARS' | 'POSTS',
  fileUrl: string,
) => {
  try {
    await fetch(
      `${ENV.REQUEST_URL}/v1/aws/delete-s3-file?fileCategory=${fileCategory}&fileKey=${fileUrl}`,
      {
        method: 'DELETE',
        headers: await getHeaders(),
      },
    );
  } catch (error: any) {
    console.error('Error occurred while deleting file:', error.message);
  }
};
