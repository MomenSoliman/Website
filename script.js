/* ===================================================================
   MARIAM HANAFY — PORTFOLIO SCRIPT
   Null-safe: the same file powers the homepage and every project page.
   =================================================================== */
document.addEventListener('DOMContentLoaded', () => {

    /* ---------- 1. THEME TOGGLE (persisted, default light) ---------- */
    const themeToggle = document.getElementById('theme-toggle');
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            if (themeToggle) themeToggle.setAttribute('aria-label', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            if (themeToggle) themeToggle.setAttribute('aria-label', 'light');
        }
    };
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.body.classList.toggle('dark-mode');
            const next = isDark ? 'dark' : 'light';
            localStorage.setItem('theme', next);
            themeToggle.setAttribute('aria-label', next);
        });
    }

    /* ---------- 2. MOBILE NAV (hamburger) ---------- */
    const hamburger = document.getElementById('hamburger-btn');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ---------- 3. HERO: staggered load + subtle parallax ---------- */
    const hero = document.getElementById('hero');
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const items = Array.from(heroContent.children);
        items.forEach((el, i) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 180 + i * 130);
        });
    }
    if (hero && window.matchMedia('(min-width: 768px)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        hero.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 14;
            const y = (e.clientY / window.innerHeight - 0.5) * 14;
            hero.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
        });
    }

    /* ---------- 4. SCROLL REVEAL (IntersectionObserver) ---------- */
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length) {
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
            revealEls.forEach(el => io.observe(el));
        } else {
            revealEls.forEach(el => el.classList.add('revealed'));
        }
    }

    /* ---------- 5. SCROLL PROGRESS + HEADER STATE + BACK TO TOP ---------- */
    const progress = document.getElementById('scroll-progress');
    const header = document.getElementById('site-header');
    const backToTop = document.getElementById('back-to-top');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
    const sections = Array.from(navAnchors)
        .map(a => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);

    const onScroll = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (progress) progress.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + '%';
        if (header) header.classList.toggle('scrolled', scrollTop > 20);
        if (backToTop) backToTop.classList.toggle('show', scrollTop > 500);

        /* active nav link highlight (homepage) */
        if (sections.length) {
            let current = '';
            const probe = scrollTop + 120;
            sections.forEach(sec => { if (sec.offsetTop <= probe) current = '#' + sec.id; });
            navAnchors.forEach(a => a.classList.toggle('active-link', a.getAttribute('href') === current));
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    /* ---------- 6. CERTIFICATE MODAL (homepage only) ---------- */
    const grid = document.querySelector('.certifications-grid');
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-image');
    const closeModal = document.getElementById('close-modal');

    if (grid && modal && modalImg) {
        const open = (src) => { modal.style.display = 'block'; modalImg.src = src; document.body.style.overflow = 'hidden'; };
        const hide = () => { modal.style.display = 'none'; document.body.style.overflow = ''; };

        grid.addEventListener('click', (e) => {
            const card = e.target.closest('.cert-card');
            if (card && card.dataset.image) open(card.dataset.image);
        });
        if (closeModal) closeModal.addEventListener('click', hide);
        modal.addEventListener('click', (e) => { if (e.target === modal) hide(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.style.display === 'block') hide(); });
    }
});
