// ===========================
// 스크롤 진행 표시바
// ===========================
const progressBar = document.getElementById('progress-bar');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
});

// ===========================
// 네비게이션 — 스크롤 시 배경 변경
// ===========================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
        navbar.classList.remove('bg-transparent');
    } else {
        navbar.classList.remove('navbar-scrolled');
        navbar.classList.add('bg-transparent');
    }
});

// ===========================
// 햄버거 메뉴 토글 (모바일)
// ===========================
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const hamburgerIcon = document.getElementById('hamburger-icon');

hamburgerBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('hidden') === false;
    hamburgerIcon.classList.toggle('hamburger-open', isOpen);
});

// 모바일 메뉴 링크 클릭 시 메뉴 닫기
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        hamburgerIcon.classList.remove('hamburger-open');
    });
});

// ===========================
// 부드러운 스크롤
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===========================
// Intersection Observer — 페이드인 애니메이션
// ===========================
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target); // 한 번만 실행
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in-up').forEach(el => {
    fadeObserver.observe(el);
});

// ===========================
// 스킬 레벨 바 애니메이션 (Intersection Observer)
// ===========================
const skillSection = document.getElementById('skills');
let skillAnimated = false;

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillAnimated) {
            skillAnimated = true;
            document.querySelectorAll('.skill-bar-fill').forEach(bar => {
                const targetWidth = bar.dataset.width;
                // 다음 프레임에서 width 적용해야 트랜지션이 동작함
                requestAnimationFrame(() => {
                    bar.style.width = targetWidth;
                });
            });
        }
    });
}, { threshold: 0.3 });

if (skillSection) {
    skillObserver.observe(skillSection);
}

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

// ===========================
// 히어로 배지 패럴랙스 (마우스 추적)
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

// ===========================
// 현재 연도 — 푸터
// ===========================
const yearEl = document.getElementById('current-year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
