# API

Base URL: `http://localhost:8090`  
인증: `Authorization: Bearer <token>` (로그인/회원가입·정적 업로드 제외)

관련: [DB_SECHEMA.md](./DB_SECHEMA.md) · [BUSINESS_FLOW.md](./BUSINESS_FLOW.md) · [실행.txt](./실행.txt)

---

## Auth

### `POST /api/auth/signup`

회원 가입 후 JWT 반환. `accounts` + `members` (+ 선택 `member_photos`) 생성.

**Body**

```json
{
  "email": "user@example.com",
  "password": "secret12",
  "nickname": "하늘",
  "gender": "FEMALE",
  "birthDate": "1999-04-12",
  "grade": "GOLD",
  "photoPath": "photos/my.jpg",
  "bio": "소개 한 줄"
}
```

- `gender`: `MALE` | `FEMALE`
- `grade`: `BRONZE` | `SILVER` | `GOLD` (생략 시 `BRONZE`)
- `photoPath`: `uploads` 기준 상대경로(`photos/xxx.jpg`) 또는 `http(s)://...`

**Response `201`**

```json
{
  "token": "eyJ...",
  "userId": 1,
  "email": "user@example.com",
  "nickname": "하늘",
  "gender": "FEMALE",
  "grade": "GOLD",
  "photoUrl": "http://host:8090/uploads/photos/my.jpg"
}
```

- `userId` = **account id** (JWT subject)

### `POST /api/auth/login`

**Body**

```json
{
  "email": "jun@findlove.app",
  "password": "demo1234"
}
```

**Response `200`**: signup과 동일 형태

---

## Recommendations

### `GET /api/recommendations?limit=1`

로그인 회원과 **같은 등급·이성** 중 랜덤 `limit`명.

**Headers**

```
Authorization: Bearer <token>
```

**Response `200`**

```json
[
  {
    "id": 2,
    "nickname": "하린",
    "age": 28,
    "grade": "GOLD",
    "photoUrl": "http://host:8090/uploads/photos/harin.jpg",
    "bio": "주말에 카페 투어 좋아해요",
    "mbti": "ENFP"
  }
]
```

- `id` = **member id**

**Response `404`**: 소개 가능한 상대 없음

---

## Static (사진)

### `GET /uploads/photos/{filename}`

인증 없이 파일 조회. DB `file_path` = `photos/{filename}` 와 대응.

---

## 예정 API (미구현)

| Method | Path | 설명 |
|--------|------|------|
| GET | `/api/me` | 내 프로필 |
| PATCH | `/api/me` | 프로필·MBTI 수정 |
| POST | `/api/likes` | 좋아요 |
| GET | `/api/matches` | 매칭 목록 |
| POST | `/api/uploads/photo` | 사진 업로드 |

---

## 에러 공통 형식

```json
{
  "status": 400,
  "message": "설명",
  "timestamp": "2026-07-30T00:00:00Z"
}
```
