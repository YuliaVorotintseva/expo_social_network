import axios from 'axios';
import { ImagePickerAsset } from 'expo-image-picker';

import { ENV } from '../../config/env';
import { getHeaders } from './getHeaders';

const getSignedUrl = async (
  fileName: string,
  fileCategory: 'AVATARS' | 'POSTS',
) => {
  try {
    const response = await axios.get(
      `${ENV.REQUEST_URL}/v1/aws/signed-url?fileName=${fileName}&fileCategory=${fileCategory}`,
      {
        headers: await getHeaders(),
      },
    );
    return response.data;
  } catch (error: any) {
    console.error('Error getting signed URL: ', error.message);
  }
};

const uploadFileToS3 = async (
  signedUrl: string,
  file: ImagePickerAsset,
  type: string,
) => {
  const formData = new FormData();
  formData.append('file', {
    uri: file.uri,
    name: file.fileName,
    type: file.type,
  } as any);
  formData.append('type', type);

  try {
    await axios.put(signedUrl, formData, {
      headers: await getHeaders(),
    });
  } catch (error: any) {
    console.error('Failed uploading file to S3: ', error.message);
  }
};

export const getClearUrl = async (
  category: 'AVATARS' | 'POSTS',
  file: ImagePickerAsset,
) => {
  const fileExtention = file.fileName!.split('.').pop();
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 15);
  const fileName = `${category}/${timestamp}_${randomStr}.${fileExtention}`;

  try {
    const signedUrl = await getSignedUrl(fileName, category);

    if (!signedUrl) {
      throw new Error('Failed to get signed url');
    }

    await uploadFileToS3(signedUrl, file, category);
    return signedUrl.split('?')[0];
  } catch (error: any) {
    console.error(
      'Error occurred while downloading the file to S3: ',
      error.message,
    );
  }
};
