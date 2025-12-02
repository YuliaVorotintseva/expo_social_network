import { ENV } from '../../config/env';

export const deleteFile = async (
  fileUrl: string,
  fileCategory: 'AVATARS' | 'POSTS',
) => {
  try {
    await fetch(
      `${ENV.REQUEST_URL}/v1/aws/delete-s3-file?fileCategory=${fileCategory}&fileKey=${fileUrl}`,
      {
        method: 'DELETE',
      },
    );
  } catch (error: any) {
    console.error('Error occurred while deleting file:', error.message);
  }
};
