# Project Overview

바이브 코딩만으로 라이드나우 어드민 기능 구현.

---

# Tech Stack

| 라이브러리 | 역할 |
|-----------|------|
| React + TypeScript (Vite) | UI 프레임워크 |
| Radix UI | 접근성 기반 headless 컴포넌트 |
| Tailwind CSS v4 | 유틸리티 퍼스트 스타일링 |
| @tanstack/react-query | 서버 상태 관리 |
| Zod | 런타임 스키마 검증 및 타입 추론 |
| Zustand + persist | 클라이언트 전역 상태 |
| ky | HTTP 클라이언트 |
| react-router-dom v7 | 라우팅 |
| @vitejs/plugin-basic-ssl | HTTPS 개발 환경 |

---

# Project Structure

```
src/
├── app/                   # 도메인별 페이지 및 관련 컴포넌트/훅
│   └── auth/
│       ├── login-page.tsx
│       └── hooks/
│           └── use-login.ts
├── components/            # 2개 이상 도메인에서 공유하는 컴포넌트
│   └── PageLayout/
│       └── PageLayout.tsx
├── hooks/                 # 2개 이상 도메인에서 공유하는 커스텀 훅
│   ├── useDebounce.ts
│   ├── useLocalStorage.ts
│   └── index.ts
├── lib/                   # 외부 라이브러리 설정 (ky 인스턴스 등)
│   └── client.ts
├── services/              # API 호출 + 서버 상태
│   └── auth/
│       ├── constants.ts   # 엔드포인트 상수
│       ├── schema.ts      # Zod 스키마
│       └── queries.ts     # React Query mutation/query
├── store/                 # 전역 클라이언트 상태 (Zustand)
│   └── auth-store.ts
├── utils/                 # 사이드 이펙트 없는 순수 유틸리티 함수
│   ├── format.ts
│   └── index.ts
├── types/                 # 앱 공통 TypeScript 타입 + Zod 스키마
│   ├── common.ts
│   └── index.ts
├── assets/
│   ├── style/             # 전역 스타일
│   └── images/
└── constants/             # 전역 상수
    ├── routes.ts
    ├── styles.ts          # 공유 레이아웃 치수 (SIDEBAR_WIDTH 등)
    └── index.ts
```

## 폴더 배치 기준

| 상황 | 위치 |
|------|------|
| 특정 도메인에서만 쓰는 컴포넌트/훅 | `app/{domain}/components/` 또는 `app/{domain}/hooks/` |
| 2개 이상 도메인에서 쓰는 컴포넌트 | `src/components/` |
| 2개 이상 도메인에서 쓰는 훅 | `src/hooks/` |
| API 호출 + 서버 상태 | `services/{domain}/queries.ts` |
| 전역 클라이언트 상태 | `src/store/` |
| 순수 유틸리티 함수 | `src/utils/` |

---

# Development Workflow

**패키지 매니저: pnpm**

```bash
# 의존성 설치
pnpm install

# 개발 서버
pnpm dev

# 빌드
pnpm build

# 미리보기
pnpm preview
```

**Branch strategy:**

- `main` — 배포 브랜치
- `feat/*` — 기능 개발
- `fix/*` — 버그 수정

**Commit message format:**

```
feat: 기능 추가
fix: 버그 수정
chore: 기타 작업
```

---

# Conventions & Rules

**Naming:**

- 파일: `kebab-case.tsx`
- 컴포넌트: `PascalCase`
- 변수/함수: `camelCase`
- 상수: `UPPER_SNAKE_CASE`

**Styling:**

- Tailwind 클래스 우선 사용, 인라인 `style` 속성 금지
- Radix UI primitive를 Tailwind로 직접 스타일링, 별도 CSS 파일 최소화
- 공유 레이아웃 치수(사이드바 너비 등)는 `constants/styles.ts`에서 관리

**TypeScript:**

- `any` 타입 사용 금지
- API 응답 타입은 Zod 스키마로 추론 (`z.infer<typeof schema>`)
- 공통 Zod 스키마는 `types/common.ts`, 도메인 스키마는 `services/{domain}/schema.ts`

**Component:**

- 컴포넌트 파일 내 비즈니스 로직 직접 작성 금지 → 커스텀 훅으로 분리
- 서버 상태는 React Query, 클라이언트 전역 상태는 Zustand

**Don'ts:**

- `npm` 또는 `yarn` 사용 금지 — 반드시 `pnpm` 사용
- 환경변수 값 하드코딩 금지
- 빈 폴더/파일 생성 금지 — 실제로 필요한 시점에만 생성
- `src/schema/` 별도 폴더 생성 금지
- `services/` 엔드포인트 상수는 `constants/` 하위 폴더 없이 `constants.ts` 단일 파일로 관리

---

# Environment Variables

| 변수명 | 용도 |
|--------|------|
| `VITE_BASE_URL` | 백엔드 API 베이스 URL |
| `VITE_IMAGE_URL` | 이미지 CDN 베이스 URL |
| `VITE_ENV` | 실행 환경 (`dev` / `prod`) |
| `VITE_LEGACY_REPORT_ID` | 레거시 리포트 ID |

---

# Applied Skills

코드 작성 및 리뷰 시 아래 스킬 가이드라인을 준수한다.

| 스킬 | 적용 범위 |
|------|----------|
| `vercel-react-best-practices` | React 컴포넌트 설계, 데이터 패칭, 번들 최적화 |
| `web-design-guidelines` | 접근성(a11y), UX 패턴, 시맨틱 마크업 |
| `frontend-design` | UI 컴포넌트 디자인 품질, 일관된 시각 언어 |
| `vercel-composition-patterns` | 컴포넌트 합성 패턴, Server/Client 컴포넌트 경계 |
| `tailwind-design-system` | Tailwind 토큰 체계, 디자인 시스템 일관성 |

---

# Key Decisions & Context

- **Radix UI**: 접근성(a11y) 기본 제공, Tailwind와 조합 용이
- **ky**: `fetch` 기반 경량 HTTP 클라이언트, Axios 대비 번들 크기 절감. `prefixUrl`은 반드시 trailing slash(`/`)로 끝나야 함
- **인증 토큰**: Zustand `auth-store` + `persist` 미들웨어로 관리, `lib/client.ts`에서 store 직접 참조
- **Zustand `.getState()`**: React 외부(React Router loader 등)에서 상태 접근 시 올바른 패턴
- **인증 가드**: React Router loader 기반(`authLoader` / `guestLoader`) — 컴포넌트 내 `useEffect` 리다이렉트보다 깔끔함. `getToken()` 헬퍼로 중복 접근 통합
- **Zod 재사용**: API 응답 파싱뿐 아니라 폼 유효성 검사(`safeParse()`)에도 동일 스키마 재사용 → 에러 메시지 단일 출처 관리
- **HTTPS 개발 환경**: `@vitejs/plugin-basic-ssl` — 개발 환경에서만 활성화, 접속 주소 `https://localhost:5173`
- **바이브 코딩 원칙**: 기능 단위로 빠르게 구현, 완벽한 추상화보다 동작하는 코드 우선

---

# Implemented Features

## 어드민 페이지 — 인증

React Query mutation으로 API 연동, Zustand persist로 토큰 저장, React Router loader로 인증 가드를 구성했다.

- **엔드포인트**: `POST /v1/admin/member/staffs/login`
- **Request**: `{ loginId: string, password: string }`
- **Response**: `{ row: { accessToken: string, refreshToken?: string, expiresIn?: number } }`
- **유효성 검사**: `loginRequestSchema.safeParse()` — 빈 필드 제출 시 서버 요청 없이 인풋 하단에 에러 표시
- **에러 처리**: ky `HTTPError`에서 서버 `message` 파싱 → `alert()`, 없으면 기본 문구
- **스펙 문서**: `doc/login.md`

### 트러블슈팅

| 이슈 | 원인 | 해결 |
|------|------|------|
| Zod 파싱 에러 (200 응답) | 실제 응답에 `refreshToken`, `expiresIn` 미포함 | `.optional()` 처리 |
| ky prefixUrl 오작동 | `VITE_BASE_URL` trailing slash 누락 | URL 끝에 `/` 추가 |
| HTTPS 접속 불가 | `server.host`를 커스텀 도메인으로 고정 | `localhost`로 변경 |

---

# Test Accounts

| 환경 | 역할 | 아이디 | 비밀번호 |
|------|------|--------|--------|
| dev | 관리자 | <admin1@ridenow.co.kr> | Admin1234! |
