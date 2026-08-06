# BUSINESS_FLOW

FindLove 업무(사용자·시스템) 흐름.

---

## 1. 현재 MVP 흐름

```
[앱 실행]
    │
    ├─ 비로그인 → Login / Signup
    │                 │
    │                 ▼
    │         accounts + members (+ member_photos)
    │                 │
    │                 ▼
    │              JWT 발급
    │
    └─ 로그인됨 → Home
                      │
                      ▼
              GET /api/recommendations
                      │
                      ▼
         같은 등급 · 이성 · 랜덤 1명 카드 표시
                      │
                      ▼
              「다음 소개」 → 다시 랜덤
```

### 회원가입

1. 이메일·비밀번호·닉네임·성별·생년월일·등급 입력  
2. `accounts` 생성 → `members` 생성 → (선택) `member_photos`  
3. JWT 반환 → 홈 진입  

### 로그인

1. 이메일·비밀번호 검증 (`accounts`)  
2. `members` 조회  
3. JWT 반환 → 홈 진입  

### 랜덤 소개

1. JWT로 내 `account` → `member` 확인  
2. `grade` 동일 + `gender` 반대인 후보 조회  
3. 셔플 후 N명 반환 (기본 1)  
4. 대표 사진 경로를 `/uploads/...` URL로 변환해 카드에 표시  

---

## 2. 화면 ↔ API 매핑

| 화면 | 동작 | API |
|------|------|-----|
| Login | 로그인 | `POST /api/auth/login` |
| Signup | 가입 | `POST /api/auth/signup` |
| Home | 소개 불러오기 / 다음 | `GET /api/recommendations` |
| (공통) | 프로필 사진 표시 | `GET /uploads/photos/{file}` |

---

## 3. 개발 시 실행 흐름 (로컬)

```
노트북 bootRun (:8090)     ← API + DB + 사진 파일
노트북 expo start          ← JS 번들 (Metro)
폰 Expo Go + QR            ← 화면 실행
폰 ──Wi-Fi──► :8090        ← 로그인·추천·이미지
```

- 앱 코드 수정 → Expo Fast Refresh (APK 재빌드 불필요)  
- DB/시드/API 수정 → Spring `bootRun` 재시작  

---

## 4. 향후 업무 흐름 (목표)

```
소개 카드
   │
   ├─ 좋아요 ──┐
   └─ 패스     │
               ▼
        상대도 좋아요? ──Yes──► 매칭
               │                    │
              No                    ▼
           다음 소개              채팅 가능
```

필터 확장:

1. 등급 매칭 (현재)  
2. MBTI / 성격 호환 (예정)  
3. 거리·나이 등 (더 나중)  

상세 목표는 [PROJECT_GOALS.md](./PROJECT_GOALS.md) 참고.  
로컬 실행은 [실행.txt](./실행.txt) 참고.
