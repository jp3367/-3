export function initTheme() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggle.innerHTML = '&#9790;';
    }

    toggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            toggle.innerHTML = '&#9790;';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            toggle.innerHTML = '&#9728;';
        }
    });
}

export function initStars() {
    const container = document.createElement('div');
    container.className = 'stars-container';
    container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden;';
    document.body.prepend(container);

    const count = 80;

    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        const size = Math.random() * 2.5 + 1;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 4;
        const duration = Math.random() * 2 + 2;
        const colors = ['#ffffff', '#f5e6d3', '#ffd4a0', '#e8d5c4'];

        star.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            top: ${top}%;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
        `;

        container.appendChild(star);
    }

    const observer = new MutationObserver(() => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        container.querySelectorAll('.star').forEach((s) => {
            s.classList.toggle('visible', isDark);
        });
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    if (document.documentElement.getAttribute('data-theme') === 'dark') {
        container.querySelectorAll('.star').forEach((s) => s.classList.add('visible'));
    }
}

export function initCandles() {
    document.querySelectorAll('.candle-container').forEach((container) => {
        const count = parseInt(container.dataset.candleCount) || 1;

        for (let i = 0; i < count; i++) {
            const candle = document.createElement('div');
            candle.className = 'candle';

            const side = i % 4;
            let left, top;
            switch (side) {
                case 0: left = 3 + Math.random() * 12;  top = 3 + Math.random() * 18;  break;
                case 1: left = 85 + Math.random() * 12; top = 3 + Math.random() * 18;  break;
                case 2: left = 3 + Math.random() * 12;  top = 78 + Math.random() * 18; break;
                case 3: left = 85 + Math.random() * 12; top = 78 + Math.random() * 18; break;
            }

            const delay = Math.random() * 3;
            const scale = Math.random() * 0.4 + 0.6;

            candle.innerHTML = `
                <div class="candle-flame"></div>
                <div class="candle-body"></div>
            `;

            candle.style.cssText = `
                left: ${left}%;
                top: ${top}%;
                transform: scale(${scale});
                animation-delay: ${delay}s;
            `;

            container.appendChild(candle);
        }
    });

    const observer = new MutationObserver(() => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        document.querySelectorAll('.candle').forEach((c) => {
            c.style.opacity = isDark ? '0.85' : '0';
        });
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
