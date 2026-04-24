# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 개요

`claude-code-mastery`는 개발자 웹 이력서를 제작하는 실습 프로젝트입니다. 순수 HTML, CSS, JavaScript와 TailwindCSS를 사용하며, 빌드 도구 없이 브라우저에서 직접 실행됩니다.

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

## 프로젝트 구조

빌드 시스템 없음. 모든 파일은 브라우저에서 직접 실행됩니다.

```
resume/
├── index.html       # 진입점 — 모든 섹션 마크업 포함
├── style.css        # 커스텀 CSS (TailwindCSS로 커버되지 않는 부분)
├── main.js          # 인터랙션 로직 (스크롤, 애니메이션 등)
└── assets/          # 이미지 및 아이콘 리소스
```

## 개발 방법

### 로컬 실행
빌드 과정 없음. `index.html`을 브라우저에서 직접 열거나 Live Server(VS Code 확장)를 사용합니다.

```bash
# VS Code Live Server 사용 시
open index.html
```

### TailwindCSS
CDN 방식으로 사용합니다 (별도 설치 불필요):

```html
<script src="https://cdn.tailwindcss.com"></script>
```

TailwindCSS 커스텀 설정이 필요한 경우 `index.html` 내 `<script>` 블록에서 `tailwind.config`를 정의합니다.

## 아키텍처 원칙

- **단일 HTML 파일 구조**: 모든 섹션은 `index.html` 하나에 작성합니다.
- **CSS 우선순위**: TailwindCSS 유틸리티 클래스 우선 적용, 커스텀 스타일은 `style.css`에서 최소한으로 보완합니다.
- **JS 범위**: `main.js`는 DOM 조작과 스크롤 이벤트에 집중합니다. 외부 라이브러리 없이 Vanilla JS만 사용합니다.
- **반응형**: 모바일 퍼스트 원칙으로 TailwindCSS 브레이크포인트(`sm`, `md`, `lg`)를 사용합니다.

## 개발 로드맵

세부 단계는 `ROADMAP.md`를 참조합니다.
