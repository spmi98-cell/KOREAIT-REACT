# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 저장소 구조

이 저장소는 독립적인 React 학습/실습 프로젝트들의 모노레포입니다. 각 프로젝트는 자체 `node_modules`와 `package.json`을 가지며, 모두 Vite + React 19를 사용합니다.

| 디렉토리 | 용도 | 주요 특이사항 |
|----------|------|--------------|
| `app01/` | Vite + React 기본 템플릿 | — |
| `exam01/` | 실습 예제 (예: `SumExam.jsx`) | — |
| `font-app/` | 심화 앱 | Tailwind CSS v4, Zustand, Immer, Axios |

## 명령어

모든 명령어는 **각 프로젝트 디렉토리 안에서** 실행해야 합니다. 저장소 루트에서는 실행할 수 없습니다.

```bash
# 개발 서버 실행 (브라우저 자동 오픈)
npm run dev

# 린트
npm run lint

# 프로덕션 빌드
npm run build
```

## 아키텍처 요점

- 진입점: `src/main.jsx` → `<App />`을 `StrictMode`로 마운트
- 상태 관리: 기본은 React `useState`, `font-app`은 Zustand + Immer 사용
- `font-app`은 Tailwind CSS v4를 `@tailwindcss/vite` 플러그인으로 통합 — `tailwind.config.js` 불필요
- `font-app`은 HTTP 요청에 Axios 사용
- Vite 설정에 `server: { open: true }` 적용되어 있어 `npm run dev` 실행 시 브라우저가 자동으로 열림
- 테스트 프레임워크는 어느 프로젝트에도 설정되어 있지 않음
