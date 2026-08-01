/**
 * Efectos especiales: cursor glow, letter reveal, photo shine
 */
export function initCursorGlow() {
    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed;
        width: 300px;
        height: 300px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(244, 181, 193, 0.08) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: opacity 0.3s ease;
        opacity: 0;
    `;
    document.body.appendChild(glow);

    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        glow.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        glow.style.opacity = '0';
    });

    function animateGlow() {
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;
        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';
        requestAnimationFrame(animateGlow);
    }

    animateGlow();
}

export function initLetterReveal() {
    const letterBody = document.querySelector('.letter-body');
    if (!letterBody) return;

    const paragraphs = letterBody.querySelectorAll('p');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    paragraphs.forEach((p, i) => {
                        setTimeout(() => {
                            p.style.opacity = '1';
                            p.style.transform = 'translateY(0)';
                        }, i * 400);
                    });
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    paragraphs.forEach((p) => {
        p.style.opacity = '0';
        p.style.transform = 'translateY(15px)';
        p.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    observer.observe(letterBody);
}

export function initPhotoShine() {
    const frame = document.querySelector('.photo-frame');
    if (!frame) return;

    frame.addEventListener('mousemove', (e) => {
        const rect = frame.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        frame.style.background = `
            radial-gradient(
                circle at ${x}% ${y}%,
                rgba(255, 255, 255, 0.8) 0%,
                rgba(255, 255, 255, 0) 50%
            ),
            white
        `;
    });

    frame.addEventListener('mouseleave', () => {
        frame.style.background = 'white';
    });
}

export function initHeartCursor() {
    const cursor = document.createElement('div');
    cursor.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#e8a0b4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>`;
    cursor.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 10000;
        transform: translate(-50%, -50%);
        opacity: 0;
        transition: opacity 0.3s ease;
        filter: drop-shadow(0 1px 3px rgba(0,0,0,0.1));
    `;
    document.body.appendChild(cursor);

    document.documentElement.style.cursor = 'none';
    document.documentElement.style.setProperty('cursor', 'none', 'important');

    const style = document.createElement('style');
    style.textContent = `*, *::before, *::after { cursor: none !important; }`;
    document.head.appendChild(style);

    let mx = 0, my = 0, cx = 0, cy = 0;

    document.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        cursor.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    function tick() {
        cx += (mx - cx) * 0.15;
        cy += (my - cy) * 0.15;
        cursor.style.left = cx + 'px';
        cursor.style.top = cy + 'px';
        requestAnimationFrame(tick);
    }
    tick();
}
