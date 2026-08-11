import { Platform } from 'react-native';
import * as ImageManipulator from 'expo-image-manipulator';
import { getApiBaseUrl } from '../config/env';

export type UploadPhotoResult = {
  filePath: string;
  photoUrl: string;
};

/**
 * 업로드 전 리사이즈·압축 → 전송량/서버 처리 시간 단축
 */
async function compressForUpload(uri: string): Promise<string> {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 720 } }],
    {
      compress: 0.72,
      format: ImageManipulator.SaveFormat.JPEG,
    },
  );
  return result.uri;
}

/**
 * 사진 업로드.
 * - 네이티브: FormData에 { uri, name, type } 객체
 * - 웹: Blob/File 로 변환해야 Spring @RequestPart("file") 이 인식함
 */
export async function uploadPhoto(uri: string, fileName = 'photo.jpg'): Promise<UploadPhotoResult> {
  const preparedUri = await compressForUpload(uri);
  const form = new FormData();
  const safeName = fileName.replace(/\.\w+$/, '') + '.jpg';

  if (Platform.OS === 'web') {
    const blob = await uriToBlob(preparedUri);
    form.append('file', new File([blob], safeName, { type: 'image/jpeg' }));
  } else {
    form.append('file', {
      uri: preparedUri,
      name: safeName,
      type: 'image/jpeg',
    } as unknown as Blob);
  }

  const response = await fetch(`${getApiBaseUrl()}/api/uploads/photo`, {
    method: 'POST',
    body: form,
    headers: {
      Accept: 'application/json',
    },
  });

  const text = await response.text();
  let data: { message?: string; filePath?: string; photoUrl?: string } | null = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!response.ok) {
    throw new Error(data?.message ?? `업로드 실패 (${response.status})`);
  }
  return data as UploadPhotoResult;
}

async function uriToBlob(uri: string): Promise<Blob> {
  const res = await fetch(uri);
  if (!res.ok) {
    throw new Error('선택한 사진을 읽지 못했습니다.');
  }
  return res.blob();
}
