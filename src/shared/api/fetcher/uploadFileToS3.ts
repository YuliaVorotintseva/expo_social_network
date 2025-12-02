import { ImagePickerAsset } from 'expo-image-picker';

import {
  SecureStorageService,
  SecureStorageServiceKeys,
} from '../../services/SecureStorageService';

export const uploadFileToS3 = async (
  file: ImagePickerAsset,
  signedUrl: string,
) => {
  const token = await SecureStorageService.get(SecureStorageServiceKeys.TOKEN);
  const response = await fetch(file.uri);
  const blob = await response.blob();

  try {
    await fetch(signedUrl, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token ? token : ''}`,
      },
      body: blob,
    });
  } catch (error: any) {
    console.error('Failed uploading file to S3: ', error.message);
  }
};
