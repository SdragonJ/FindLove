# DB_SECHEMA

FindLove 데이터베이스 스키마 구성.  
코드: `backend/src/main/java/com/findlove/domain/`

---

## ER 개요

```
accounts (1) ── (1) members (1) ── (N) member_photos
```

| 테이블 | 역할 |
|--------|------|
| `accounts` | 로그인 계정 (이메일·비밀번호) |
| `members` | 회원 프로필 (닉네임·성별·등급 등) |
| `member_photos` | 사진 파일 **상대 경로** (실제 파일은 디스크) |

실제 이미지 파일: `backend/uploads/photos/`  
DB 경로 예: `photos/harin.jpg`  
공개 URL: `http://{host}:8090/uploads/photos/harin.jpg`

---

## accounts

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | BIGINT | PK, AI | 계정 ID (JWT subject) |
| email | VARCHAR(100) | NOT NULL, UNIQUE | 로그인 이메일 |
| password | VARCHAR(255) | NOT NULL | BCrypt 해시 |
| created_at | TIMESTAMP | NOT NULL | 가입 시각 |

---

## members

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | BIGINT | PK, AI | 회원 ID |
| account_id | BIGINT | NOT NULL, UNIQUE, FK → accounts.id | 계정 1:1 |
| nickname | VARCHAR(40) | NOT NULL | 닉네임 |
| gender | VARCHAR(10) | NOT NULL | `MALE` / `FEMALE` |
| birth_date | DATE | NOT NULL | 생년월일 (나이 계산용) |
| grade | VARCHAR(20) | NOT NULL | `BRONZE` / `SILVER` / `GOLD` |
| bio | VARCHAR(300) | NULL | 한 줄 소개 |
| mbti | VARCHAR(4) | NULL | MBTI (필터 예정) |
| created_at | TIMESTAMP | NOT NULL | 생성 시각 |

---

## member_photos

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | BIGINT | PK, AI | 사진 ID |
| member_id | BIGINT | NOT NULL, FK → members.id | 회원 |
| file_path | VARCHAR(500) | NOT NULL | `uploads` 기준 상대경로 또는 http(s) URL |
| sort_order | INT | NOT NULL | 정렬 (기본 0) |
| is_primary | BOOLEAN | NOT NULL | 대표 사진 여부 |
| created_at | TIMESTAMP | NOT NULL | 등록 시각 |

---

## 관계 규칙

- 계정 1개 ↔ 회원 프로필 1개  
- 회원 1명 ↔ 사진 N장 (현재 시드는 대표 1장)  
- 추천: **같은 grade + 이성(gender)** + 본인 제외  

---

## 예정 테이블 (미구현)

| 테이블 | 용도 |
|--------|------|
| `likes` | 좋아요 / 패스 |
| `matches` | 서로 좋아요 시 매칭 |
| `chat_rooms` / `messages` | 채팅 |
| `blocks` / `reports` | 차단·신고 |

---

## 프로파일

| profile | DB |
|---------|-----|
| `local` (기본) | H2 인메모리 — 서버 재시작 시 초기·시드 재생성 |
| `mysql` | MySQL `findlove` DB |
