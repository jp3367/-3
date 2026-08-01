/**
 * Barra de progreso y navegacion flotante
 */
export function updateProgressBar() {
    const bar = document.getElementById('progressBar');
    if (!bar) return;

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;

    bar.style.width = progress + '%';
}

export function updateFloatingNav() {
    const nav = document.getElementById('floatingNav');
    if (!nav) return;

    if (window.scrollY > window.innerHeight * 0.3) {
        nav.classList.add('visible');
    } else {
        nav.classList.remove('visible');
    }

    const sections = document.querySelectorAll('.section, .hero');
    const dots = nav.querySelectorAll('.nav-dot');

    let currentSection = '';

    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5) {
            currentSection = section.id;
        }
    });

    dots.forEach((dot) => {
        dot.classList.remove('active');
        if (dot.dataset.section === currentSection) {
            dot.classList.add('active');
        }
    });
}

export function initScrollEvents() {
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateProgressBar();
                updateFloatingNav();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    updateProgressBar();
    updateFloatingNav();
}
