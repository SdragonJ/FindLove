import Constants from 'expo-constants';
import { NativeModules, Platform } from 'react-native';

/** 백엔드 Spring Boot 포트 (같은 Wi-Fi LAN 모드일 때 사용) */
const API_PORT = 8090;

/**
 * 다른 Wi-Fi / 모바일 데이터로 폰을 쓸 때:
 * 1) 백엔드 터널 URL을 mobile/.env 에 넣으세요.
 *    EXPO_PUBLIC_API_URL=https://xxxx.trycloudflare.com
 * 2) Expo는 npx expo start --tunnel
 * 3) 터널을 끄면 이 값도 지우거나 주석 처리
 *
 * 같은 Wi-Fi만 쓰면 .env 비워 두면 LAN IP 자동 사용.
 */
function getForcedApiUrl(): string | null {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/$/, '');
  }
  return null;
}

function pickHost(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const withoutScheme = raw.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '');
  const hostPort = withoutScheme.split('/')[0] ?? '';
  const host = hostPort.split(':')[0]?.trim();
  if (!host) return null;
  if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0') return null;
  // Expo/ngrok 터널 호스트는 API 서버가 아님
  if (
    host.includes('exp.direct') ||
    host.includes('expo.dev') ||
    host.includes('ngrok') ||
    host.includes('trycloudflare.com')
  ) {
    return null;
  }
  return host;
}

function resolveDevHost(): string | null {
  const c = Constants as unknown as {
    expoConfig?: { hostUri?: string };
    linkingUri?: string;
    experienceUrl?: string;
    manifest?: { debuggerHost?: string; hostUri?: string };
    manifest2?: { extra?: { expoGo?: { debuggerHost?: string } } };
  };

  const fromConstants = [
    c.expoConfig?.hostUri,
    c.manifest2?.extra?.expoGo?.debuggerHost,
    c.manifest?.debuggerHost,
    c.manifest?.hostUri,
    c.linkingUri,
    c.experienceUrl,
  ];

  for (const candidate of fromConstants) {
    const host = pickHost(candidate);
    if (host) return host;
  }

  const scriptURL: string | undefined = NativeModules?.SourceCode?.scriptURL;
  return pickHost(scriptURL);
}

function isProbablyEmulator(): boolean {
  if (Constants.isDevice === true) return false;
  if (Constants.isDevice === false) return true;
  return false;
}

function isExpoTunnelMode(): boolean {
  const hostUri = Constants.expoConfig?.hostUri ?? '';
  return hostUri.includes('exp.direct') || hostUri.includes('expo.dev');
}

/**
 * API Base URL 우선순위
 * 1) EXPO_PUBLIC_API_URL (터널/클라우드 — 다른 네트워크용)
 * 2) 같은 Wi-Fi LAN IP 자동
 * 3) 에뮬레이터 폴백
 */
export function getApiBaseUrl(): string {
  const forced = getForcedApiUrl();
  if (forced) {
    return forced;
  }

  const host = resolveDevHost();
  if (host) {
    return `http://${host}:${API_PORT}`;
  }

  if (Platform.OS === 'android' && isProbablyEmulator()) {
    return `http://10.0.2.2:${API_PORT}`;
  }

  return `http://127.0.0.1:${API_PORT}`;
}

export function describeApiTarget(): string {
  const forced = getForcedApiUrl();
  if (forced) {
    return `${forced} (터널/고정)`;
  }
  if (isExpoTunnelMode()) {
    return '터널 모드: mobile/.env 에 EXPO_PUBLIC_API_URL 필요';
  }
  const host = resolveDevHost();
  const url = getApiBaseUrl();
  if (host) return `${url} (같은 Wi-Fi)`;
  if (isProbablyEmulator()) return `${url} (emulator)`;
  return `${url} (host 미감지)`;
}

export const API_BASE_URL = getApiBaseUrl();
