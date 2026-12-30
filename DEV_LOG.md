# DEV_LOG

날짜별 변경 이력. `작성` 칸: `나` / `AI` / `나+AI`

문서 체계: DEV_LOG · README · STRUCTURE · DB_SECHEMA · BUSINESS_FLOW · PROJECT_GOALS · API · 실행.txt

---

## 2026-08-11 (다른 네트워크)

**작성:** AI  
**요약:** 모바일 데이터/다른 Wi-Fi 접속용 API 터널 지원

### 한 일

- `EXPO_PUBLIC_API_URL` 로 터널 URL 지정 가능
- `scripts/start-api-tunnel.ps1` (Cloudflare Quick Tunnel)
- `mobile/.env.example`, 실행.txt에 같은 Wi-Fi / 터널 두 가지 안내

### 사용 요약

- 같은 Wi-Fi: Expo `--lan` (기존)
- 다른 네트워크: API tunnel + Expo `--tunnel` + `.env`에 URL

---

## 2026-08-11

**작성:** 나+AI  
**요약:** 아이디 로그인·회원가입(사진)·관리자 회원관리 + MySQL findlove

### 한 일

- 로그인: 이메일 → **아이디/비밀번호**
- 회원가입: 아이디, 비밀번호, 성별, 자기소개, 사진 업로드
- 관리자 `admin` 계정 → 회원 목록·수정
- `POST /api/uploads/photo`, Admin API
- 기본 프로파일 `mysql` (findlove / findlove / 1234)

### 테스트

- 일반: `jun` / `demo1234`
- 관리자: `admin` / 비밀번호는 `ADMIN_PASSWORD` 설정값
- 백엔드 재시작 후 Expo Reload

---

## 2026-08-06 (API IP 자동)

**작성:** AI  
**요약:** Expo Metro host 기반 API Base URL 자동 인식

### 한 일

- `getApiBaseUrl()`: Expo Go가 연결된 PC LAN IP + `:8090` 자동
- 요청마다 host 재해석, 연결 실패 시 타임아웃 메시지
- `env.ts` 수동 IP 수정 불필요 (개발 시)

### 보안 메모

- 개발용: 이미 QR로 붙은 같은 PC 주소만 재사용 (새 공개 노출 없음)
- 배포(APK/스토어) 시에는 `EXPO_PUBLIC_API_URL` 로 HTTPS 서버 고정 권장

---

## 2026-08-06 (GitHub)

**작성:** AI  
**요약:** GitHub 저장소 연결 및 푸시

### 한 일

- 로컬 `git init` + 초기 커밋
- [SdragonJ/FindLove](https://github.com/SdragonJ/FindLove) public 저장소 생성·푸시
- `mobile` 중첩 `.git` 제거 후 앱 소스 정상 포함

### 다음에 할 일

- [ ] 추가 테이블 설계 (좋아요, 매칭 등)
- [ ] 사진 업로드 API
- [ ] Expo Go 실기기 확인

---

## 2026-08-06 (문서 정리 2)

**작성:** AI  
**요약:** 요청 문서 목록에 맞춰 누락분 추가·이름 통일

### 한 일

- `DB_SECHEMA.md` 로 스키마 문서명 통일 (`DB_SCHEMA.md` 정리)
- `실행.txt` 신규 (백엔드·Expo·APK 실행 순서)
- README / STRUCTURE / PROJECT_GOALS / API / DEV_LOG 링크 갱신

### 다음에 할 일

- [ ] 추가 테이블 설계 (좋아요, 매칭 등)
- [ ] 사진 업로드 API
- [ ] Expo Go 실기기 확인

---

## 2026-08-06

**작성:** AI  
**요약:** 프로젝트 문서 체계 정리

### 한 일

- DB / 업무흐름 / 목표 문서 신규
- README / STRUCTURE / API 문서 맵·내용 정합

### 다음에 할 일

- [ ] 추가 테이블 설계 (좋아요, 매칭 등)
- [ ] 사진 업로드 API
- [ ] Expo Go 실기기 확인

---

## 2026-07-31 (DB 분리)

**작성:** 나+AI  
**요약:** 로그인/회원/사진경로 테이블 분리 + uploads 폴더

### 한 일

- `accounts` / `members` / `member_photos` 구성
- 사진 파일: `backend/uploads/photos/`, DB에는 `photos/xxx.jpg` 경로
- 정적 서빙: `/uploads/**`
- 데모 시드가 사진을 폴더에 받고 경로를 DB에 저장
- 기존 단일 `users` 테이블 제거

### 다음에 할 일 (대화로 이어감)

- [ ] 추가 테이블 설계 (좋아요, 매칭 등)
- [ ] 사진 업로드 API
- [ ] Expo Go 실기기 확인

---

## 2026-07-31

**작성:** AI  
**요약:** 포트 충돌 해결 + Expo SDK 54로 다운그레이드 (폰 Expo Go 맞춤)

### 한 일

- 원인: `8080`을 Oracle `TNSLSNR`이 점유 → FindLove를 **8090**으로 변경
- `application.yml`: `server.port=8090`, `address=0.0.0.0` (폰에서 LAN 접속)
- `env.ts` → `http://192.168.219.51:8090`
- 기본 Security 유저 경고 제거, CORS/open-in-view 정리
- README / API / STRUCTURE 포트 반영
- 모바일 Expo **57 → 54.0.8** (폰 Expo Go client 54 / supported SDK 54)

### 다음에 할 일

- [ ] Expo Go로 실기기 로그인·추천 확인
- [ ] MySQL 연동 확인
- [ ] 좋아요 / 관심 표시

---

## 2026-07-30

**작성:** AI  
**요약:** 프로젝트 초기 골격 잡기

### 한 일

- 전체 방향 정리: Expo(React Native) + Spring Boot + MySQL, 등급 기반 랜덤 소개
- 문서 초안: `README.md`, `STRUCTURE.md`, `API.md`, `DEV_LOG.md`
- 백엔드·모바일 MVP (가입/로그인/등급 랜덤 추천/홈 UI)

### 다음에 할 일

- [x] 실제 폰에서 API_BASE_URL(LAN IP) 맞춰 연동 테스트 (설정 완료)
- [ ] MySQL 연동 확인
- [ ] 좋아요 / 관심 표시
- [ ] MBTI 필터 설계
- [ ] 사진 업로드

---
