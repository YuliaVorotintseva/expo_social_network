import { ImagePickerAsset } from 'expo-image-picker';

import { ENV } from '../../config/env';
import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../../services/SecureStorageService';

export const getSignedUrl = async (
  file: ImagePickerAsset,
  fileCategory: 'AVATARS' | 'POSTS',
) => {
  const token = await SecureStorageService.get(SecureStorageServiceKeys.TOKEN);
  const fileExtention = file.fileName!.split('.').pop();
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 15);
  const fileName = `${fileCategory}/${timestamp}_${randomStr}.${fileExtention}`;

  try {
    const response = await fetch(
      `${ENV.REQUEST_URL}/v1/aws/signed-url?fileName=${fileName}&fileCategory=${fileCategory}`,
      {
        headers: {
          Authorization: `Bearer ${token ? token : ''}`,
        },
      },
    );

    const signedUrl = await response.text();
    return signedUrl;
  } catch (error: any) {
    console.error('Error getting signed URL: ', error.message);
  }
};
