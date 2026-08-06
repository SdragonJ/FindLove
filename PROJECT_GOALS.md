# PROJECT_GOALS

FindLove 프로젝트 목표와 단계별 범위.

---

## 비전

등급(그리고 이후 MBTI·성격)을 반영한 **소개팅(랜덤 소개) 앱**.  
Android · iOS 모두 배포 가능하도록 React Native(Expo) + Spring Boot + MySQL.

---

## 제품 목표

| 우선순위 | 목표 | 상태 |
|----------|------|------|
| P0 | 회원가입 / 로그인 | 완료 |
| P0 | 등급 기반 이성 랜덤 소개 + 프로필 카드 UI | 완료 |
| P0 | 회원·사진 경로 DB 분리, 로컬 사진 폴더 관리 | 완료 |
| P1 | 사진 업로드 (앱 → 서버 폴더 → DB 경로) | 미착수 |
| P1 | 좋아요 / 패스 | 미착수 |
| P1 | 서로 좋아요 시 매칭 | 미착수 |
| P2 | MBTI·성격 일치 필터로 랜덤 풀 제한 | 미착수 |
| P2 | 채팅 | 미착수 |
| P3 | 스토어 배포 (Play / App Store), 클라우드 서버 | 미착수 |

---

## 기술 목표

- **모바일**: Expo SDK 54 (현재 Expo Go와 맞춤), 추후 EAS APK/AAB  
- **백엔드**: Spring Boot REST + JWT  
- **DB**: 개발 H2 → 운영 MySQL  
- **이미지**: DB에 바이너리 대신 **파일 경로** 저장 (`uploads/photos`)  
- **문서**: README / STRUCTURE / DB_SECHEMA / BUSINESS_FLOW / PROJECT_GOALS / API / DEV_LOG / 실행.txt 로 추적  

---

## 비목표 (당분간 하지 않음)

- 순수 Android(Kotlin) 단독 앱으로의 전환  
- DB에 이미지 BLOB 직접 저장  
- 고도화 결제·광고 시스템 (초기 범위 밖)  

---

## 성공 기준 (MVP)

1. 폰(Expo Go)에서 가입·로그인 가능  
2. 같은 등급 이성 프로필이 사진과 함께 랜덤 표시  
3. 「다음 소개」로 다른 후보를 볼 수 있음  
4. 문서만 보고 로컬 실행·구조 파악 가능  

---

## 문서 맵

| 파일 | 내용 |
|------|------|
| [DEV_LOG.md](./DEV_LOG.md) | 날짜별 변경 이력 |
| [README.md](./README.md) | 설명·실행·현재 상태 |
| [STRUCTURE.md](./STRUCTURE.md) | 아키텍처·폴더 |
| [DB_SECHEMA.md](./DB_SECHEMA.md) | DB 스키마 |
| [BUSINESS_FLOW.md](./BUSINESS_FLOW.md) | 업무 흐름 |
| [PROJECT_GOALS.md](./PROJECT_GOALS.md) | 목표 (본 문서) |
| [API.md](./API.md) | API 명세 |
| [실행.txt](./실행.txt) | 실행 방법 |
