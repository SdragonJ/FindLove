# FindLove

소개팅 앱 — 회원가입/로그인 후 **등급(Grade)** 기준으로 상대를 랜덤 소개합니다.  
이후 MBTI·성격 매칭·좋아요·채팅으로 확장할 예정입니다.

**실행만 빠르게:** [실행.txt](./실행.txt)

## 스택

| 영역 | 기술 |
|------|------|
| 모바일 | React Native (Expo SDK 54) — Android / iOS |
| 백엔드 | Java 17 + Spring Boot |
| DB | MySQL (로컬은 H2 `local` 프로파일) |
| 인증 | JWT |
| 사진 | `backend/uploads/photos` + DB 경로 |

## 문서

| 파일 | 용도 |
|------|------|
| [DEV_LOG.md](./DEV_LOG.md) | 오늘 무엇을 했는지 (날짜별 변경 이력) |
| [README.md](./README.md) | 설명·실행·현재 상태 (본 문서) |
| [STRUCTURE.md](./STRUCTURE.md) | 아키텍처·폴더 구조 |
| [DB_SECHEMA.md](./DB_SECHEMA.md) | DB 스키마 구성 |
| [BUSINESS_FLOW.md](./BUSINESS_FLOW.md) | 업무 흐름 파악 |
| [PROJECT_GOALS.md](./PROJECT_GOALS.md) | 프로젝트 목표 설정 |
| [API.md](./API.md) | 사용 중인 API |
| [실행.txt](./실행.txt) | 실행 방법 |

## 폴더

```
FindLove/
├── backend/     Spring Boot API + uploads/photos
├── mobile/      Expo 앱
├── 실행.txt
└── *.md         문서
```

## 현재 상태 (요약)

- [x] 회원가입 / 로그인 (JWT)
- [x] `accounts` / `members` / `member_photos` 분리
- [x] 등급·이성 랜덤 추천 + 홈 카드 UI
- [x] 로컬 사진 폴더 서빙 (`/uploads/**`)
- [x] 사진 업로드 API (`POST /api/uploads/photo`)
- [ ] 좋아요 / 매칭 / 채팅
- [ ] MBTI·성격 필터
- [ ] 스토어·클라우드 배포

## 실행 요약

자세한 단계는 **[실행.txt](./실행.txt)** 참고.

```bash
# 터미널 1 — 백엔드
cd backend
.\gradlew.bat bootRun

# 터미널 2 — 모바일
cd mobile
npm start
```

- API: `http://localhost:8090`
- 데모: 아이디 `jun` / 비밀번호 `demo1234`
- 폰: Expo Go QR 스캔 (같은 Wi-Fi, `env.ts`에 PC IP)

## 관련

- DB → [DB_SECHEMA.md](./DB_SECHEMA.md)  
- 목표 → [PROJECT_GOALS.md](./PROJECT_GOALS.md)  
- 흐름 → [BUSINESS_FLOW.md](./BUSINESS_FLOW.md)  
- API → [API.md](./API.md)  
- 이력 → [DEV_LOG.md](./DEV_LOG.md)  
