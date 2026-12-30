# API

Base URL: `http://localhost:8090`  
인증: `Authorization: Bearer <token>`  
기본 DB: MySQL `findlove` (계정 `findlove` / `1234`)

---

## Auth

### `POST /api/auth/signup`

**Body**

```json
{
  "loginId": "user01",
  "password": "pass1234",
  "gender": "FEMALE",
  "bio": "안녕하세요",
  "photoPath": "photos/xxxx.jpg"
}
```

### `POST /api/auth/login`

```json
{ "loginId": "jun", "password": "demo1234" }
```

관리자: `admin` / 비밀번호는 `ADMIN_PASSWORD` 설정값

**Response**

```json
{
  "token": "eyJ...",
  "userId": 1,
  "loginId": "jun",
  "nickname": "준혁",
  "gender": "MALE",
  "grade": "GOLD",
  "photoUrl": "http://host:8090/uploads/photos/jun.jpg",
  "bio": "...",
  "role": "USER"
}
```

`role`: `USER` | `ADMIN`

---

## Upload

### `POST /api/uploads/photo` (multipart, 인증 없음)

- form field: `file`
- Response: `{ "filePath": "photos/xxx.jpg", "photoUrl": "http://..." }`

---

## Recommendations

### `GET /api/recommendations?limit=1`

같은 등급·이성·일반회원(USER) 랜덤 추천. JWT 필요.

---

## Admin (ROLE_ADMIN)

### `GET /api/admin/members`

회원 목록 (관리자 제외)

### `PUT /api/admin/members/{memberId}`

```json
{
  "nickname": "새닉네임",
  "gender": "FEMALE",
  "grade": "GOLD",
  "bio": "소개",
  "mbti": "ENFP",
  "photoPath": "photos/xxx.jpg"
}
```

---

## Static

`GET /uploads/photos/{filename}`
