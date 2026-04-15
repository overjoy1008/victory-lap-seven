# Victory Lap Seven

`Next.js + Tailwind CSS + Motion` 기반의 퍼포먼스형 생산성 대시보드 프로젝트입니다.

## Tech Stack

- `Next.js` 15 App Router
- `React` 19
- `Tailwind CSS` 4
- `motion`
- `TypeScript`
- `react-router-dom`
- `recharts`
- `lucide-react`
- `axios`
- `cheerio`

## Core Principles

이 프로젝트는 최초 컨셉과 비주얼을 유지하면서, 실행 환경만 `Next.js` 기준으로 정리하는 것을 우선합니다.

### 1. Framework

- 기본 실행 환경은 `Next.js` App Router입니다.
- 화면 진입은 `src/app` 아래에서 처리합니다.
- 기존 SPA 구조와 화면 흐름은 최대한 유지합니다.

### 2. Styling

- 스타일링은 `Tailwind CSS`를 기본으로 사용합니다.
- 레이아웃은 가능하면 `flex`와 `gap` 중심으로 유지합니다.
- 기존 화면의 밀도, 타이포 리듬, 블랙/레드 대비는 보존합니다.

### 3. Animation

- 애니메이션은 기존과 동일하게 `motion` 기반을 유지합니다.
- 과한 전환보다 의미 있는 인터랙션만 허용합니다.
- 현재 컴포넌트의 움직임과 분위기는 바꾸지 않습니다.

### 4. Component Architecture

- 화면 구성은 재사용 가능한 `component + props` 구조를 유지합니다.
- 기존 `src/components`, `src/screens` 구조를 그대로 활용합니다.
- 이번 정리는 대규모 리팩터링보다 호환성 확보를 우선합니다.

### 5. Responsive Design

- 기존 데스크톱 중심 레이아웃을 유지하되 모바일에서도 깨지지 않게 동작해야 합니다.
- 반응형 규칙은 현재 구현을 존중합니다.
- UI 리디자인 없이 현재 결과물을 Next.js에서 그대로 보여주는 것을 목표로 합니다.

### 6. Typography

- 폰트 일관성은 매우 중요합니다.
- 로고용 폰트 계열 또는 한글용 `Noto Sans KR` 중 하나의 축을 기준으로 유지합니다.
- 이번 작업에서는 디자인 방향 자체를 수정하지 않고 기존 타이포 구성을 보존합니다.

### 7. Visual Consistency

- `Victory Lap Seven`의 하이 콘트라스트 블랙/레드 무드를 유지합니다.
- 글리치, 그레인, 모노 데이터 텍스트 같은 현재 연출은 그대로 둡니다.
- 기능 전환보다 기존 감도와 화면 체험을 손상시키지 않는 것이 우선입니다.

## Project Structure

```txt
src/
  app/            Next.js App Router entry, layout, API routes
  components/     재사용 UI 컴포넌트
  screens/        기존 화면 단위 구성
  services/       AI 및 외부 서비스 로직
  lib/            유틸리티 함수
  index.css       전역 스타일, 테마, 효과
  App.tsx         기존 SPA 루트

metadata.json
firebase-blueprint.json
next.config.ts
postcss.config.mjs
server.ts         기존 Express/Vite 서버 참고 파일
vite.config.ts    기존 Vite 설정 참고 파일
```

## Routing Strategy

- Next.js는 `src/app/[[...slug]]/page.tsx`에서 앱 전체를 받아줍니다.
- 실제 화면 전환은 기존 `react-router-dom` 흐름을 유지합니다.
- `/api/news`, `/api/recruit`, `/api/assignments`는 Next.js Route Handler로 옮겨졌습니다.

## Getting Started

### 1. Prerequisites

다음 환경을 권장합니다.

- `Node.js` 20 이상
- `npm`

### 2. Install Dependencies

프로젝트 루트에서 실행합니다.

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

브라우저에서 아래 주소를 엽니다.

```bash
http://localhost:3000
```

### 4. Production Build

```bash
npm run build
npm run start
```

### 5. Type Check

```bash
npm run lint
```

## Notes

- 이번 정리는 디자인, 컴포넌트 구성, 동작 방식 변경 없이 `Next.js`에서 실행 가능하도록 맞추는 데 초점을 둡니다.
- 기존 `src/main.tsx`, `server.ts`, `vite.config.ts`, `index.html`은 참고용 레거시 파일로 남아 있습니다.
- 추후 본격적으로 Next.js에 맞게 정리할 경우, `react-router-dom` 제거와 페이지 분리 리팩터링을 다음 단계로 진행할 수 있습니다.
