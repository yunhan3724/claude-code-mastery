# 개발자 웹 이력서 개발 로드맵

## 프로젝트 개요

HTML, CSS, JavaScript, TailwindCSS를 활용한 개발자 웹 이력서 제작

---

## 기술 스택

- **HTML5** — 시맨틱 마크업 구조
- **CSS3** — 커스텀 스타일 및 애니메이션
- **JavaScript (Vanilla)** — 인터랙션 및 동적 기능
- **TailwindCSS** — 유틸리티 기반 스타일링

---

## 디렉토리 구조

```
resume/
├── index.html
├── style.css
├── main.js
└── assets/
    ├── profile.jpg
    └── icons/
```

---

## 단계별 개발 계획

### Phase 1 — 프로젝트 초기 세팅
- [ ] 디렉토리 구조 생성
- [ ] `index.html` 기본 뼈대 작성
- [ ] TailwindCSS CDN 연결 (또는 CLI 설치)
- [ ] `style.css`, `main.js` 파일 연결

---

### Phase 2 — 레이아웃 설계 및 섹션 마크업
각 섹션을 시맨틱 태그로 구성

| 섹션 | 내용 |
|------|------|
| Hero | 이름, 직함, 한 줄 소개, CTA 버튼 |
| About | 간단한 자기소개, 프로필 사진 |
| Skills | 기술 스택 (아이콘 + 레벨 바) |
| Projects | 주요 프로젝트 카드 (제목, 설명, 링크) |
| Experience | 경력 타임라인 |
| Education | 학력 사항 |
| Contact | 이메일, GitHub, LinkedIn 링크 |

---

### Phase 3 — TailwindCSS 스타일링
- [ ] 반응형 레이아웃 구성 (모바일 퍼스트)
- [ ] 색상 팔레트 및 타이포그래피 설정
- [ ] Hero 섹션 풀스크린 디자인
- [ ] 카드 컴포넌트 스타일링 (Projects)
- [ ] 타임라인 컴포넌트 스타일링 (Experience)
- [ ] 다크/라이트 모드 대응 (선택)

---

### Phase 4 — JavaScript 인터랙션
- [ ] 스크롤 진행 표시바 (상단 고정)
- [ ] 네비게이션 바 스크롤 시 스타일 변경
- [ ] 섹션 스크롤 인 애니메이션 (Intersection Observer)
- [ ] 스킬 레벨 바 애니메이션
- [ ] 부드러운 스크롤 (smooth scroll)
- [ ] 모바일 햄버거 메뉴

---

### Phase 5 — 콘텐츠 작성
- [ ] 프로필 정보 입력 (이름, 직함, 소개)
- [ ] 기술 스택 목록 작성 (Frontend / Backend / Tools)
- [ ] 프로젝트 3~5개 작성 (제목, 설명, GitHub 링크)
- [ ] 경력 사항 작성 (회사명, 기간, 담당 업무)
- [ ] 학력 사항 작성
- [ ] 연락처 정보 작성

---

### Phase 6 — 최적화 및 마무리
- [ ] 이미지 최적화 (WebP 변환, alt 속성)
- [ ] 시맨틱 HTML 및 접근성(a11y) 점검
- [ ] 크로스 브라우저 테스트 (Chrome, Safari, Firefox)
- [ ] 모바일 반응형 최종 점검
- [ ] Open Graph 메타 태그 추가 (SNS 공유용)
- [ ] Lighthouse 성능 점수 확인

---

### Phase 7 — 배포
- [ ] GitHub 저장소 생성
- [ ] GitHub Pages 또는 Vercel로 배포
- [ ] 커스텀 도메인 연결 (선택)

---

## 이력서 주요 콘텐츠 구성안

### 기본 정보
- **이름**: 홍길동
- **직함**: Frontend Developer
- **소개**: 사용자 경험을 중시하는 프론트엔드 개발자입니다.

### 기술 스택 예시
- **Frontend**: HTML, CSS, JavaScript, React, TailwindCSS
- **Backend**: Node.js, Express
- **Tools**: Git, GitHub, Figma, VS Code

### 프로젝트 예시
1. **포트폴리오 웹사이트** — 개인 포트폴리오 사이트 (현재 프로젝트)
2. **날씨 앱** — OpenWeather API를 활용한 실시간 날씨 조회 앱
3. **Todo 앱** — localStorage 기반 할 일 관리 앱

---

## 참고 자료

- [TailwindCSS 공식 문서](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org)
- [Google Fonts](https://fonts.google.com)
- [Devicons (기술 아이콘)](https://devicon.dev)
- [Font Awesome](https://fontawesome.com)
