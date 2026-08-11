import { describeApiTarget, getApiBaseUrl } from '../config/env';

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  token?: string | null;
  body?: unknown;
  timeoutMs?: number;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const baseUrl = getApiBaseUrl();
  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  // 실기기에서 Metro host를 못 찾으면 바로 안내 (10.0.2.2로 무한 대기 방지)
  if (
    !process.env.EXPO_PUBLIC_API_URL &&
    (baseUrl.includes('127.0.0.1') || baseUrl.includes('localhost'))
  ) {
    throw new Error(
      `PC 주소를 못 찾았습니다. Expo를 터널이 아닌 LAN으로 실행한 뒤 QR을 다시 스캔하세요. (${describeApiTarget()})`,
    );
  }

  const timeoutMs = options.timeoutMs ?? 10000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
      const message = data?.message ?? `요청 실패 (${response.status})`;
      throw new Error(message);
    }

    return data as T;
  } catch (e) {
    if (e instanceof Error && e.name === 'AbortError') {
      throw new Error(
        `서버에 연결되지 않습니다. 백엔드(8090) 실행·같은 Wi-Fi·방화벽을 확인하세요. (${baseUrl})`,
      );
    }
    if (e instanceof TypeError) {
      throw new Error(
        `네트워크 오류. 백엔드가 켜져 있는지 확인하세요. (${baseUrl})`,
      );
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}
