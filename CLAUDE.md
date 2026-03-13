# Project Overview

바이브 코딩만으로 라이드나우 어드민 기능 구현.

---

# Tech Stack

| 라이브러리 | 역할 |
|-----------|------|
| React + TypeScript (Vite) | UI 프레임워크 |
| Radix UI | 접근성 기반 headless 컴포넌트 |
| Tailwind CSS | 유틸리티 퍼스트 스타일링 |
| @tanstack/react-query | 서버 상태 관리 |
| Zod | 런타임 스키마 검증 및 타입 추론 |
| Zustand | 클라이언트 전역 상태 |
| ky | HTTP 클라이언트 |
| react-router-dom | 라우팅 |

---

# Project Structure

```
src/
├── components/            # 2개 이상 도메인에서 공유하는 컴포넌트
│   ├── DataTable/
│   │   ├── DataTable.tsx
│   │   └── types.ts
│   └── PageLayout/
│       └── PageLayout.tsx
├── hooks/                 # 2개 이상 도메인에서 공유하는 커스텀 훅
│   ├── useDebounce.ts
│   ├── useLocalStorage.ts
│   └── index.ts
├── utils/                 # 사이드 이펙트 없는 순수 유틸리티 함수
│   ├── format.ts
│   └── index.ts
├── store/                 # 전역 클라이언트 상태 (Zustand)
│   ├── authStore.ts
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
- **ky**: `fetch` 기반 경량 HTTP 클라이언트, Axios 대비 번들 크기 절감
- **인증 토큰**: Zustand `authStore` + `persist` 미들웨어로 관리, `apis/client.ts`에서 store 직접 참조
- **바이브 코딩 원칙**: 기능 단위로 빠르게 구현, 완벽한 추상화보다 동작하는 코드 우선
