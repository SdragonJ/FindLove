# STRUCTURE

아키텍처·폴더 구조.  
DB 컬럼 상세는 [DB_SECHEMA.md](./DB_SECHEMA.md), 업무 흐름은 [BUSINESS_FLOW.md](./BUSINESS_FLOW.md).  
실행 방법: [실행.txt](./실행.txt)

---

## 전체 아키텍처

```
[ Expo App (Android / iOS) ]
            |
         HTTP (LAN / 이후 HTTPS)
            |
[ Spring Boot API :8090 ]
            |
     ┌──────┴──────┐
     │             │
 [ H2/MySQL ]  [ uploads/photos ]
   메타데이터      실제 이미지 파일
```

### 왜 Expo + Spring Boot인가

- 요청: React + Spring Boot + MySQL  
- Android·iOS 한 코드베이스 → Expo (React Native)  
- Android Studio는 Expo Android 빌드·APK 설치 시 사용  

---

## 폴더 구조

```
FindLove/
├── README.md
├── STRUCTURE.md
├── DB_SECHEMA.md
├── BUSINESS_FLOW.md
├── PROJECT_GOALS.md
├── API.md
├── DEV_LOG.md
├── 실행.txt
├── .gitignore
│
├── backend/                              # Spring Boot
│   ├── build.gradle
│   ├── uploads/photos/                   # 회원 사진 파일
│   └── src/main/java/com/findlove/
│       ├── FindLoveApplication.java
│       ├── auth/                         # 가입·로그인·JWT
│       ├── config/                       # Security, Web, 시드
│       ├── domain/account/               # accounts
│       ├── domain/member/                # members, member_photos
│       ├── recommend/                    # 랜덤 추천
│       └── common/                       # 예외 처리
│
└── mobile/                               # Expo SDK 54
    ├── App.tsx
    ├── app.json
    ├── eas.json
    └── src/
        ├── api/
        ├── components/
        ├── config/env.ts                 # API_BASE_URL
        ├── context/
        ├── navigation/
        ├── screens/                      # Login, Signup, Home
        ├── theme/
        └── types/
```

---

## 도메인 요약

| 모듈 | 역할 |
|------|------|
| account | 로그인 계정 |
| member | 프로필·등급·MBTI |
| member_photos | 사진 경로 |
| recommend | 같은 등급·이성 랜덤 |

등급: `BRONZE` / `SILVER` / `GOLD`  
MVP 매칭 규칙: **동일 등급 + 이성**

---

## 화면

1. **Login** — 브랜드 + 로그인  
2. **Signup** — 가입  
3. **Home** — 프로필 카드 + 다음 소개  

작업 이력은 [DEV_LOG.md](./DEV_LOG.md)에 `나` / `AI` / `나+AI`로 남깁니다.
