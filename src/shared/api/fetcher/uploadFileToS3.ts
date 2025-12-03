import { ImagePickerAsset } from 'expo-image-picker';

export const uploadFileToS3 = async (
  file: ImagePickerAsset,
  signedUrl: string,
) => {
  const response = await fetch(file.uri);
  const blob = await response.blob();

  try {
    await fetch(signedUrl, {
      method: 'PUT',
      body: blob,
    });
  } catch (error: any) {
    console.error('Failed uploading file to S3: ', error.message);
  }
};
