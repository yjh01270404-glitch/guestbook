# React & Firebase 최종 과제 — 한 줄 방명록

Firestore 실시간 방명록 (등록 · 목록 · 삭제 · 수정)

## 구현 완료

- [x] Firestore `guestbook` 컬렉션 연동
- [x] `addDoc` — 글 저장
- [x] `onSnapshot` — 실시간 목록
- [x] UI 스타일링
- [x] (선택) `deleteDoc` 삭제
- [x] (선택) `updateDoc` 수정

## Firebase 설정 (필수)

1. [Firebase Console](https://console.firebase.google.com/) → 프로젝트 생성
2. **Firestore** → 데이터베이스 만들기 → **테스트 모드**
3. 웹 앱 등록 → `firebaseConfig` 복사
4. 프로젝트 루트에 `.env` 생성:

```bash
cp .env.example .env
# .env 에 Firebase 콘솔 값 입력
```

5. Firestore **규칙** (테스트용, 개발 중):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

> 제출·데모 후에는 인증 기반 규칙으로 변경하세요.

## 실행

```bash
npm install
npm start
```

http://localhost:3000

## 제출 저장소

https://github.com/yjh01270404-glitch/guestbook

실행 화면 캡처는 로컬에서 `.env` 설정 후 `npm start`로 확인하세요.
