# 웹 이력서 모던 다크모드 리디자인 계획

## Context

현재 이력서는 indigo/violet 계열 색상과 slate-900 배경을 사용하는 다크 테마로 구현되어 있다.
참고 이미지(Daniel Stephan 포트폴리오)의 스타일을 반영하여:
- 순수 블랙에 가까운 배경
- 네온 그린 액센트
- 플로팅 기술 배지 + 스탯 카운터가 있는 임팩트 강한 히어로
- 유리형 카드 (glassmorphism)
- dot-grid 배경 텍스처
- 일관된 간격/레이아웃

으로 전체 디자인을 업그레이드한다. 콘텐츠는 유지, 시각 스타일만 변경.

---

## 수정 대상 파일

| 파일 | 경로 |
|------|------|
| HTML | `/Users/koyunhan/Desktop/Unan/IT/claude/claude-code-mastery/index.html` |
| CSS | `/Users/koyunhan/Desktop/Unan/IT/claude/claude-code-mastery/style.css` |
| JS | `/Users/koyunhan/Desktop/Unan/IT/claude/claude-code-mastery/main.js` |

---

## 1. 색상 시스템 변경

### tailwind.config (index.html 인라인 스크립트)
```js
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Syne', 'sans-serif'],   // 히어로 제목용
      },
      colors: {
        brand: {
          DEFAULT: '#4ade80',   // green-400 (네온 그린)
          light:   '#86efac',   // green-300
          dark:    '#22c55e',   // green-500
        }
      }
    }
  }
}
```

### 색상 매핑 (일괄 치환)

| 기존 클래스 | 변경 클래스 | 용도 |
|------------|------------|------|
| `bg-slate-900` (섹션 A) | `bg-[#0d0d0d]` | hero, skills, experience, contact 배경 |
| `bg-slate-800` (섹션 B) | `bg-[#111111]` | about, projects, education 배경 |
| `bg-slate-800` (카드) | `bg-[#1a1a1a]` + `glass-card` 클래스 | 스킬/프로젝트/학력 카드 |
| `border-slate-700` | `border-[#2a2a2a]` | 모든 카드 테두리 |
| `bg-slate-700` (스킬 바 bg) | `bg-[#222222]` | 스킬 레벨 바 배경 |
| `text-slate-300` | `text-zinc-300` | 본문 텍스트 |
| `text-slate-400` | `text-zinc-500` | 서브 텍스트 |
| `text-violet-400` / `bg-violet-400/10` | `text-cyan-400` / `bg-cyan-400/10` | 경력2, 자격증 액센트 |
| `bg-indigo-500/20` | `bg-brand/10` | 프론트엔드 아이콘 배경 |
| `bg-violet-500/20` | `bg-cyan-500/10` | 백엔드 아이콘 배경 |
| `text-indigo-300` (프젝 태그) | `text-brand` + `bg-brand/10` | 프로젝트 1 기술 태그 |
| `bg-slate-950` (footer) | `bg-[#080808]` | 푸터 배경 |
| `border-slate-800` (footer border) | `border-[#1a1a1a]` | 푸터 상단 테두리 |
| `text-slate-500` (footer text) | `text-zinc-700` | 푸터 텍스트 |

---

## 2. index.html 변경 사항

### 2-1. `<head>` — Google Fonts Syne 추가

기존 Inter 링크를 아래로 교체:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Syne:wght@700;800&display=swap" rel="stylesheet">
```

### 2-2. `<body>` 클래스

```
bg-slate-900 → bg-[#0d0d0d]
```

### 2-3. Navigation

- 모바일 드롭다운: `bg-slate-800/95` → `bg-[#161616]/95`, `border-slate-700` → `border-[#2a2a2a]`
- 데스크탑 메뉴 텍스트: `text-slate-300` → `text-zinc-400`

### 2-4. Hero 섹션 — 가장 큰 변경

기존 `<section id="hero">` 전체를 아래 구조로 교체:

```
<section id="hero" class="min-h-screen flex items-center justify-center text-center px-6 bg-[#0d0d0d] relative overflow-hidden">

  <!-- 1) dot-grid 배경 텍스처 -->
  <div class="dot-grid-bg absolute inset-0 pointer-events-none"></div>

  <!-- 2) 네온 글로우 블롭 -->
  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
              w-[700px] h-[300px] bg-brand/5 rounded-full blur-[140px] pointer-events-none"></div>

  <!-- 3) 플로팅 기술 배지 (5개, 데스크탑만 표시) -->
  <div class="floating-badge" style="top:18%; left:7%; animation-delay:0s">
    <i class="fa-brands fa-react text-sky-400 text-sm"></i> React
  </div>
  <div class="floating-badge" style="top:22%; right:6%; animation-delay:1.5s">
    <i class="fa-brands fa-js text-yellow-400 text-sm"></i> JavaScript
  </div>
  <div class="floating-badge" style="bottom:28%; left:5%; animation-delay:3s">
    <i class="fa-brands fa-node-js text-green-400 text-sm"></i> Node.js
  </div>
  <div class="floating-badge" style="bottom:22%; right:10%; animation-delay:0.8s">
    <i class="fa-brands fa-git-alt text-orange-400 text-sm"></i> Git
  </div>
  <div class="floating-badge" style="top:55%; left:12%; animation-delay:2.2s">
    <span class="font-bold text-xs text-cyan-400 font-mono">TS</span>
  </div>

  <!-- 4) 히어로 본문 -->
  <div class="relative z-10 max-w-4xl mx-auto">
    <p class="text-brand font-semibold tracking-widest uppercase text-sm mb-6 fade-in-up">
      Frontend Developer
    </p>
    <h1 class="font-display text-6xl md:text-8xl font-extrabold mb-6 leading-[1.05] fade-in-up"
        style="transition-delay:0.1s">
      안녕하세요,<br>
      <span class="gradient-text">홍길동</span>입니다.
    </h1>
    <p class="text-zinc-500 text-lg md:text-xl leading-relaxed mb-10 fade-in-up"
       style="transition-delay:0.2s">
      사용자 경험을 중시하는 프론트엔드 개발자입니다.<br>
      깔끔한 코드와 아름다운 UI로 가치를 만들어갑니다.
    </p>

    <!-- CTA 버튼 -->
    <div class="flex flex-wrap justify-center gap-4 fade-in-up" style="transition-delay:0.3s">
      <a href="#projects" class="neon-btn-primary">프로젝트 보기</a>
      <a href="#social"   class="neon-btn-secondary">연락하기</a>
    </div>

    <!-- 5) 스탯 카운터 행 (신규) -->
    <div id="stats-row" class="stats-row fade-in-up" style="transition-delay:0.45s">
      <div class="stat-item">
        <span class="stat-number" data-target="3">0</span>
        <span class="stat-label">Years Exp.</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-number" data-target="15">0</span>
        <span class="stat-label">Projects</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-number" data-target="500">0</span>
        <span class="stat-label">Commits</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-number" data-target="91">0</span>
        <span class="stat-label">Lighthouse</span>
      </div>
    </div>

    <!-- 스크롤 유도 화살표 -->
    <div class="mt-12 fade-in-up" style="transition-delay:0.55s">
      <a href="#about" class="text-zinc-600 hover:text-brand transition-colors animate-bounce inline-block">
        <i class="fa-solid fa-chevron-down text-xl"></i>
      </a>
    </div>
  </div>
</section>
```

### 2-5. About 섹션

- 섹션 배경: `bg-slate-800` → `bg-[#111111]`
- 프로필 이미지 박스: `bg-slate-700 border-slate-600` → `bg-[#1a1a1a] border-[#2a2a2a]`
- 아이콘: `text-slate-500` → `text-zinc-600`
- 본문 텍스트 `text-slate-300` → `text-zinc-300`
- 정보 서브 텍스트 `text-slate-400` → `text-zinc-500`
- `<strong>` : `text-white` → `text-brand`

### 2-6. Skills 섹션

- 섹션 배경: `bg-slate-900` → `bg-[#0d0d0d]`
- 3개 카드 모두: `bg-slate-800 border-slate-700` → `bg-[#1a1a1a] border-[#2a2a2a] glass-card`
- 스킬 바 배경 `bg-slate-700` → `bg-[#222222]` (4곳 × 3카드 = 7개)
- Frontend 아이콘 배경: `bg-indigo-500/20` → `bg-brand/10`
- Backend 아이콘 배경: `bg-violet-500/20` → `bg-cyan-500/10`
- Backend 아이콘 컬러: `text-violet-400` → `text-cyan-400`
- Tools 태그: `bg-slate-700 border-slate-600` → `bg-[#222222] border-[#2a2a2a]`
- 스킬 텍스트: `text-slate-300` → `text-zinc-300`, `text-slate-500` → `text-zinc-600`

### 2-7. Projects 섹션

- 섹션 배경: `bg-slate-800` → `bg-[#111111]`
- 3개 카드: `bg-slate-900 border-slate-700` → `bg-[#161616] border-[#2a2a2a] glass-card`
- 카드 `hover:border-brand` 유지
- 카드에 `hover:-translate-y-1 transition-transform duration-300` 추가
- 프로젝트1 기술 태그: `bg-indigo-500/20 text-indigo-300` → `bg-brand/10 text-brand`
- 설명 텍스트: `text-slate-400` → `text-zinc-500`

### 2-8. Experience 섹션

- 섹션 배경: `bg-slate-900` → `bg-[#0d0d0d]`
- 경력2 날짜 배지: `text-violet-400 bg-violet-400/10` → `text-cyan-400 bg-cyan-400/10`
- 경력2 bullet 아이콘: `text-violet-400` → `text-cyan-400`
- 회사명: `text-slate-400` → `text-zinc-500`
- bullet 텍스트: `text-slate-400` → `text-zinc-500`

### 2-9. Education 섹션

- 섹션 배경: `bg-slate-800` → `bg-[#111111]`
- 2개 카드: `bg-slate-900 border-slate-700` → `bg-[#1a1a1a] border-[#2a2a2a] glass-card`
- 자격증 카드 아이콘 배경: `bg-violet-500/20` → `bg-cyan-500/10`
- 자격증 카드 아이콘/체크: `text-violet-400` → `text-cyan-400`
- 서브 텍스트: `text-slate-400`, `text-slate-500` → `text-zinc-500`

### 2-10. Contact 섹션

- 섹션 배경: `bg-slate-900` → `bg-[#0d0d0d]`
- 소셜 카드: `bg-slate-800 hover:bg-slate-700 border-slate-700 hover:border-slate-500` →
  `bg-[#1a1a1a] border-[#2a2a2a] hover:border-[#3a3a3a] glass-card`
- GitHub hover 아이콘: `group-hover:text-indigo-400` → `group-hover:text-brand`
- 이메일 버튼: brand 색 자동 반영 (네온 그린)
- 서브 타이틀: `text-slate-400` → `text-zinc-500`

### 2-11. Footer

- 배경: `bg-slate-950` → `bg-[#080808]`
- 테두리: `border-slate-800` → `border-[#1a1a1a]`
- 텍스트: `text-slate-500` → `text-zinc-700`

---

## 3. style.css 변경 사항

### 교체 (기존 값 → 신규 값)

```css
/* progress-bar */
background: linear-gradient(90deg, #4ade80, #22d3ee);

/* 스크롤바 */
::-webkit-scrollbar-track { background: #0d0d0d; }
::-webkit-scrollbar-thumb { background: #4ade80; }

/* skill-bar-fill */
background: linear-gradient(90deg, #4ade80, #22d3ee);

/* timeline dot */
.timeline-item::before {
  background: #4ade80;
  box-shadow: 0 0 0 3px #0d0d0d, 0 0 0 5px #4ade80;
}
.timeline-item::after { background: #2a2a2a; }

/* gradient-text */
background: linear-gradient(135deg, #4ade80, #22d3ee);

/* section-divider */
background: linear-gradient(90deg, #4ade80, #22d3ee);

/* hamburger-line */
background: #d4d4d8;  /* zinc-300 */
```

### 신규 추가 (style.css 하단에 추가)

```css
/* dot-grid 배경 텍스처 */
.dot-grid-bg {
  background-image: radial-gradient(circle, #2a2a2a 1px, transparent 1px);
  background-size: 28px 28px;
  opacity: 0.35;
}

/* glassmorphism 카드 */
.glass-card {
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
}
.glass-card:hover {
  border-color: rgba(74, 222, 128, 0.2) !important;
  box-shadow: 0 0 28px rgba(74, 222, 128, 0.05);
}
@supports not (backdrop-filter: blur(1px)) {
  .glass-card { background: rgba(26, 26, 26, 0.95); }
}

/* 플로팅 기술 배지 */
.floating-badge {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(26, 26, 26, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 0.75rem;
  font-weight: 600;
  color: #a1a1aa;
  backdrop-filter: blur(8px);
  animation: floatBadge 6s ease-in-out infinite;
  pointer-events: none;
  z-index: 5;
}
@media (max-width: 768px) { .floating-badge { display: none; } }

@keyframes floatBadge {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33%       { transform: translateY(-12px) rotate(2deg); }
  66%       { transform: translateY(6px) rotate(-1.5deg); }
}

/* 스탯 카운터 행 */
.stats-row {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #2a2a2a;
  border-radius: 16px;
  padding: 1.5rem 2rem;
  background: rgba(26, 26, 26, 0.5);
  backdrop-filter: blur(8px);
  max-width: 560px;
  margin: 3rem auto 0;
}
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  gap: 4px;
}
.stat-number {
  font-size: 2.25rem;
  font-weight: 700;
  color: #4ade80;
  font-family: 'Syne', sans-serif;
  line-height: 1;
}
.stat-label {
  font-size: 0.75rem;
  color: #52525b;  /* zinc-600 */
  font-weight: 500;
}
.stat-divider {
  width: 1px;
  height: 40px;
  background: #2a2a2a;
  flex-shrink: 0;
}

/* 네온 CTA 버튼 */
.neon-btn-primary {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 2rem;
  background: #4ade80;
  color: #0d0d0d;
  font-weight: 700;
  border-radius: 10px;
  transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}
.neon-btn-primary:hover {
  background: #22c55e;
  box-shadow: 0 0 24px rgba(74, 222, 128, 0.35);
  transform: translateY(-1px);
}
.neon-btn-secondary {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 2rem;
  border: 1px solid #2a2a2a;
  color: #a1a1aa;
  font-weight: 700;
  border-radius: 10px;
  transition: border-color 0.2s ease, color 0.2s ease;
}
.neon-btn-secondary:hover {
  border-color: #4ade80;
  color: #4ade80;
}

/* 네비게이션 스크롤 배경 */
.navbar-scrolled {
  background: rgba(17, 17, 17, 0.92) !important;
  backdrop-filter: blur(16px);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04);
}
```

---

## 4. main.js 변경 사항

### 4-1. 네비게이션 스크롤 로직 교체

기존 `bg-slate-900` 클래스 추가 방식을 `navbar-scrolled` 클래스 방식으로 변경:
```js
// 기존
navbar.classList.add('bg-slate-900', 'shadow-lg', 'shadow-black/30');
// 변경
navbar.classList.add('navbar-scrolled');
navbar.classList.remove('bg-transparent');
// (remove 쪽도 동일하게)
navbar.classList.remove('navbar-scrolled');
```

### 4-2. 스탯 카운터 애니메이션 추가 (하단 append)

```js
// ===========================
// 스탯 카운터 애니메이션
// ===========================
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

const statsRow = document.getElementById('stats-row');
let statsAnimated = false;
if (statsRow) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        document.querySelectorAll('.stat-number').forEach(animateCounter);
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });
  statsObserver.observe(statsRow);
}
```

### 4-3. 플로팅 배지 마우스 패럴랙스 추가 (선택 사항, 하단 append)

```js
// ===========================
// 히어로 배지 패럴랙스
// ===========================
const heroSection = document.getElementById('hero');
const floatingBadges = document.querySelectorAll('.floating-badge');
if (heroSection && floatingBadges.length > 0) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top)  / rect.height - 0.5;
    floatingBadges.forEach((badge, i) => {
      const f = (i % 3 + 1) * 8;
      badge.style.transform = `translateY(${cy * f}px) translateX(${cx * f}px)`;
    });
  });
  heroSection.addEventListener('mouseleave', () => {
    floatingBadges.forEach(b => b.style.transform = '');
  });
}
```

---

## 5. 구현 순서

1. `style.css` — 기존 색상 값 교체 (progress-bar, scrollbar, skill-bar, timeline, gradient-text, section-divider)
2. `style.css` — 신규 컴포넌트 추가 (dot-grid-bg, glass-card, floating-badge, stats-row, neon-btn, navbar-scrolled)
3. `index.html` — `<head>` Syne 폰트 + `tailwind.config` 업데이트
4. `index.html` — `<body>` + 섹션 배경색 클래스 일괄 교체
5. `index.html` — Hero 섹션 전체 재작성 (dot-grid, 배지, stats-row)
6. `index.html` — 카드 클래스에 `glass-card` 추가, 나머지 색상 세부 교체
7. `main.js` — navbar 스크롤 로직 수정, stats counter + parallax 추가

---

## 6. 검증 방법

1. `open index.html` 로 브라우저에서 직접 열기
2. 히어로: 플로팅 배지 5개 부유 애니메이션 확인, 스탯 카운터 0→목표값 애니메이션 확인
3. 스크롤 내리기: navbar 반투명 배경 전환, 스크롤 진행바 색상(그린) 확인
4. Skills 섹션 진입: 스킬 바 green→cyan 그라디언트로 채워지는 애니메이션 확인
5. 모바일(DevTools): 플로팅 배지 숨김, 햄버거 메뉴 정상 동작, 반응형 레이아웃 확인
6. 마우스를 히어로 위에서 움직여 배지 패럴랙스 확인
7. 전체 색상이 green 계열 액센트로 통일되었는지 시각 검수
