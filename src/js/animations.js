/**
 * Animaciones con Intersection Observer y parallax
 */
export function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const delay = entry.target.dataset.delay || 0;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, delay * 200);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px',
        }
    );

    document.querySelectorAll('.fade-up').forEach((el) => {
        observer.observe(el);
    });
}

export function initParallax() {
    const hero = document.querySelector('.hero-content');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (hero && scrolled < window.innerHeight) {
            const offset = scrolled * 0.3;
            hero.style.transform = `translateY(${offset}px)`;
            hero.style.opacity = 1 - scrolled / (window.innerHeight * 0.8);
        }
    }, { passive: true });
}

export function initSmoothScroll() {
    const cta = document.getElementById('scrollCta');
    if (cta) {
        cta.addEventListener('click', () => {
            const firstSection = document.getElementById('firstPhoto');
            if (firstSection) {
                firstSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    document.querySelectorAll('.nav-dot').forEach((dot) => {
        dot.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById(dot.dataset.section);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}
