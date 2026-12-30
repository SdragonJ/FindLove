# DB_SECHEMA

FindLove 데이터베이스 스키마. MySQL DB명: `findlove`

---

## ER

```
accounts (1) ── (1) members (1) ── (N) member_photos
```

---

## accounts

| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | BIGINT PK | 계정 ID |
| login_id | VARCHAR(50) UNIQUE | 로그인 아이디 |
| password | VARCHAR | BCrypt |
| role | VARCHAR | `USER` / `ADMIN` |
| created_at | TIMESTAMP | |

관리자 시드: `admin` (`ADMIN`), 비밀번호는 `ADMIN_PASSWORD` 설정값

---

## members

| 컬럼 | 설명 |
|------|------|
| id | 회원 PK |
| account_id | FK → accounts |
| nickname | 닉네임 (가입 시 loginId로 시작) |
| gender | MALE / FEMALE |
| birth_date | 생년월일 |
| grade | BRONZE / SILVER / GOLD |
| bio | 자기소개 |
| mbti | MBTI |
| created_at | |

---

## member_photos

| 컬럼 | 설명 |
|------|------|
| file_path | `photos/xxx.jpg` (uploads 기준) |
| is_primary | 대표 사진 |
| sort_order | 정렬 |

파일 위치: `backend/uploads/photos/`

---

## MySQL 접속 (DBeaver)

| 항목 | 값 |
|------|-----|
| Host | localhost |
| Port | 3306 |
| Database | findlove |
| Username | findlove |
| Password | 1234 |
